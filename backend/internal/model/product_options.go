package model

type ProductOptions []ProductOption

type ProductOption struct {
	ID                  uint                `db:"id" json:"id"`
	ProductID           uint                `db:"product_id" json:"product_id"`
	Name                string              `db:"name" json:"name"`
	Position            uint                `db:"position" json:"position"`
	ProductOptionValues ProductOptionValues `db:"-" json:"product_option_values,omitempty"`
}

type ProductOptionValues []ProductOptionValue

type ProductOptionValue struct {
	ID        uint   `db:"id" json:"id"`
	OptionID  uint   `db:"option_id" json:"option_id"`
	Value     string `db:"value" json:"value"`
	Position  uint   `db:"position" json:"position"`
	ProductID uint   `db:"product_id" json:"-"` // join-derived for validation; not a column on product_option_values
}
