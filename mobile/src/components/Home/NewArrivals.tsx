import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useNewArrivals } from '@/hooks/useProducts';
import { theme } from '@/theme';
import { ProductCard } from './ProductCard';
import { SectionHeader } from './SectionHeader';

const SCREEN_WIDTH = Dimensions.get('window').width;
/** ~2.2 cards visible on a typical phone */
const CARD_WIDTH = Math.min(180, (SCREEN_WIDTH - theme.spacing.md * 2) / 2.2);

export function NewArrivals() {
  const router = useRouter();
  const { data, isLoading, isError, refetch, isRefetching } = useNewArrivals();

  const products = useMemo(() => data ?? [], [data]);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="New Arrivals"
        onViewAll={() => router.push('/search')}
      />
      {isLoading ? (
        <View style={styles.skeletonRow}>
          {[0, 1].map((i) => (
            <View key={i} style={[styles.skeleton, { width: CARD_WIDTH }]} />
          ))}
        </View>
      ) : isError ? (
        <Pressable onPress={() => void refetch()} style={styles.state}>
          <Text style={styles.stateText}>
            Couldn’t load products. Tap to retry.
          </Text>
        </Pressable>
      ) : products.length === 0 ? (
        <Text style={styles.state}>No new arrivals yet.</Text>
      ) : (
        <FlatList
          horizontal
          data={products}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ProductCard product={item} width={CARD_WIDTH} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          ListFooterComponent={
            isRefetching ? (
              <ActivityIndicator color={theme.colors.primary} />
            ) : null
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.lg,
  },
  list: {
    paddingHorizontal: theme.spacing.md,
  },
  state: {
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.muted,
    fontSize: 14,
  },
  stateText: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  skeletonRow: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  skeleton: {
    height: 220,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.gray2,
  },
});
