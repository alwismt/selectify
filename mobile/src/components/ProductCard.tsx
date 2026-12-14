import { Heart, ShoppingCart, Star } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../types';
import { formatPrice } from '../data/catalog';
import { colors, radius, shadow, spacing, type } from '../theme';

interface Props { product: Product; variant?: 'grid' | 'list' | 'deal'; isFavorite: boolean; onFavorite: () => void; onAdd: (product: Product) => void; onProduct?: (product: Product) => void }
export function ProductCard({ product, variant = 'grid', isFavorite, onFavorite, onAdd, onProduct }: Props) {
  const list = variant === 'list';
  return <View style={[styles.card, list ? styles.listCard : styles.gridCard, variant === 'deal' && styles.dealCard]}>
    <Pressable onPress={() => onProduct?.(product)} style={[styles.imageWrap, list && styles.listImageWrap, variant === 'deal' && styles.dealImageWrap]}>
      <Image source={product.image} resizeMode="contain" style={styles.image} />
      {product.discount && <Text style={styles.discount}>{product.discount}</Text>}
      <Pressable onPress={onFavorite} style={styles.favorite} hitSlop={8}><Heart size={19} color={isFavorite ? colors.primary : colors.ink} fill={isFavorite ? colors.primary : 'transparent'} /></Pressable>
    </Pressable>
    <View style={[styles.details, list && styles.listDetails]}>
      <Pressable onPress={() => onProduct?.(product)}><Text numberOfLines={2} style={[styles.name, list && styles.listName]}>{product.name}</Text></Pressable>
      <View style={styles.ratingRow}>
        <Star size={14} color={colors.yellow} fill={colors.yellow} />
        <Text style={styles.rating}>
          {product.rating > 0 ? `${product.rating} (${product.reviews})` : '—'}
        </Text>
      </View>
      <View style={styles.priceRow}><View style={styles.priceGroup}><Text style={styles.price}>{formatPrice(product.price, product.currencyCode, product.minorUnit)}</Text>
        {product.originalPrice && <Text style={styles.originalPrice}>{formatPrice(product.originalPrice, product.currencyCode, product.minorUnit)}</Text>}</View>
        <Pressable onPress={() => onAdd(product)} style={styles.cartButton}><ShoppingCart size={18} color={colors.white} /></Pressable>
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, overflow: 'hidden', ...shadow.card },
  gridCard: { width: 179 }, dealCard: { width: 156 },
  listCard: { width: '100%', minHeight: 126, flexDirection: 'row', padding: spacing.sm },
  imageWrap: { height: 124, padding: spacing.sm, backgroundColor: colors.lavender, alignItems: 'center', justifyContent: 'center' },
  dealImageWrap: { height: 95 }, listImageWrap: { width: 116, height: 108, borderRadius: radius.md },
  image: { width: '100%', height: '100%' },
  favorite: { position: 'absolute', top: 8, right: 8, width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,.92)' },
  discount: { position: 'absolute', left: 7, top: 8, color: colors.red, backgroundColor: '#FFE3E5', borderRadius: radius.pill, paddingHorizontal: 7, paddingVertical: 3, fontSize: 10, fontWeight: '800' },
  details: { padding: spacing.md, paddingTop: 9 }, listDetails: { flex: 1, justifyContent: 'center', padding: spacing.md },
  name: { color: colors.ink, fontFamily: type.bold, fontSize: 14, fontWeight: '700', lineHeight: 18 }, listName: { fontSize: 15, lineHeight: 20 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 5 }, rating: { color: colors.body, fontSize: 11 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  priceGroup: { flexDirection: 'row', alignItems: 'baseline', gap: 6, flexShrink: 1 },
  price: { color: colors.ink, fontFamily: type.bold, fontSize: 16, fontWeight: '800' },
  originalPrice: { color: colors.muted, fontSize: 10, textDecorationLine: 'line-through' },
  cartButton: { width: 38, height: 34, borderRadius: radius.md, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
