import {
  configureSharedApi,
  API_PATHS,
  merchantProduct,
  merchantProductVariants,
  merchantProductOptions,
  productById,
  productVariants,
  cartItem,
  orderAddress,
  apiUrl as sharedApiUrl,
  getProductFilesBaseUrl as sharedGetProductFilesBaseUrl,
  filesUrl,
  productFileUrl,
  userFileUrl,
  merchantLogoUrl,
} from "@selectify/shared";

export {
  API_PATHS,
  merchantProduct,
  merchantProductVariants,
  merchantProductOptions,
  productById,
  productVariants,
  cartItem,
  orderAddress,
  filesUrl,
  productFileUrl,
  userFileUrl,
  merchantLogoUrl,
};

function resolveApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL ?? "";
  }
  return process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "";
}

function syncSharedConfig(): void {
  configureSharedApi({
    apiBaseUrl: resolveApiBaseUrl(),
    productFilesBaseUrl: process.env.NEXT_PUBLIC_PRODUCT_FILES_BASE_URL ?? "",
  });
}

// Sync on module load so server + client share the same URL helpers.
syncSharedConfig();

/** Base URL: empty for relative, or from env */
export function getApiBaseUrl(): string {
  syncSharedConfig();
  return resolveApiBaseUrl();
}

/** Build full API URL from a path (e.g. API_PATHS.order). */
export function apiUrl(path: string): string {
  syncSharedConfig();
  return sharedApiUrl(path);
}

/** Base URL for product/variant image files (no trailing slash). */
export function getProductFilesBaseUrl(): string {
  syncSharedConfig();
  return sharedGetProductFilesBaseUrl();
}
