import { ChevronDown, Search } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import { useCatalog } from '@/api/CatalogContext';
import { useFavorites } from '@/api/FavoritesContext';
import { CategoryCard } from '@/components/CategoryCard';
import {
  DiscoveryScreen,
  DiscoveryTitle,
  ProductGrid,
} from '@/discovery/components/DiscoveryPrimitives';
import { colors, radius, spacing } from '@/theme';

export default function ListingRoute() {
  const { name, categoryId } = useLocalSearchParams<{ name?: string; categoryId?: string }>();
  const { products, categories } = useCatalog();
  const { favorites, toggleFavorite } = useFavorites();

  const title = name || 'Products';
  const openProduct = (id?: number) => {
    if (!id) return;
    router.push(`/(shop)/(tabs)/product/${id}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <DiscoveryScreen>
        <View style={styles.titleRow}>
          <DiscoveryTitle
            title={title}
            subtitle="Discover products from the live catalog."
          />
          <Pressable onPress={() => router.push('/(shop)/search' as never)} style={styles.search}>
            <Search size={20} color={colors.primary} />
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shortcuts}
        >
          {categories.slice(0, 5).map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() =>
                router.push({
                  pathname: '/(shop)/listing',
                  params: { categoryId: category.id, name: category.name },
                })
              }
            />
          ))}
        </ScrollView>
        <View style={styles.meta}>
          <Text style={styles.count}>{products.length} products</Text>
          <Pressable style={styles.sort} onPress={() => router.push('/(shop)/filter' as never)}>
            <Text style={styles.sortText}>Popular</Text>
            <ChevronDown size={16} color={colors.ink} />
          </Pressable>
        </View>
        {!!categoryId && (
          <Text style={styles.note}>
            Category filtering is not supported by the backend. Showing the full product list.
          </Text>
        )}
        <ProductGrid
          products={products}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onAdd={(product) => openProduct(product.numericId)}
          onProduct={(product) => openProduct(product.numericId)}
        />
        {!products.length && <Text style={styles.note}>No products available.</Text>}
      </DiscoveryScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  search: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcuts: { gap: spacing.sm, paddingBottom: spacing.lg },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  count: { color: colors.body, fontSize: 12 },
  sort: {
    height: 36,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  sortText: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  note: { color: colors.muted, fontSize: 11, marginBottom: spacing.md, lineHeight: 16 },
});
