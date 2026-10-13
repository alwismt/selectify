package service

import (
	"context"

	"alwis.dev/selectify/internal/httpx"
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
	productOptionsRepo repo.ProductOptionsRepo
	txRepo             repo.TransactionRepo
}

func NewProductVariantsService(
	proVariantsRepo repo.ProductVariantsRepo,
	productOptionsRepo repo.ProductOptionsRepo,
	txRepo repo.TransactionRepo,
) ProductVariantsService {
	return &productVariantsService{
		proVariantsRepo:    proVariantsRepo,
		productOptionsRepo: productOptionsRepo,
		txRepo:             txRepo,
	}
}

func (s *productVariantsService) GetProVariantsForProduct(ctx context.Context, product *model.Product) (model.ProductVariants, error) {
	return s.proVariantsRepo.GetVariantsForProduct(ctx, product.ID)
}

func (s *productVariantsService) CreateVariant(ctx context.Context, req *request.ProductVariantRequest, product *model.Product) error {
	links, err := s.resolveVariantOptionLinks(ctx, product.ID, req.OptionValueIDs)
	if err != nil {
		return err
	}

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

	for i := range links {
		links[i].VariantID = variant.ID
	}

	if err = s.productOptionsRepo.CreateVariantOptionValuesWithTx(ctx, tx.Transaction, links); err != nil {
		return logger.Errorf(ctx, err, "failed to create product variant option values")
	}

	tx.CanCommit = true
	return nil
}

func (s *productVariantsService) resolveVariantOptionLinks(
	ctx context.Context,
	productID uint,
	optionValueIDs []uint,
) (model.ProductVariantOptionValues, error) {
	seenValueIDs := make(map[uint]struct{}, len(optionValueIDs))
	for _, id := range optionValueIDs {
		if _, ok := seenValueIDs[id]; ok {
			return nil, httpx.ErrDuplicateOptionValueID
		}
		seenValueIDs[id] = struct{}{}
	}

	values, err := s.productOptionsRepo.GetOptionValuesByIDs(ctx, optionValueIDs)
	if err != nil {
		return nil, logger.Errorf(ctx, err, "failed to load option values")
	}

	if len(values) != len(optionValueIDs) {
		return nil, httpx.ErrOptionValueNotFound
	}

	seenOptionIDs := make(map[uint]struct{}, len(values))
	links := make(model.ProductVariantOptionValues, 0, len(values))

	for _, value := range values {
		if value.ProductID != productID {
			return nil, httpx.ErrInvalidOptionValues
		}
		if _, ok := seenOptionIDs[value.OptionID]; ok {
			return nil, httpx.ErrMultipleValuesForOption
		}
		seenOptionIDs[value.OptionID] = struct{}{}

		links = append(links, model.ProductVariantOptionValue{
			OptionID:      value.OptionID,
			OptionValueID: value.ID,
		})
	}

	return links, nil
}
