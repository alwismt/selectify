import {
  AuthService,
  TokenManager,
  configureSharedApi,
  createApiClient,
} from '@selectify/shared';

import { env } from '@/constants/env';
import { mobileTokenStorage } from './mobileTokenStorage';

configureSharedApi({
  apiBaseUrl: env.apiUrl,
  productFilesBaseUrl: env.productFilesBaseUrl,
});

export const tokenManager = new TokenManager(mobileTokenStorage);
export const authService = new AuthService(tokenManager);

export const apiClient = createApiClient({
  tokens: tokenManager,
  onUnauthorized: () => {
    void tokenManager.clearSession();
  },
});
