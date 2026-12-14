import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import { useCatalog } from '@/api/CatalogContext';
import { useFavorites } from '@/api/FavoritesContext';
import {
  DiscoveryScreen,
  DiscoverySearch,
  DiscoveryTitle,
  ProductGrid,
} from '@/discovery/components/DiscoveryPrimitives';
import { colors, spacing } from '@/theme';

export default function SearchResultsRoute() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q ?? '');
  const { searchLocal } = useCatalog();
  const { favorites, toggleFavorite } = useFavorites();
  const results = useMemo(() => searchLocal(query), [query, searchLocal]);

  const openProduct = (id?: number) => {
    if (!id) return;
    router.push(`/(shop)/(tabs)/product/${id}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <DiscoveryScreen>
        <DiscoveryTitle
          title="Search results"
          subtitle="Matching products from the loaded catalog."
        />
        <DiscoverySearch
          value={query}
          onChange={setQuery}
          onFilter={() => router.push('/(shop)/filter' as never)}
        />
        <Text style={styles.note}>
          Search runs on the loaded product list (no server search API).
        </Text>
        <Text style={styles.count}>{results.length} matches</Text>
        <View style={styles.grid}>
          <ProductGrid
            products={results}
            favorites={favorites}
            onFavorite={toggleFavorite}
            onAdd={(product) => openProduct(product.numericId)}
            onProduct={(product) => openProduct(product.numericId)}
          />
        </View>
      </DiscoveryScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  note: { color: colors.muted, fontSize: 11, marginTop: spacing.md },
  count: { color: colors.body, marginTop: spacing.sm, marginBottom: spacing.md },
  grid: { marginTop: spacing.sm },
});
