package request

import "strings"

type ProductVariantRequest struct {
	SKU            string `json:"sku" validate:"required,sku"`
	Price          uint64 `json:"price" validate:"required,gt=0"`
	Quantity       uint   `json:"quantity" validate:"required,gt=0"`
	OptionValueIDs []uint `json:"option_value_ids" validate:"required,min=1,dive,gt=0"`
}

func (r *ProductVariantRequest) Sanitize() {
	if r.SKU != "" {
		r.SKU = strings.ToUpper(strings.TrimSpace(r.SKU))
	}
}
