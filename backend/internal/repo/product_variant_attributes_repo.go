package repo

import (
	"context"

	"github.com/jmoiron/sqlx"

	"alwis.dev/selectify/internal/db"
	"alwis.dev/selectify/internal/logger"
	"alwis.dev/selectify/internal/model"
)

type ProductVariantAttributesRepo interface {
	CreateAttributeWithTx(ctx context.Context, tx *sqlx.Tx, attribute *model.ProductVariantAttribute) error
}

type productVariantAttributesRepo struct {
	rwDb *sqlx.DB
	roDb *sqlx.DB
}

func NewProductVariantAttributesRepo(db *db.DatabaseConnection) ProductVariantAttributesRepo {
	return &productVariantAttributesRepo{
		rwDb: db.RwDb,
		roDb: db.RoDb,
	}
}

func (r *productVariantAttributesRepo) CreateAttributeWithTx(ctx context.Context, tx *sqlx.Tx, attribute *model.ProductVariantAttribute) error {
	const q = `INSERT INTO product_variant_attributes (variant_id, name, value)
		VALUES ($1, $2, $3)`

	if _, err := tx.ExecContext(ctx, q, attribute.VariantID, attribute.Name, attribute.Value); err != nil {
		return logger.Errorf(ctx, err, "failed to create product variant attribute")
	}

	return nil
}
