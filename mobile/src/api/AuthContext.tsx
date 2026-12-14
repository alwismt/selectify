import {
  API_PATHS,
  apiUrl,
  type Product as SharedProduct,
} from '@selectify/shared';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getApiClient,
  getAuthService,
  getTokenManager,
  parseSetCookie,
  resetApiClient,
} from './client';

export type AuthUser = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  status?: string;
};

type RegisterInput = {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type AuthContextValue = {
  ready: boolean;
  authenticated: boolean;
  user: AuthUser | null;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ ok: true } | { ok: false; message: string }>;
  register: (input: RegisterInput) => Promise<{ ok: true } | { ok: false; message: string }>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ ok: true } | { ok: false; message: string }>;
  resetPassword: (token: string, password: string, confirmPassword: string) => Promise<{ ok: true } | { ok: false; message: string }>;
  refreshUser: () => Promise<void>;
  onUnauthorized: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

async function readStatusMessage(res: Response): Promise<string> {
  const data = (await res.json().catch(() => ({}))) as {
    message?: string;
    status?: string;
  };
  if (typeof data.message === 'string' && data.message) return data.message;
  return `Request failed (${res.status})`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  const clearSessionLocal = useCallback(async () => {
    await getTokenManager().clearSession();
    resetApiClient();
    setUser(null);
  }, []);

  const onUnauthorized = useCallback(() => {
    void clearSessionLocal();
  }, [clearSessionLocal]);

  const refreshUser = useCallback(async () => {
    const client = getApiClient(onUnauthorized);
    const info = await client.apiClientGet<AuthUser>(API_PATHS.userInfo);
    setUser(info);
  }, [onUnauthorized]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const session = await getTokenManager().getSession();
        if (!session.sessionToken) {
          if (!cancelled) setUser(null);
          return;
        }
        const client = getApiClient(() => {
          if (!cancelled) void clearSessionLocal();
        });
        const info = await client.apiClientGet<AuthUser>(API_PATHS.userInfo);
        if (!cancelled) setUser(info);
      } catch {
        await clearSessionLocal();
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [clearSessionLocal]);

  const login = useCallback(async (email: string, password: string, rememberMe = true) => {
    const auth = getAuthService();
    const result = await auth.login(
      { email, password, rememberMe },
      { parseSetCookie },
    );
    if (!result.ok) return result;

    const session = await getTokenManager().getSession();
    if (!session.sessionToken) {
      return {
        ok: false as const,
        message:
          'Login succeeded but no session cookie was returned. Native Set-Cookie parsing may be unavailable.',
      };
    }

    try {
      resetApiClient();
      await refreshUser();
      return { ok: true as const };
    } catch {
      await clearSessionLocal();
      return { ok: false as const, message: 'Logged in but failed to load profile.' };
    }
  }, [clearSessionLocal, refreshUser]);

  const register = useCallback(async (input: RegisterInput) => {
    const res = await fetch(apiUrl('/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: input.email,
        password: input.password,
        confirm_password: input.confirmPassword,
        first_name: input.firstName,
        last_name: input.lastName,
        phone: input.phone,
      }),
    });

    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (data && typeof data === 'object' && !('status' in data)) {
        const firstField = Object.values(data).find((v) => typeof v === 'string');
        return {
          ok: false as const,
          message: typeof firstField === 'string' ? firstField : await readStatusMessage(res),
        };
      }
      return { ok: false as const, message: await readStatusMessage(res) };
    }

    const parsed = parseSetCookie(res);
    if (!parsed.sessionToken) {
      return {
        ok: false as const,
        message:
          'Registration succeeded but no session cookie was returned. Native Set-Cookie parsing may be unavailable.',
      };
    }
    await getTokenManager().setSession({
      sessionToken: parsed.sessionToken,
      deviceToken: parsed.deviceToken ?? null,
    });
    resetApiClient();
    try {
      await refreshUser();
      return { ok: true as const };
    } catch {
      await clearSessionLocal();
      return { ok: false as const, message: 'Registered but failed to load profile.' };
    }
  }, [clearSessionLocal, refreshUser]);

  const logout = useCallback(async () => {
    try {
      await getAuthService().logout();
    } finally {
      resetApiClient();
      setUser(null);
    }
  }, []);

  const forgotPassword = useCallback(async (email: string) => {
    const res = await fetch(apiUrl(API_PATHS.authForgotPassword), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) return { ok: false as const, message: await readStatusMessage(res) };
    return { ok: true as const };
  }, []);

  const resetPassword = useCallback(async (token: string, password: string, confirmPassword: string) => {
    const res = await fetch(apiUrl(API_PATHS.authResetPassword), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        password,
        confirm_password: confirmPassword,
      }),
    });
    if (!res.ok) return { ok: false as const, message: await readStatusMessage(res) };
    return { ok: true as const };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      authenticated: !!user,
      user,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      refreshUser,
      onUnauthorized,
    }),
    [
      ready,
      user,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      refreshUser,
      onUnauthorized,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/** Narrow helper for screens that only need catalog product typing from shared. */
export type CatalogProduct = SharedProduct;
