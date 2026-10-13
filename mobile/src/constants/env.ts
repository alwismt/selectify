/**
 * Public environment variables (EXPO_PUBLIC_*).
 * Set values in mobile/.env — see .env-example.
 */
export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? '',
  productFilesBaseUrl: process.env.EXPO_PUBLIC_PRODUCT_FILES_BASE_URL ?? '',
} as const;
