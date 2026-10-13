/**
 * Public environment variables (EXPO_PUBLIC_*).
 * Set values in mobile/.env — see .env-example.
 */
export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? '',
} as const;
