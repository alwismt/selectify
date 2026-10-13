package service

import (
	"context"
	"errors"
	"testing"

	"alwis.dev/selectify/internal/db"
	"alwis.dev/selectify/internal/httpx"
	"alwis.dev/selectify/internal/httpx/request"
	"alwis.dev/selectify/internal/model"

	"github.com/jmoiron/sqlx"
	"github.com/stretchr/testify/require"
)

type mockProductVariantsRepo struct {
	createFn     func(ctx context.Context, tx *sqlx.Tx, variant *model.ProductVariant) error
	createCalled bool
}

func (m *mockProductVariantsRepo) GetVariantsForProduct(context.Context, uint) (model.ProductVariants, error) {
	return nil, nil
}
func (m *mockProductVariantsRepo) GetVariantsByID(context.Context, uint) (*model.ProductVariant, error) {
	return nil, nil
}
func (m *mockProductVariantsRepo) GetVariantsByIDs(context.Context, []uint) (model.ProductVariants, error) {
	return nil, nil
}
func (m *mockProductVariantsRepo) ReserveStockForCheckout(context.Context, *sqlx.Tx, uint, uint) error {
	return nil
}
func (m *mockProductVariantsRepo) CreateVariantWithTx(ctx context.Context, tx *sqlx.Tx, variant *model.ProductVariant) error {
	m.createCalled = true
	if m.createFn != nil {
		return m.createFn(ctx, tx, variant)
	}
	variant.ID = 42
	return nil
}

type mockProductOptionsRepo struct {
	valuesByIDs     model.ProductOptionValues
	valuesByIDsErr  error
	createLinksFn   func(ctx context.Context, tx *sqlx.Tx, values model.ProductVariantOptionValues) error
	createLinksCall model.ProductVariantOptionValues
	linksCreated    bool
}

func (m *mockProductOptionsRepo) CreateProductOptionsWithTx(context.Context, *sqlx.Tx, model.ProductOptions) error {
	return nil
}
func (m *mockProductOptionsRepo) CreateProductOptionValuesWithTx(context.Context, *sqlx.Tx, model.ProductOptionValues) error {
	return nil
}
func (m *mockProductOptionsRepo) CreateVariantOptionValuesWithTx(ctx context.Context, tx *sqlx.Tx, values model.ProductVariantOptionValues) error {
	m.linksCreated = true
	m.createLinksCall = append(model.ProductVariantOptionValues{}, values...)
	if m.createLinksFn != nil {
		return m.createLinksFn(ctx, tx, values)
	}
	return nil
}
func (m *mockProductOptionsRepo) GetOptionsByProductID(context.Context, uint) (model.ProductOptions, error) {
	return nil, nil
}
func (m *mockProductOptionsRepo) GetOptionValuesByIDs(context.Context, []uint) (model.ProductOptionValues, error) {
	return m.valuesByIDs, m.valuesByIDsErr
}
func (m *mockProductOptionsRepo) GetOptionValuesByVariantIDs(context.Context, []uint) (model.ProductVariantOptionValues, error) {
	return nil, nil
}

type stubTxRepo struct {
	lastTx *db.Transaction
}

func (s *stubTxRepo) BeginTransaction(context.Context) (*db.Transaction, error) {
	s.lastTx = &db.Transaction{}
	return s.lastTx, nil
}

func TestCreateVariant_RejectsDuplicateOptionValueIDs(t *testing.T) {
	svc := NewProductVariantsService(&mockProductVariantsRepo{}, &mockProductOptionsRepo{}, &stubTxRepo{})
	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-1", Price: 100, Quantity: 1, OptionValueIDs: []uint{11, 11},
	}, &model.Product{ID: 1})
	require.ErrorIs(t, err, httpx.ErrDuplicateOptionValueID)
}

func TestCreateVariant_RejectsMissingOptionValue(t *testing.T) {
	opts := &mockProductOptionsRepo{
		valuesByIDs: model.ProductOptionValues{
			{ID: 11, OptionID: 1, ProductID: 1},
		},
	}
	svc := NewProductVariantsService(&mockProductVariantsRepo{}, opts, &stubTxRepo{})
	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-1", Price: 100, Quantity: 1, OptionValueIDs: []uint{11, 25},
	}, &model.Product{ID: 1})
	require.ErrorIs(t, err, httpx.ErrOptionValueNotFound)
}

func TestCreateVariant_RejectsOptionValueFromOtherProduct(t *testing.T) {
	opts := &mockProductOptionsRepo{
		valuesByIDs: model.ProductOptionValues{
			{ID: 11, OptionID: 1, ProductID: 99},
		},
	}
	svc := NewProductVariantsService(&mockProductVariantsRepo{}, opts, &stubTxRepo{})
	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-1", Price: 100, Quantity: 1, OptionValueIDs: []uint{11},
	}, &model.Product{ID: 1})
	require.ErrorIs(t, err, httpx.ErrInvalidOptionValues)
}

func TestCreateVariant_RejectsMultipleValuesForSameOption(t *testing.T) {
	opts := &mockProductOptionsRepo{
		valuesByIDs: model.ProductOptionValues{
			{ID: 11, OptionID: 1, ProductID: 1},
			{ID: 12, OptionID: 1, ProductID: 1},
		},
	}
	svc := NewProductVariantsService(&mockProductVariantsRepo{}, opts, &stubTxRepo{})
	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-1", Price: 100, Quantity: 1, OptionValueIDs: []uint{11, 12},
	}, &model.Product{ID: 1})
	require.ErrorIs(t, err, httpx.ErrMultipleValuesForOption)
}

func TestCreateVariant_SuccessCreatesLinksInTransaction(t *testing.T) {
	variantsRepo := &mockProductVariantsRepo{
		createFn: func(_ context.Context, _ *sqlx.Tx, variant *model.ProductVariant) error {
			variant.ID = 7
			return nil
		},
	}
	opts := &mockProductOptionsRepo{
		valuesByIDs: model.ProductOptionValues{
			{ID: 11, OptionID: 1, ProductID: 1},
			{ID: 25, OptionID: 2, ProductID: 1},
		},
	}
	txRepo := &stubTxRepo{}
	svc := NewProductVariantsService(variantsRepo, opts, txRepo)

	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-BLK-M", Price: 2999, Quantity: 10, OptionValueIDs: []uint{11, 25},
	}, &model.Product{ID: 1})
	require.NoError(t, err)
	require.True(t, variantsRepo.createCalled)
	require.True(t, opts.linksCreated)
	require.NotNil(t, txRepo.lastTx)
	require.True(t, txRepo.lastTx.CanCommit)
	require.Len(t, opts.createLinksCall, 2)
	require.Equal(t, uint(7), opts.createLinksCall[0].VariantID)
	require.Equal(t, uint(1), opts.createLinksCall[0].OptionID)
	require.Equal(t, uint(11), opts.createLinksCall[0].OptionValueID)
}

func TestCreateVariant_RollsBackWhenLinkCreateFails(t *testing.T) {
	variantsRepo := &mockProductVariantsRepo{
		createFn: func(_ context.Context, _ *sqlx.Tx, variant *model.ProductVariant) error {
			variant.ID = 7
			return nil
		},
	}
	opts := &mockProductOptionsRepo{
		valuesByIDs: model.ProductOptionValues{
			{ID: 11, OptionID: 1, ProductID: 1},
		},
		createLinksFn: func(context.Context, *sqlx.Tx, model.ProductVariantOptionValues) error {
			return errors.New("link insert failed")
		},
	}
	txRepo := &stubTxRepo{}
	svc := NewProductVariantsService(variantsRepo, opts, txRepo)

	err := svc.CreateVariant(context.Background(), &request.ProductVariantRequest{
		SKU: "TS-1", Price: 100, Quantity: 1, OptionValueIDs: []uint{11},
	}, &model.Product{ID: 1})
	require.Error(t, err)
	require.NotNil(t, txRepo.lastTx)
	require.False(t, txRepo.lastTx.CanCommit)
}

func TestBuildCartAttributesFromOptionValues(t *testing.T) {
	cs := &cartService{}
	variantMap := map[uint]*model.ProductVariant{
		1: {
			ID: 1, ProductID: 10, SKU: "TS-BLK-M", PriceAmount: uint64Ptr(2999), StockQty: 5,
			ProductVariantOptionValues: model.ProductVariantOptionValues{
				{Name: "Color", Value: "Black"},
				{Name: "Size", Value: "M"},
			},
		},
	}
	productMap := map[uint]*model.Product{
		10: {ID: 10, Name: "Tee"},
	}
	resp := cs.buildCartResponse(model.CartItems{{ID: 1, VariantID: 1, Quantity: 2}}, variantMap, productMap)
	require.Len(t, resp.Items, 1)
	require.Equal(t, map[string]string{"Color": "Black", "Size": "M"}, resp.Items[0].Variant.Attributes)
}

func uint64Ptr(v uint64) *uint64 { return &v }
