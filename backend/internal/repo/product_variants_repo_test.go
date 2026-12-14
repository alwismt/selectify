package repo_test

import (
	"fmt"
	"math/rand"
	"testing"

	"alwis.dev/selectify/internal/model"

	"github.com/stretchr/testify/require"
)

func testCreateProductVariant(t *testing.T, productID uint) *model.ProductVariant {
	t.Helper()
	requireOptionsSchema(t)

	variant := new(model.ProductVariant)
	sku := fmt.Sprintf("TEST-VARIANT-SKU-%d", rand.Int())
	priceAmount := uint64(2999)

	insertQuery := `INSERT INTO product_variants (product_id, sku, price_amount, stock_qty)
		VALUES ($1, $2, $3, $4) RETURNING id, product_id, sku, price_amount, stock_qty, reserved_qty, created_at, updated_at, deleted_at`

	err := dbConn.QueryRowx(insertQuery, productID, sku, priceAmount, 10).StructScan(variant)
	require.NoError(t, err)

	t.Cleanup(func() {
		_, err = dbConn.Exec("DELETE FROM product_variants WHERE id = $1", variant.ID)
		require.NoError(t, err)
	})
	return variant
}

func requireOptionsSchema(t *testing.T) {
	t.Helper()
	var exists bool
	err := dbConn.Get(&exists, `SELECT EXISTS (
		SELECT 1 FROM information_schema.tables
		WHERE table_schema = 'public' AND table_name = 'product_variant_option_values'
	)`)
	require.NoError(t, err)
	if !exists {
		t.Skip("product options migrations (V1_26/V1_27) not applied to test database")
	}
}

func testCreateProductOptions(t *testing.T, productID uint) (model.ProductOptions, model.ProductOptionValues) {
	t.Helper()
	requireOptionsSchema(t)

	var color, size model.ProductOption
	err := dbConn.QueryRowx(
		`INSERT INTO product_options (product_id, name, position) VALUES ($1, 'Color', 0) RETURNING id, product_id, name, position`,
		productID,
	).StructScan(&color)
	require.NoError(t, err)

	err = dbConn.QueryRowx(
		`INSERT INTO product_options (product_id, name, position) VALUES ($1, 'Size', 1) RETURNING id, product_id, name, position`,
		productID,
	).StructScan(&size)
	require.NoError(t, err)

	var black, white, medium model.ProductOptionValue
	err = dbConn.QueryRowx(
		`INSERT INTO product_option_values (option_id, value, position) VALUES ($1, 'Black', 0) RETURNING id, option_id, value, position`,
		color.ID,
	).StructScan(&black)
	require.NoError(t, err)
	err = dbConn.QueryRowx(
		`INSERT INTO product_option_values (option_id, value, position) VALUES ($1, 'White', 1) RETURNING id, option_id, value, position`,
		color.ID,
	).StructScan(&white)
	require.NoError(t, err)
	err = dbConn.QueryRowx(
		`INSERT INTO product_option_values (option_id, value, position) VALUES ($1, 'M', 0) RETURNING id, option_id, value, position`,
		size.ID,
	).StructScan(&medium)
	require.NoError(t, err)

	t.Cleanup(func() {
		_, _ = dbConn.Exec("DELETE FROM product_options WHERE product_id = $1", productID)
	})

	return model.ProductOptions{color, size}, model.ProductOptionValues{black, white, medium}
}

func TestProductVariantsRepo_GetVariantsForProduct(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)
	variant1 := testCreateProductVariant(t, product.ID)
	_, values := testCreateProductOptions(t, product.ID)

	_, err := dbConn.Exec(
		`INSERT INTO product_variant_option_values (variant_id, option_id, option_value_id) VALUES ($1, $2, $3), ($1, $4, $5)`,
		variant1.ID, values[0].OptionID, values[0].ID, values[2].OptionID, values[2].ID,
	)
	require.NoError(t, err)

	variants, err := productVariantsRepo.GetVariantsForProduct(ctx, product.ID)

	require.NoError(t, err)
	require.NotNil(t, variants)
	require.Len(t, variants, 1)

	foundVariant1 := findVariantByID(variants, variant1.ID)
	require.NotNil(t, foundVariant1)
	require.Equal(t, variant1.ID, foundVariant1.ID)
	require.Equal(t, variant1.ProductID, foundVariant1.ProductID)
	require.Equal(t, variant1.SKU, foundVariant1.SKU)
	require.NotNil(t, foundVariant1.PriceAmount)
	require.Equal(t, *variant1.PriceAmount, *foundVariant1.PriceAmount)
	require.Len(t, foundVariant1.ProductVariantOptionValues, 2)

	byName := map[string]model.ProductVariantOptionValue{}
	for _, ov := range foundVariant1.ProductVariantOptionValues {
		byName[ov.Name] = ov
	}
	require.Equal(t, "Black", byName["Color"].Value)
	require.Equal(t, values[0].ID, byName["Color"].OptionValueID)
	require.Equal(t, "M", byName["Size"].Value)
	require.Equal(t, values[2].ID, byName["Size"].OptionValueID)
}

func TestProductVariantsRepo_GetVariantsByID_ReturnsOptionValues(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)
	variant := testCreateProductVariant(t, product.ID)
	_, values := testCreateProductOptions(t, product.ID)

	_, err := dbConn.Exec(
		`INSERT INTO product_variant_option_values (variant_id, option_id, option_value_id) VALUES ($1, $2, $3)`,
		variant.ID, values[0].OptionID, values[0].ID,
	)
	require.NoError(t, err)

	got, err := productVariantsRepo.GetVariantsByID(ctx, variant.ID)
	require.NoError(t, err)
	require.NotNil(t, got)
	require.Len(t, got.ProductVariantOptionValues, 1)
	require.Equal(t, "Color", got.ProductVariantOptionValues[0].Name)
	require.Equal(t, "Black", got.ProductVariantOptionValues[0].Value)
	require.Equal(t, values[0].ID, got.ProductVariantOptionValues[0].OptionValueID)
	require.Equal(t, values[0].OptionID, got.ProductVariantOptionValues[0].OptionID)
}

func TestProductVariantsRepo_GetVariantsForProduct_NoVariants(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)

	variants, err := productVariantsRepo.GetVariantsForProduct(ctx, product.ID)

	require.NoError(t, err)
	require.NotNil(t, variants)
	require.Len(t, variants, 0)
}

func TestProductVariantsRepo_GetVariantsForProduct_ExcludesDeleted(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)

	activeVariant := testCreateProductVariant(t, product.ID)

	deletedVariant := testCreateProductVariant(t, product.ID)
	_, err := dbConn.Exec("UPDATE product_variants SET deleted_at = NOW() WHERE id = $1", deletedVariant.ID)
	require.NoError(t, err)

	variants, err := productVariantsRepo.GetVariantsForProduct(ctx, product.ID)

	require.NoError(t, err)
	require.NotNil(t, variants)
	require.Len(t, variants, 1)
	require.Equal(t, activeVariant.ID, variants[0].ID)
}

func TestProductVariantsRepo_GetVariantsForProduct_NonExistentProduct(t *testing.T) {
	requireOptionsSchema(t)

	variants, err := productVariantsRepo.GetVariantsForProduct(ctx, 999999)

	require.NoError(t, err)
	require.NotNil(t, variants)
	require.Len(t, variants, 0)
}

func TestProductOptionsRepo_GetOptionsByProductID(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)
	options, values := testCreateProductOptions(t, product.ID)

	got, err := productOptionsRepo.GetOptionsByProductID(ctx, product.ID)
	require.NoError(t, err)
	require.Len(t, got, 2)
	require.Equal(t, options[0].Name, got[0].Name)
	require.Len(t, got[0].ProductOptionValues, 2)
	require.Equal(t, values[0].Value, got[0].ProductOptionValues[0].Value)
	require.Len(t, got[1].ProductOptionValues, 1)
}

func TestProductOptionsRepo_GetOptionValuesByVariantIDs(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)
	variant := testCreateProductVariant(t, product.ID)
	_, values := testCreateProductOptions(t, product.ID)

	_, err := dbConn.Exec(
		`INSERT INTO product_variant_option_values (variant_id, option_id, option_value_id) VALUES ($1, $2, $3), ($1, $4, $5)`,
		variant.ID, values[0].OptionID, values[0].ID, values[2].OptionID, values[2].ID,
	)
	require.NoError(t, err)

	got, err := productOptionsRepo.GetOptionValuesByVariantIDs(ctx, []uint{variant.ID})
	require.NoError(t, err)
	require.Len(t, got, 2)

	attrs := map[string]string{}
	for _, ov := range got {
		attrs[ov.Name] = ov.Value
	}
	require.Equal(t, "Black", attrs["Color"])
	require.Equal(t, "M", attrs["Size"])
}

func TestProductOptionsRepo_RejectsDuplicateOptionOnVariant(t *testing.T) {
	requireOptionsSchema(t)
	product := testCreateProduct(t)
	variant := testCreateProductVariant(t, product.ID)
	_, values := testCreateProductOptions(t, product.ID)

	_, err := dbConn.Exec(
		`INSERT INTO product_variant_option_values (variant_id, option_id, option_value_id) VALUES ($1, $2, $3)`,
		variant.ID, values[0].OptionID, values[0].ID,
	)
	require.NoError(t, err)

	_, err = dbConn.Exec(
		`INSERT INTO product_variant_option_values (variant_id, option_id, option_value_id) VALUES ($1, $2, $3)`,
		variant.ID, values[1].OptionID, values[1].ID,
	)
	require.Error(t, err)
}

func findVariantByID(variants model.ProductVariants, id uint) *model.ProductVariant {
	for i := range variants {
		if variants[i].ID == id {
			return &variants[i]
		}
	}
	return nil
}
