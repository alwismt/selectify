import { Heart } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { ProductCard } from '../components/ProductCard';
import { Screen } from '../components/Screen';
import { products } from '../data/catalog';
import { colors, layout, spacing, type } from '../theme';
import type { Product } from '../types';

export function WishlistScreen({ favorites, toggleFavorite, onAdd, onProduct }: { favorites: Set<string>; toggleFavorite: (id: string) => void; onAdd: (product: Product) => void; onProduct: (product: Product) => void }) {
  const items = products.filter(p => favorites.has(p.id));
  return <Screen><View style={styles.heading}><View><Text style={styles.title}>My Wishlist</Text><Text style={styles.subtitle}>{items.length} saved items</Text></View><Text style={styles.select}>Select</Text></View>
    <View style={styles.list}>{items.length ? items.map(p => <ProductCard key={p.id} variant="list" product={p} isFavorite onFavorite={() => toggleFavorite(p.id)} onAdd={onAdd} onProduct={onProduct} />) :
      <View style={styles.empty}><View style={styles.emptyIcon}><Heart size={30} color={colors.primary} /></View><Text style={styles.emptyTitle}>Your wishlist is empty</Text><Text style={styles.emptyText}>Tap the heart on a product to save it here.</Text></View>}
    </View>
  </Screen>;
}
const styles = StyleSheet.create({
  heading: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 }, select: { color: colors.primary, fontWeight: '800', fontSize: 13 },
  list: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, gap: spacing.md }, empty: { alignItems: 'center', paddingVertical: 70 },
  emptyIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: spacing.lg }, emptyText: { color: colors.body, fontSize: 13, marginTop: spacing.sm, textAlign: 'center' },
});
