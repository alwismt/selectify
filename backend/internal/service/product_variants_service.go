package service

import (
	"context"

	"alwis.dev/selectify/internal/httpx/request"
	"alwis.dev/selectify/internal/logger"
	"alwis.dev/selectify/internal/model"
	"alwis.dev/selectify/internal/repo"
)

type ProductVariantsService interface {
	GetProVariantsForProduct(ctx context.Context, product *model.Product) (model.ProductVariants, error)
	CreateVariant(ctx context.Context, req *request.ProductVariantRequest, product *model.Product) error
}

type productVariantsService struct {
	proVariantsRepo    repo.ProductVariantsRepo
	productFileRepo    repo.ProductFileRepo
	proVariantAttrRepo repo.ProductVariantAttributesRepo
	txRepo             repo.TransactionRepo
}

func NewProductVariantsService(proVariantsRepo repo.ProductVariantsRepo, productFileRepo repo.ProductFileRepo,
	proVariantAttrRepo repo.ProductVariantAttributesRepo, txRepo repo.TransactionRepo) ProductVariantsService {
	return &productVariantsService{
		proVariantsRepo:    proVariantsRepo,
		productFileRepo:    productFileRepo,
		proVariantAttrRepo: proVariantAttrRepo,
		txRepo:             txRepo,
	}
}

func (s *productVariantsService) GetProVariantsForProduct(ctx context.Context, product *model.Product) (model.ProductVariants, error) {
	return s.proVariantsRepo.GetVariantsForProduct(ctx, product.ID)
}

func (s *productVariantsService) CreateVariant(ctx context.Context, req *request.ProductVariantRequest, product *model.Product) error {

	variant := &model.ProductVariant{
		ProductID:   product.ID,
		SKU:         req.SKU,
		PriceAmount: &req.Price,
		StockQty:    req.Quantity,
	}

	tx, err := s.txRepo.BeginTransaction(ctx)
	if err != nil {
		return logger.Errorf(ctx, err, "failed to begin transaction")
	}
	defer tx.End()

	if err = s.proVariantsRepo.CreateVariantWithTx(ctx, tx.Transaction, variant); err != nil {
		return logger.Errorf(ctx, err, "failed to create product variant")
	}

	for _, v := range req.Attributes {
		attr := &model.ProductVariantAttribute{
			VariantID: variant.ID,
			Name:      v.Name,
			Value:     v.Value,
		}
		if err = s.proVariantAttrRepo.CreateAttributeWithTx(ctx, tx.Transaction, attr); err != nil {
			return logger.Errorf(ctx, err, "failed to create product variant attribute")
		}
	}

	tx.CanCommit = true
	return nil
}
