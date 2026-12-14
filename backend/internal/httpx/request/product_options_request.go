package request

import "strings"

type ProductOptionsRequest struct {
	Options []ProductOptionRequest `json:"options" validate:"required,min=1,dive"`
}

type ProductOptionRequest struct {
	Name     string   `json:"name" validate:"required"`
	Position uint     `json:"position"`
	Values   []string `json:"values" validate:"required,min=1,dive,required"`
}

func (r *ProductOptionsRequest) Sanitize() {
	for i := range r.Options {
		r.Options[i].Sanitize()
	}
}

func (r *ProductOptionRequest) Sanitize() {
	r.Name = strings.TrimSpace(r.Name)
	for i := range r.Values {
		r.Values[i] = strings.TrimSpace(r.Values[i])
	}
}
