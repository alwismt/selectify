package model

import (
	"time"
)

type ProductVariants []ProductVariant

type ProductVariant struct {
	ID                         uint                       `db:"id" json:"id"`
	ProductID                  uint                       `db:"product_id" json:"product_id"`
	SKU                        string                     `db:"sku" json:"sku"`
	PriceAmount                *uint64                    `db:"price_amount" json:"price_amount,omitempty"`
	StockQty                   uint                       `db:"stock_qty" json:"stock_quantity"`
	ReservedQty                uint                       `db:"reserved_qty" json:"reserved_quantity"`
	CreatedAt                  time.Time                  `db:"created_at" json:"created_at"`
	UpdatedAt                  time.Time                  `db:"updated_at" json:"updated_at"`
	DeletedAt                  *time.Time                 `db:"deleted_at" json:"deleted_at,omitempty"`
	ProductVariantOptionValues ProductVariantOptionValues `db:"-" json:"product_variant_option_values"`
	ProductFiles               ProductFiles               `db:"-" json:"files"`
}

type ProductVariantOptionValues []ProductVariantOptionValue

type ProductVariantOptionValue struct {
	VariantID     uint   `db:"variant_id" json:"variant_id"`
	OptionID      uint   `db:"option_id" json:"option_id"`
	OptionValueID uint   `db:"option_value_id" json:"option_value_id"`
	Name          string `db:"-" json:"name"`
	Value         string `db:"-" json:"value"`
	Position      uint   `db:"-" json:"position"`
}

func (i *ProductVariant) AvailableStockQty() uint {
	return i.StockQty - i.ReservedQty
}
