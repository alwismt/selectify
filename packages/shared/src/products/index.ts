import type { ApiClient } from "../api/client";
import { API_PATHS, productById, productVariants } from "../api/paths";
import { productFileUrl } from "../api/config";
import type { ApiProduct, Product } from "../types/product";
import { mapApiProductToProduct } from "../types/product";
import type { SiteCurrency } from "../types/siteConfig";
import { isSiteCurrency } from "../types/siteConfig";
import type { SiteConfig } from "../types/siteConfig";
import type { ApiVariant } from "../types/variant";
import { normalizeVariants } from "../types/variant";
import { parseCategoriesResponse } from "../categories";
import type { ApiCategory } from "../types/category";
import { normalizeCart, type CartResponse } from "../types/cart";

export async function fetchProducts(
  client: ApiClient,
  currency?: SiteCurrency | null
): Promise<Product[]> {
  const raw = await client.apiClientGet<ApiProduct[]>(API_PATHS.products);
  return raw.map((api) => mapApiProductToProduct(api, currency, productFileUrl));
}

export async function fetchProductById(
  client: ApiClient,
  productId: number,
  currency?: SiteCurrency | null
): Promise<Product | null> {
  if (!Number.isInteger(productId) || productId <= 0) return null;
  try {
    const api = await client.apiClientGet<ApiProduct>(productById(productId));
    return mapApiProductToProduct(api, currency, productFileUrl);
  } catch {
    return null;
  }
}

export async function fetchProductVariants(
  client: ApiClient,
  productId: number
): Promise<ApiVariant[]> {
  try {
    const raw = await client.apiClientGet<unknown>(productVariants(productId));
    return normalizeVariants(raw);
  } catch {
    return [];
  }
}

export async function fetchCategories(
  client: ApiClient
): Promise<ApiCategory[] | null> {
  try {
    const data = await client.apiClientGet<unknown>(API_PATHS.categories);
    return parseCategoriesResponse(data);
  } catch {
    return null;
  }
}

export async function fetchSiteConfig(
  client: ApiClient
): Promise<SiteConfig | null> {
  try {
    const data = await client.apiClientGet<unknown>(API_PATHS.config);
    if (!data || typeof data !== "object") return null;
    const currency = (data as Record<string, unknown>).currency;
    if (currency == null) return { currency: null };
    if (!isSiteCurrency(currency)) return null;
    return { currency };
  } catch {
    return null;
  }
}

export async function fetchCart(
  client: ApiClient
): Promise<CartResponse | null> {
  try {
    const data = await client.apiClientGet<unknown>(API_PATHS.cart);
    return normalizeCart(data);
  } catch {
    return null;
  }
}

/** New Arrivals: newest products first (by id desc as a stable proxy). */
export function selectNewArrivals(
  products: Product[],
  limit = 12
): Product[] {
  return [...products]
    .sort((a, b) => b.id - a.id)
    .slice(0, limit);
}

export type AddToCartInput = {
  variantId: number;
  quantity: number;
};

export async function addCartItem(
  client: ApiClient,
  input: AddToCartInput
): Promise<void> {
  await client.apiClientPost(API_PATHS.cartItems, {
    quantity: input.quantity,
    variant_id: input.variantId,
  });
}
