import type { TokenStorage } from "@selectify/shared";

/**
 * Browser token storage for non-HttpOnly session mirrors.
 * Primary web auth remains cookie-based (`credentials: "include"`).
 * This adapter is for shared AuthService / TokenManager parity with mobile.
 */
export const webTokenStorage: TokenStorage = {
  async getItem(key: string): Promise<string | null> {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  async setItem(key: string, value: string): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // ignore quota / private mode
    }
  },
  async removeItem(key: string): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};
