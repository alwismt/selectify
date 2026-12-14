import {
  fetchCategories,
  fetchProductById,
  fetchProductVariants,
  fetchProducts,
  fetchSiteConfig,
  flattenCategoriesForBrowse,
  type ApiVariant,
  type Product as SharedProduct,
  type SiteCurrency,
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
import { mapCategories, sharedProductToUi, type UiCategory } from './mappers';
import type { Product } from '../types';

const categoryImages = [
  require('../assets/electronics.png'),
  require('../assets/fashion.png'),
  require('../assets/home.png'),
  require('../assets/beauty.png'),
  require('../assets/gaming.png'),
  require('../assets/headphones.png'),
  require('../assets/smart-home.png'),
  require('../assets/accessories.png'),
  require('../assets/office.png'),
];

type CatalogContextValue = {
  loading: boolean;
  error: string | null;
  currency: SiteCurrency | null;
  products: Product[];
  sharedProducts: SharedProduct[];
  categories: UiCategory[];
  refresh: () => Promise<void>;
  getProduct: (id: number) => Promise<Product | null>;
  getVariants: (productId: number) => Promise<ApiVariant[]>;
  searchLocal: (query: string) => Product[];
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const { onUnauthorized } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currency, setCurrency] = useState<SiteCurrency | null>(null);
  const [sharedProducts, setSharedProducts] = useState<SharedProduct[]>([]);
  const [categories, setCategories] = useState<UiCategory[]>([]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const client = getApiClient(onUnauthorized);
      const [config, products, categoryTree] = await Promise.all([
        fetchSiteConfig(client),
        fetchProducts(client),
        fetchCategories(client),
      ]);
      const nextCurrency = config?.currency ?? null;
      setCurrency(nextCurrency);
      setSharedProducts(products);
      const flat = flattenCategoriesForBrowse(categoryTree ?? [], { max: 20 });
      setCategories(
        mapCategories(flat, (index) => categoryImages[index % categoryImages.length]),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load catalog');
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const products = useMemo(
    () => sharedProducts.map((product) => sharedProductToUi(product, currency)),
    [sharedProducts, currency],
  );

  const getProduct = useCallback(
    async (id: number) => {
      const client = getApiClient(onUnauthorized);
      const product = await fetchProductById(client, id, currency);
      return product ? sharedProductToUi(product, currency) : null;
    },
    [currency, onUnauthorized],
  );

  const getVariants = useCallback(
    async (productId: number) => {
      const client = getApiClient(onUnauthorized);
      return fetchProductVariants(client, productId);
    },
    [onUnauthorized],
  );

  const searchLocal = useCallback(
    (query: string) => {
      const q = query.trim().toLowerCase();
      if (!q) return products;
      return products.filter(
        (product) =>
          product.name.toLowerCase().includes(q) ||
          product.description?.toLowerCase().includes(q),
      );
    },
    [products],
  );

  const value = useMemo(
    () => ({
      loading,
      error,
      currency,
      products,
      sharedProducts,
      categories,
      refresh,
      getProduct,
      getVariants,
      searchLocal,
    }),
    [
      loading,
      error,
      currency,
      products,
      sharedProducts,
      categories,
      refresh,
      getProduct,
      getVariants,
      searchLocal,
    ],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider');
  return ctx;
}
