import { useQuery } from '@tanstack/react-query';
import { fetchProducts, fetchSiteConfig, selectNewArrivals } from '@selectify/shared';

import { apiClient } from '@/services/api/client';
import { queryKeys } from './queryKeys';

export function useSiteConfig() {
  return useQuery({
    queryKey: queryKeys.siteConfig,
    queryFn: () => fetchSiteConfig(apiClient),
  });
}

export function useProducts() {
  const configQuery = useSiteConfig();

  return useQuery({
    queryKey: queryKeys.products,
    queryFn: () => fetchProducts(apiClient, configQuery.data?.currency ?? null),
    enabled: configQuery.isSuccess || configQuery.isError,
  });
}

export function useNewArrivals(limit = 12) {
  const productsQuery = useProducts();
  return {
    ...productsQuery,
    data: productsQuery.data
      ? selectNewArrivals(productsQuery.data, limit)
      : undefined,
  };
}
