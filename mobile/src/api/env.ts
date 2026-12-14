import Constants from 'expo-constants';

function readExtra(key: string): string {
  const extra = Constants.expoConfig?.extra as Record<string, string> | undefined;
  return extra?.[key] ?? '';
}

export function getApiBaseUrl(): string {
  return (
    process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '') ||
    readExtra('apiBaseUrl') ||
    'http://localhost:3001/api/v1'
  );
}

export function getProductFilesBaseUrl(): string {
  return (
    process.env.EXPO_PUBLIC_PRODUCT_FILES_BASE_URL?.replace(/\/$/, '') ||
    readExtra('productFilesBaseUrl') ||
    ''
  );
}

export function getStripePublishableKey(): string {
  return (
    process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
    readExtra('stripePublishableKey') ||
    ''
  );
}
