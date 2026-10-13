import { useQuery } from '@tanstack/react-query';
import {
  fetchCategories,
  flattenCategoriesForBrowse,
} from '@selectify/shared';

import { apiClient } from '@/services/api/client';
import { queryKeys } from './queryKeys';

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: async () => {
      const tree = await fetchCategories(apiClient);
      if (!tree) return [];
      return flattenCategoriesForBrowse(tree);
    },
  });
}
