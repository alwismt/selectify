package product

import (
	"net/http"

	"alwis.dev/selectify/internal/helper/validation"
	"alwis.dev/selectify/internal/httpx"
	"alwis.dev/selectify/internal/httpx/request"
	"alwis.dev/selectify/internal/logger"
	"alwis.dev/selectify/internal/model"
)

func (c *controller) GetProductOptions(w http.ResponseWriter, r *http.Request, _ *model.LoggedInSession, _ *model.Merchant, product *model.Product) {
	ctx := r.Context()

	options, err := c.productOptionsService.GetOptionsByProductID(ctx, product)
	if err != nil {
		_ = logger.Error(ctx, err, "Failed to get product options")
		httpx.SendError(w, httpx.ErrBadRequest)
		return
	}

	if err = httpx.NewJsonSender(options, http.StatusOK).Send(w); err != nil {
		_ = logger.Error(ctx, err, "failed to send response")
		httpx.SendError(w, httpx.ErrBadRequest)
	}
}

func (c *controller) CreateProductOptions(w http.ResponseWriter, r *http.Request, _ *model.LoggedInSession,
	_ *model.Merchant, product *model.Product) {
	ctx := r.Context()
	req := new(request.ProductOptionsRequest)

	if err := httpx.MustDecodeJson(w, r, req); err != nil {
		_ = logger.Errorf(ctx, err, "Failed to decode body")
		return
	}

	req.Sanitize()

	if err := validation.Validate.Struct(req); err != nil {
		_ = logger.Errorf(ctx, err, "Validation error")
		fieldErrors := httpx.ValidationErrorsToMap(err)
		_ = httpx.SendJson(w, http.StatusBadRequest, fieldErrors)
		return
	}

	options, err := c.productOptionsService.CreateProductOptions(ctx, req, product)
	if err != nil {
		_ = logger.Error(ctx, err, "Failed to create product options")
		httpx.SendError(w, err)
		return
	}

	if err := httpx.SendJson(w, http.StatusCreated, options); err != nil {
		_ = logger.Error(ctx, err, "failed to send response")
		httpx.SendError(w, httpx.ErrBadRequest)
	}
}
