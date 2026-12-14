import {
  formatMoney,
  type Product as SharedProduct,
  type SiteCurrency,
  type CartItem,
  type ApiCategory,
} from '@selectify/shared';
import type { ImageSourcePropType } from 'react-native';
import type { Product } from '../types';

const placeholder = require('../assets/headphones.png') as ImageSourcePropType;

export function sharedProductToUi(
  product: SharedProduct,
  currency?: SiteCurrency | null,
): Product {
  const uri = product.imgs?.previews?.[0] || product.imgs?.thumbnails?.[0];
  return {
    id: String(product.id),
    numericId: product.id,
    name: product.title,
    price: product.discountedPrice ?? product.price,
    originalPrice:
      product.discountedPrice !== product.price ? product.price : undefined,
    rating: 0,
    reviews: product.reviews ? String(product.reviews) : '0',
    image: uri ? { uri } : placeholder,
    description: product.description,
    inStock: product.inStock,
    currencyCode: currency?.code ?? product.currency,
    minorUnit: currency?.minorUnit ?? product.minorUnit ?? 2,
  };
}

export function formatMinor(
  amount: number,
  currency?: Pick<SiteCurrency, 'code' | 'minorUnit'> | null,
  fallbackCode = 'EUR',
  fallbackMinor = 2,
): string {
  return formatMoney(amount, {
    code: currency?.code ?? fallbackCode,
    minorUnit: currency?.minorUnit ?? fallbackMinor,
  });
}

export function cartItemLabel(item: CartItem): string {
  const attrs = item.variant.attributes ?? {};
  const values = Object.values(attrs);
  return values.length ? values.join(' · ') : item.variant.sku;
}

export type UiCategory = {
  id: string;
  numericId: number;
  name: string;
  slug: string;
  image: ImageSourcePropType;
};

export function mapCategories(
  categories: ApiCategory[],
  imageForIndex: (index: number) => ImageSourcePropType,
): UiCategory[] {
  return categories.map((category, index) => ({
    id: String(category.categoryId),
    numericId: category.categoryId,
    name: category.name,
    slug: category.slug,
    image: imageForIndex(index),
  }));
}
