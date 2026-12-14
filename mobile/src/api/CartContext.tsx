import {
  addCartItem,
  cartItem as cartItemPath,
  fetchCart,
  type CartItem,
  type CartResponse,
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
import { getApiClient } from './client';
import { useAuth } from './AuthContext';
import { useCatalog } from './CatalogContext';

type CartContextValue = {
  loading: boolean;
  error: string | null;
  cart: CartResponse | null;
  itemCount: number;
  refresh: () => Promise<void>;
  addItem: (
    variantId: number,
    quantity?: number,
  ) => Promise<{ ok: true } | { ok: false; message: string }>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearLocal: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function enrichCartImages(
  cart: CartResponse | null,
  products: SharedProduct[],
): CartResponse | null {
  if (!cart) return null;
  const byId = new Map(
    products.map((product) => [
      product.id,
      product.imgs?.previews?.[0] || product.imgs?.thumbnails?.[0] || null,
    ]),
  );
  return {
    ...cart,
    items: cart.items.map((item) => ({
      ...item,
      imageUrl: byId.get(item.variant.product.id) ?? item.imageUrl ?? null,
    })),
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { authenticated, onUnauthorized } = useAuth();
  const { sharedProducts } = useCatalog();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartResponse | null>(null);

  const refresh = useCallback(async () => {
    if (!authenticated) {
      setCart(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const client = getApiClient(onUnauthorized);
      const next = await fetchCart(client);
      setCart(enrichCartImages(next, sharedProducts));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, [authenticated, onUnauthorized, sharedProducts]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    setCart((current) => enrichCartImages(current, sharedProducts));
  }, [sharedProducts]);

  const addItem = useCallback(
    async (variantId: number, quantity = 1) => {
      try {
        const client = getApiClient(onUnauthorized);
        await addCartItem(client, { variantId, quantity });
        await refresh();
        return { ok: true as const };
      } catch (err) {
        return {
          ok: false as const,
          message: err instanceof Error ? err.message : 'Failed to add to cart',
        };
      }
    },
    [onUnauthorized, refresh],
  );

  const updateQuantity = useCallback(
    async (itemId: number, quantity: number) => {
      const client = getApiClient(onUnauthorized);
      await client.apiClientPatch(cartItemPath(itemId), { quantity });
      await refresh();
    },
    [onUnauthorized, refresh],
  );

  const removeItem = useCallback(
    async (itemId: number) => {
      const client = getApiClient(onUnauthorized);
      await client.apiClientDelete(cartItemPath(itemId));
      await refresh();
    },
    [onUnauthorized, refresh],
  );

  const clearLocal = useCallback(() => setCart(null), []);

  const value = useMemo(
    () => ({
      loading,
      error,
      cart,
      itemCount: cart?.item_count ?? 0,
      refresh,
      addItem,
      updateQuantity,
      removeItem,
      clearLocal,
    }),
    [loading, error, cart, refresh, addItem, updateQuantity, removeItem, clearLocal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export type { CartItem, CartResponse };
