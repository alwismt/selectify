package request

import "strings"

type ProductVariantRequest struct {
	SKU        string                    `json:"sku" validate:"required,sku"`
	Price      uint64                    `json:"price" validate:"required,gt=0"`
	Quantity   uint                      `json:"quantity" validate:"required,gt=0"`
	Attributes []VariantAttributeRequest `json:"attributes" validate:"dive"`
}

type VariantAttributeRequest struct {
	Name  string `json:"name" validate:"required"`
	Value string `json:"value" validate:"required"`
}

func (r *ProductVariantRequest) Sanitize() {
	if r.SKU != "" {
		r.SKU = strings.ToUpper(strings.TrimSpace(r.SKU))
	}
	if r.Attributes != nil {
		for i := range r.Attributes {
			r.Attributes[i].Sanitize()
		}
	}
}

func (r *VariantAttributeRequest) Sanitize() {
	if r.Name != "" {
		r.Name = strings.TrimSpace(r.Name)
	}
	if r.Value != "" {
		r.Value = strings.TrimSpace(r.Value)
	}
}
