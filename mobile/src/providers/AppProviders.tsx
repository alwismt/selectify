import { StripeProvider } from '@stripe/stripe-react-native';
import type { ReactNode } from 'react';
import { AuthProvider } from '../api/AuthContext';
import { CartProvider } from '../api/CartContext';
import { CatalogProvider } from '../api/CatalogContext';
import { CheckoutProvider } from '../api/CheckoutContext';
import { FavoritesProvider } from '../api/FavoritesContext';
import { ensureApiConfigured } from '../api/client';
import { getStripePublishableKey } from '../api/env';

ensureApiConfigured();

export function AppProviders({ children }: { children: ReactNode }) {
  const publishableKey = getStripePublishableKey();
  return (
    <StripeProvider publishableKey={publishableKey || 'pk_test_placeholder'}>
      <AuthProvider>
        <FavoritesProvider>
          <CatalogProvider>
            <CartProvider>
              <CheckoutProvider>{children}</CheckoutProvider>
            </CartProvider>
          </CatalogProvider>
        </FavoritesProvider>
      </AuthProvider>
    </StripeProvider>
  );
}
