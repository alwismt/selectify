import { apiUrl } from "./config";
import type { TokenManager } from "../auth/tokenManager";

export type ApiClientOptions = {
  /** Optional token manager — attaches Cookie header when a session exists. */
  tokens?: TokenManager;
  /**
   * Extra fetch defaults (e.g. credentials: "include" for browser cookie auth).
   * Mobile should omit credentials and rely on TokenManager Cookie headers.
   */
  fetchDefaults?: RequestInit;
  /** Called on definitive 401 responses (non-exempt paths). */
  onUnauthorized?: (path: string) => void;
  /** Paths that should not trigger onUnauthorized (login, etc.). */
  isAuthExemptPath?: (path: string) => boolean;
};

export type ClientRequestInit = Omit<RequestInit, "method">;

const DEFAULT_AUTH_EXEMPT = [
  "/auth/login",
  "/auth/register",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/logout",
];

export function isAuthExemptPath(path: string): boolean {
  return DEFAULT_AUTH_EXEMPT.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}?`)
  );
}

export function createApiClient(options: ApiClientOptions = {}) {
  const isExempt = options.isAuthExemptPath ?? isAuthExemptPath;

  async function clientFetch(
    path: string,
    init?: RequestInit
  ): Promise<Response> {
    const url = apiUrl(path);
    const headers = new Headers(init?.headers);
    const defaults = options.fetchDefaults ?? {};

    if (options.tokens) {
      const cookie = await options.tokens.getCookieHeader();
      if (cookie && !headers.has("Cookie")) {
        headers.set("Cookie", cookie);
      }
    }

    const res = await fetch(url, {
      ...defaults,
      ...init,
      headers,
    });

    if (
      res.status === 401 &&
      options.onUnauthorized &&
      !isExempt(path)
    ) {
      options.onUnauthorized(path);
    }

    return res;
  }

  async function apiClientGet<T = unknown>(
    path: string,
    init?: ClientRequestInit
  ): Promise<T> {
    const res = await clientFetch(path, { ...init, method: "GET" });
    if (!res.ok) {
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }
    return res.json() as Promise<T>;
  }

  async function apiClientPost<T = unknown>(
    path: string,
    body: unknown,
    init?: Omit<RequestInit, "method" | "body">
  ): Promise<T> {
    const res = await clientFetch(path, {
      ...init,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers as Record<string, string>),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }
    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  async function apiClientPatch<T = unknown>(
    path: string,
    body: unknown,
    init?: Omit<RequestInit, "method" | "body">
  ): Promise<T> {
    const res = await clientFetch(path, {
      ...init,
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers as Record<string, string>),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }
    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }

  async function apiClientDelete(path: string): Promise<void> {
    const res = await clientFetch(path, { method: "DELETE" });
    if (!res.ok) {
      throw new Error(`API error ${res.status}: ${res.statusText}`);
    }
  }

  return {
    clientFetch,
    apiClientGet,
    apiClientPost,
    apiClientPatch,
    apiClientDelete,
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
