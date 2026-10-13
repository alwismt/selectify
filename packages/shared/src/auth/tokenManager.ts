import {
  AUTH_STORAGE_KEYS,
  type TokenStorage,
} from "./storage";

export type SessionTokens = {
  sessionToken: string | null;
  signedIn: boolean;
  deviceToken: string | null;
};

export class TokenManager {
  constructor(private readonly storage: TokenStorage) {}

  async getSession(): Promise<SessionTokens> {
    const [sessionToken, signedIn, deviceToken] = await Promise.all([
      this.storage.getItem(AUTH_STORAGE_KEYS.sessionToken),
      this.storage.getItem(AUTH_STORAGE_KEYS.signedIn),
      this.storage.getItem(AUTH_STORAGE_KEYS.deviceToken),
    ]);
    return {
      sessionToken,
      signedIn: signedIn === "true",
      deviceToken,
    };
  }

  async setSession(tokens: {
    sessionToken: string;
    deviceToken?: string | null;
  }): Promise<void> {
    await this.storage.setItem(AUTH_STORAGE_KEYS.sessionToken, tokens.sessionToken);
    await this.storage.setItem(AUTH_STORAGE_KEYS.signedIn, "true");
    if (tokens.deviceToken) {
      await this.storage.setItem(AUTH_STORAGE_KEYS.deviceToken, tokens.deviceToken);
    }
  }

  async clearSession(): Promise<void> {
    await Promise.all([
      this.storage.removeItem(AUTH_STORAGE_KEYS.sessionToken),
      this.storage.setItem(AUTH_STORAGE_KEYS.signedIn, "false"),
      this.storage.removeItem(AUTH_STORAGE_KEYS.deviceToken),
    ]);
  }

  /**
   * Cookie header value for authenticated backend requests.
   * Backend expects `slf` (session) and optionally `slf_ss` / `slf_did`.
   */
  async getCookieHeader(): Promise<string | null> {
    const session = await this.getSession();
    if (!session.sessionToken) return null;
    const parts = [`slf=${session.sessionToken}`, "slf_ss=true"];
    if (session.deviceToken) {
      parts.push(`slf_did=${session.deviceToken}`);
    }
    return parts.join("; ");
  }
}
