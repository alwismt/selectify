import * as SecureStore from 'expo-secure-store';
import type { TokenStorage } from '@selectify/shared';

/**
 * Secure native storage for session tokens.
 * Backend auth uses the `slf` cookie value as the session secret.
 */
export const mobileTokenStorage: TokenStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },
  async setItem(key: string, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value);
  },
  async removeItem(key: string): Promise<void> {
    await SecureStore.deleteItemAsync(key);
  },
};
