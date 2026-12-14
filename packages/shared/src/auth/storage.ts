/**
 * Platform-agnostic token/session storage.
 * Web: cookie jar / localStorage adapter.
 * Mobile: SecureStore adapter.
 */
export type TokenStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export const AUTH_STORAGE_KEYS = {
  sessionToken: "selectify.session_token",
  signedIn: "selectify.signed_in",
  deviceToken: "selectify.device_token",
} as const;
