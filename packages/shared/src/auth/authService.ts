import { API_PATHS } from "../api/paths";
import { apiUrl } from "../api/config";
import type { TokenManager } from "./tokenManager";

export type LoginCredentials = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

export type LoginResult =
  | { ok: true }
  | { ok: false; message: string };

/**
 * Platform-agnostic auth helpers.
 * Callers must persist session tokens via TokenManager (mobile SecureStore /
 * web cookie jar). Browser cookie auth continues to use credentials: "include".
 */
export class AuthService {
  constructor(private readonly tokens: TokenManager) {}

  async login(
    credentials: LoginCredentials,
    options?: {
      /** When provided, used instead of shared apiUrl (e.g. web same-origin proxy). */
      request?: (path: string, init: RequestInit) => Promise<Response>;
      parseSetCookie?: (response: Response) => {
        sessionToken?: string;
        deviceToken?: string;
      };
    }
  ): Promise<LoginResult> {
    const body = JSON.stringify({
      email: credentials.email,
      password: credentials.password,
      remember_me: Boolean(credentials.rememberMe),
    });

    const request =
      options?.request ??
      ((path: string, init: RequestInit) => fetch(apiUrl(path), init));

    const res = await request(API_PATHS.authLogin, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

    const data = (await res.json().catch(() => ({}))) as {
      status?: string;
      message?: string;
    };

    if (!(res.ok && data.status === "ok")) {
      return {
        ok: false,
        message:
          typeof data.message === "string"
            ? data.message
            : "Invalid email or password.",
      };
    }

    const parsed = options?.parseSetCookie?.(res);
    if (parsed?.sessionToken) {
      await this.tokens.setSession({
        sessionToken: parsed.sessionToken,
        deviceToken: parsed.deviceToken ?? null,
      });
    }

    return { ok: true };
  }

  async logout(
    request?: (path: string, init: RequestInit) => Promise<Response>
  ): Promise<void> {
    const cookie = await this.tokens.getCookieHeader();
    const doRequest =
      request ??
      ((path: string, init: RequestInit) => fetch(apiUrl(path), init));
    try {
      await doRequest(API_PATHS.logout, {
        method: "POST",
        headers: cookie ? { Cookie: cookie } : undefined,
      });
    } finally {
      await this.tokens.clearSession();
    }
  }
}
