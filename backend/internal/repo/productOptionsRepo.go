package repo

import (
	"context"

	"github.com/Masterminds/squirrel"
	"github.com/lib/pq"

	"alwis.dev/selectify/internal/db"
	"alwis.dev/selectify/internal/logger"
	"alwis.dev/selectify/internal/model"

	"github.com/jmoiron/sqlx"
)

type ProductOptionsRepo interface {
	CreateProductOptionsWithTx(ctx context.Context, tx *sqlx.Tx, options model.ProductOptions) error
	CreateProductOptionValuesWithTx(ctx context.Context, tx *sqlx.Tx, values model.ProductOptionValues) error
	CreateVariantOptionValuesWithTx(ctx context.Context, tx *sqlx.Tx, values model.ProductVariantOptionValues) error
	GetOptionsByProductID(ctx context.Context, productID uint) (model.ProductOptions, error)
	GetOptionValuesByIDs(ctx context.Context, optionValueIDs []uint) (model.ProductOptionValues, error)
	GetOptionValuesByVariantIDs(ctx context.Context, variantIDs []uint) (model.ProductVariantOptionValues, error)
}

type productOptionsRepo struct {
	rwDb *sqlx.DB
	roDb *sqlx.DB
}

func NewProductOptionsRepo(db *db.DatabaseConnection) ProductOptionsRepo {
	return &productOptionsRepo{
		rwDb: db.RwDb,
		roDb: db.RoDb,
	}
}

func (r *productOptionsRepo) CreateProductOptionsWithTx(ctx context.Context, tx *sqlx.Tx, options model.ProductOptions) error {
	const q = `INSERT INTO product_options (product_id, name, position)
		VALUES ($1, $2, $3)
		RETURNING id`

	for i := range options {
		if err := tx.QueryRowContext(ctx, q, options[i].ProductID, options[i].Name, options[i].Position).Scan(&options[i].ID); err != nil {
			return logger.Errorf(ctx, err, "failed to create product option for product %d", options[i].ProductID)
		}
	}

	return nil
}

func (r *productOptionsRepo) CreateProductOptionValuesWithTx(ctx context.Context, tx *sqlx.Tx, values model.ProductOptionValues) error {
	const q = `INSERT INTO product_option_values (option_id, value, position)
		VALUES ($1, $2, $3)
		RETURNING id`

	for i := range values {
		if err := tx.QueryRowContext(ctx, q, values[i].OptionID, values[i].Value, values[i].Position).Scan(&values[i].ID); err != nil {
			return logger.Errorf(ctx, err, "failed to create product option value for option %d", values[i].OptionID)
		}
	}

	return nil
}

func (r *productOptionsRepo) CreateVariantOptionValuesWithTx(ctx context.Context, tx *sqlx.Tx, values model.ProductVariantOptionValues) error {
	if len(values) == 0 {
		return nil
	}

	insertQuery := squirrel.Insert("product_variant_option_values").Columns("variant_id", "option_id", "option_value_id")

	for _, value := range values {
		insertQuery = insertQuery.Values(
			value.VariantID,
			value.OptionID,
			value.OptionValueID,
		)
	}

	query, args, err := insertQuery.PlaceholderFormat(squirrel.Dollar).ToSql()
	if err != nil {
		return logger.Errorf(ctx, err, "failed to build SQL query for creating product variant option values")
	}

	if _, err = tx.ExecContext(ctx, query, args...); err != nil {
		return logger.Errorf(ctx, err, "failed to create product variant option values")
	}

	return nil
}

func (r *productOptionsRepo) GetOptionsByProductID(ctx context.Context, productID uint) (model.ProductOptions, error) {
	const optionsQ = `SELECT id, product_id, name, position
		FROM product_options
		WHERE product_id = $1
		ORDER BY position, id`

	var options model.ProductOptions
	if err := r.roDb.SelectContext(ctx, &options, optionsQ, productID); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to get product options for product %d", productID)
	}

	if len(options) == 0 {
		return options, nil
	}

	optionIDs := make([]uint, len(options))
	optionIndex := make(map[uint]int, len(options))
	for i, opt := range options {
		optionIDs[i] = opt.ID
		optionIndex[opt.ID] = i
		options[i].ProductOptionValues = model.ProductOptionValues{}
	}

	const valuesQ = `SELECT id, option_id, value, position
		FROM product_option_values
		WHERE option_id = ANY($1)
		ORDER BY position, id`

	var values model.ProductOptionValues
	if err := r.roDb.SelectContext(ctx, &values, valuesQ, pq.Array(optionIDs)); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to get product option values for product %d", productID)
	}

	for _, value := range values {
		if idx, ok := optionIndex[value.OptionID]; ok {
			options[idx].ProductOptionValues = append(options[idx].ProductOptionValues, value)
		}
	}

	return options, nil
}

func (r *productOptionsRepo) GetOptionValuesByIDs(ctx context.Context, optionValueIDs []uint) (model.ProductOptionValues, error) {
	if len(optionValueIDs) == 0 {
		return model.ProductOptionValues{}, nil
	}

	const q = `SELECT pov.id, pov.option_id, pov.value, pov.position, po.product_id
		FROM product_option_values pov
		JOIN product_options po ON po.id = pov.option_id
		WHERE pov.id = ANY($1)`

	var values model.ProductOptionValues
	if err := r.roDb.SelectContext(ctx, &values, q, pq.Array(optionValueIDs)); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to get option values by ids")
	}
	return values, nil
}

func (r *productOptionsRepo) GetOptionValuesByVariantIDs(ctx context.Context, variantIDs []uint) (model.ProductVariantOptionValues, error) {
	if len(variantIDs) == 0 {
		return model.ProductVariantOptionValues{}, nil
	}

	const q = `SELECT
			pvov.variant_id,
			pvov.option_id,
			pvov.option_value_id,
			po.name AS name,
			pov.value AS value,
			po.position AS position
		FROM product_variant_option_values pvov
		JOIN product_options po ON po.id = pvov.option_id
		JOIN product_option_values pov
			ON pov.id = pvov.option_value_id
		   AND pov.option_id = pvov.option_id
		WHERE pvov.variant_id = ANY($1)
		ORDER BY pvov.variant_id, po.position, pov.position`

	type scanRow struct {
		VariantID     uint   `db:"variant_id"`
		OptionID      uint   `db:"option_id"`
		OptionValueID uint   `db:"option_value_id"`
		Name          string `db:"name"`
		Value         string `db:"value"`
		Position      uint   `db:"position"`
	}

	var rows []scanRow
	if err := r.roDb.SelectContext(ctx, &rows, q, pq.Array(variantIDs)); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to get option values for variants")
	}

	result := make(model.ProductVariantOptionValues, 0, len(rows))
	for _, row := range rows {
		result = append(result, model.ProductVariantOptionValue{
			VariantID:     row.VariantID,
			OptionID:      row.OptionID,
			OptionValueID: row.OptionValueID,
			Name:          row.Name,
			Value:         row.Value,
			Position:      row.Position,
		})
	}
	return result, nil
}
