import { Heart } from 'lucide-react-native';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useCart } from '@/api/CartContext';
import { useCatalog } from '@/api/CatalogContext';
import { useFavorites } from '@/api/FavoritesContext';
import { AppHeader } from '@/components/AppHeader';
import { ProductCard } from '@/components/ProductCard';
import { Screen } from '@/components/Screen';
import { colors, layout, spacing, type } from '@/theme';

export default function WishlistTab() {
  const { favorites, toggleFavorite } = useFavorites();
  const { products } = useCatalog();
  const { itemCount } = useCart();
  const items = products.filter((product) => favorites.has(product.id));

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader cartCount={itemCount} onCart={() => router.push('/(shop)/cart')} />
      <Screen>
        <View style={styles.heading}>
          <View>
            <Text style={styles.title}>My Wishlist</Text>
            <Text style={styles.subtitle}>{items.length} saved items</Text>
          </View>
          <Text style={styles.select}>Select</Text>
        </View>
        <Text style={styles.note}>
          Saved on this device only — wishlist sync is not available on the backend.
        </Text>
        <View style={styles.list}>
          {items.length ? (
            items.map((product) => (
              <ProductCard
                key={product.id}
                variant="list"
                product={product}
                isFavorite
                onFavorite={() => toggleFavorite(product.id)}
                onAdd={() =>
                  product.numericId && router.push(`/(shop)/(tabs)/product/${product.numericId}`)
                }
                onProduct={() =>
                  product.numericId && router.push(`/(shop)/(tabs)/product/${product.numericId}`)
                }
              />
            ))
          ) : (
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Heart size={30} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
              <Text style={styles.emptyText}>Tap the heart on a product to save it here.</Text>
            </View>
          )}
        </View>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.ink,
    fontFamily: type.bold,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 },
  select: { color: colors.primary, fontWeight: '800', fontSize: 13 },
  note: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.sm,
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  list: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  empty: { alignItems: 'center', paddingVertical: 70 },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: spacing.lg },
  emptyText: {
    color: colors.body,
    fontSize: 13,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
