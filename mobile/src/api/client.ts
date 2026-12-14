import {
  AuthService,
  TokenManager,
  configureSharedApi,
  createApiClient,
  type ApiClient,
} from '@selectify/shared';
import { getApiBaseUrl, getProductFilesBaseUrl } from './env';
import { parseSetCookie } from './parseSetCookie';
import { secureTokenStorage } from './secureStore';

let configured = false;
let tokenManager: TokenManager | null = null;
let apiClient: ApiClient | null = null;
let authService: AuthService | null = null;
let onUnauthorizedHandler: ((path: string) => void) | undefined;

export function ensureApiConfigured(): void {
  if (configured) return;
  configureSharedApi({
    apiBaseUrl: getApiBaseUrl(),
    productFilesBaseUrl: getProductFilesBaseUrl(),
  });
  configured = true;
}

export function getTokenManager(): TokenManager {
  ensureApiConfigured();
  if (!tokenManager) {
    tokenManager = new TokenManager(secureTokenStorage);
  }
  return tokenManager;
}

export function getApiClient(onUnauthorized?: (path: string) => void): ApiClient {
  ensureApiConfigured();
  if (onUnauthorized) onUnauthorizedHandler = onUnauthorized;
  if (!apiClient) {
    apiClient = createApiClient({
      tokens: getTokenManager(),
      onUnauthorized: (path) => onUnauthorizedHandler?.(path),
    });
  }
  return apiClient;
}

/** Reset singleton client after logout / unauthorized so next calls stay fresh. */
export function resetApiClient(): void {
  apiClient = null;
}

export function getAuthService(): AuthService {
  if (!authService) {
    authService = new AuthService(getTokenManager());
  }
  return authService;
}

export { parseSetCookie };
