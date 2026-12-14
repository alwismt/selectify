package service

import (
	"context"

	"alwis.dev/selectify/internal/httpx/request"
	"alwis.dev/selectify/internal/logger"
	"alwis.dev/selectify/internal/model"
	"alwis.dev/selectify/internal/repo"
)

type ProductOptionsService interface {
	GetOptionsByProductID(ctx context.Context, product *model.Product) (model.ProductOptions, error)
	CreateProductOptions(ctx context.Context, req *request.ProductOptionsRequest, product *model.Product) (model.ProductOptions, error)
}

type productOptionsService struct {
	productOptionsRepo repo.ProductOptionsRepo
	txRepo             repo.TransactionRepo
}

func NewProductOptionsService(productOptionsRepo repo.ProductOptionsRepo, txRepo repo.TransactionRepo) ProductOptionsService {
	return &productOptionsService{
		productOptionsRepo: productOptionsRepo,
		txRepo:             txRepo,
	}
}

func (s *productOptionsService) GetOptionsByProductID(ctx context.Context, product *model.Product) (model.ProductOptions, error) {
	return s.productOptionsRepo.GetOptionsByProductID(ctx, product.ID)
}

func (s *productOptionsService) CreateProductOptions(ctx context.Context, req *request.ProductOptionsRequest, product *model.Product) (model.ProductOptions, error) {
	options := make(model.ProductOptions, 0, len(req.Options))
	for i, optReq := range req.Options {
		options = append(options, model.ProductOption{
			ProductID: product.ID,
			Name:      optReq.Name,
			Position:  uint(i),
		})
		if optReq.Position > 0 {
			options[i].Position = optReq.Position
		}
	}

	tx, err := s.txRepo.BeginTransaction(ctx)
	if err != nil {
		return nil, logger.Errorf(ctx, err, "failed to begin transaction")
	}
	defer tx.End()

	if err = s.productOptionsRepo.CreateProductOptionsWithTx(ctx, tx.Transaction, options); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to create product options")
	}

	var allValues model.ProductOptionValues
	for i, optReq := range req.Options {
		for j, value := range optReq.Values {
			allValues = append(allValues, model.ProductOptionValue{
				OptionID: options[i].ID,
				Value:    value,
				Position: uint(j),
			})
		}
	}

	if err = s.productOptionsRepo.CreateProductOptionValuesWithTx(ctx, tx.Transaction, allValues); err != nil {
		return nil, logger.Errorf(ctx, err, "failed to create product option values")
	}

	valueIdx := 0
	for i, optReq := range req.Options {
		count := len(optReq.Values)
		options[i].ProductOptionValues = append(model.ProductOptionValues{}, allValues[valueIdx:valueIdx+count]...)
		valueIdx += count
	}

	tx.CanCommit = true
	return options, nil
}
