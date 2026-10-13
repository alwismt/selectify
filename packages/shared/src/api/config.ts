export type SharedApiConfig = {
  /** Backend API base URL (no trailing slash). Empty = relative paths. */
  apiBaseUrl: string;
  /** CDN / files base URL (no trailing slash). */
  productFilesBaseUrl: string;
};

let config: SharedApiConfig = {
  apiBaseUrl: "",
  productFilesBaseUrl: "",
};

/** Call once at app startup (web + mobile) before making API/file URL calls. */
export function configureSharedApi(next: Partial<SharedApiConfig>): void {
  config = {
    apiBaseUrl: (next.apiBaseUrl ?? config.apiBaseUrl).replace(/\/$/, ""),
    productFilesBaseUrl: (next.productFilesBaseUrl ?? config.productFilesBaseUrl).replace(
      /\/$/,
      ""
    ),
  };
}

export function getSharedApiConfig(): SharedApiConfig {
  return config;
}

export function getApiBaseUrl(): string {
  return config.apiBaseUrl;
}

export function getProductFilesBaseUrl(): string {
  return config.productFilesBaseUrl;
}

/** Build full API URL from a path (e.g. API_PATHS.order). */
export function apiUrl(path: string): string {
  const base = getApiBaseUrl();
  if (!base) return path;
  return base.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

/** Public CDN URL for any path under the product-files base. */
export function filesUrl(path: string): string {
  const base = getProductFilesBaseUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!base) return normalized;
  return `${base}${normalized}`;
}

/**
 * Public image URL for a product file id.
 * Shape: `{base}/products/{fileId}` (no extension).
 */
export function productFileUrl(fileId: string | null | undefined): string {
  if (!fileId || !getProductFilesBaseUrl()) return "";
  return filesUrl(`/products/${fileId}`);
}

/**
 * Public image URL for a user profile file id.
 * Shape: `{base}/users/{fileId}` (no extension).
 */
export function userFileUrl(fileId: string | null | undefined): string {
  if (!fileId || !getProductFilesBaseUrl()) return "";
  return filesUrl(`/users/${fileId}`);
}

/**
 * Public image URL for a merchant logo object key.
 * Logo is stored as a full object key (e.g. `merchant/logo/{uuid}-{slug}`).
 */
export function merchantLogoUrl(logo: string | null | undefined): string {
  if (!logo || !getProductFilesBaseUrl()) return "";
  return filesUrl(logo.startsWith("/") ? logo : `/${logo}`);
}
