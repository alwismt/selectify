import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addCartItem,
  availableVariantQuantity,
  fetchCart,
  fetchProductVariants,
  type Product,
} from '@selectify/shared';

import { apiClient, tokenManager } from '@/services/api/client';
import { queryKeys } from './queryKeys';

export function useCart() {
  return useQuery({
    queryKey: queryKeys.cart,
    queryFn: async () => {
      const session = await tokenManager.getSession();
      if (!session.sessionToken) return null;
      return fetchCart(apiClient);
    },
  });
}

export function useCartItemCount(): number {
  const { data } = useCart();
  return data?.item_count ?? 0;
}

export type AddProductResult =
  | { status: 'added' }
  | { status: 'needs_options' }
  | { status: 'unavailable' }
  | { status: 'unauthenticated' }
  | { status: 'error'; message: string };

/**
 * Add a product to cart using shared variant rules:
 * - 0 purchasable variants → unavailable
 * - 1 purchasable variant with no real option choice → add immediately
 * - multiple / needs selection → needs_options (navigate to details)
 */
export function useAddProductToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product): Promise<AddProductResult> => {
      const session = await tokenManager.getSession();
      if (!session.sessionToken) {
        return { status: 'unauthenticated' };
      }

      const variants = await fetchProductVariants(apiClient, product.id);
      const purchasable = variants.filter(
        (v) => availableVariantQuantity(v) > 0
      );

      if (purchasable.length === 0) {
        return { status: 'unavailable' };
      }

      if (purchasable.length === 1) {
        try {
          await addCartItem(apiClient, {
            variantId: purchasable[0].id,
            quantity: 1,
          });
          return { status: 'added' };
        } catch (err) {
          return {
            status: 'error',
            message: err instanceof Error ? err.message : 'Add to cart failed',
          };
        }
      }

      return { status: 'needs_options' };
    },
    onSuccess: (result) => {
      if (result.status === 'added') {
        void queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      }
    },
  });
}
