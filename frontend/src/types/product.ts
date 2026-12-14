export type {
  Product,
  ApiProductFile,
  ApiProduct,
} from "@selectify/shared";

// Ensure shared URL helpers are configured for this process.
import "@/lib/api/config";
import {
  mapApiProductToProduct as sharedMap,
  productFileUrl,
  type ApiProduct,
  type Product,
  type SiteCurrency,
} from "@selectify/shared";

/**
 * Maps backend product → UI Product, resolving CDN file URLs via shared config
 * (configured in `@/lib/api/config`).
 */
export function mapApiProductToProduct(
  api: ApiProduct,
  currency?: SiteCurrency | null
): Product {
  return sharedMap(api, currency, productFileUrl);
}
