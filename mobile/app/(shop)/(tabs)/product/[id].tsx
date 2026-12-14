import { availableVariantQuantity, type ApiVariant } from '@selectify/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useCart } from '@/api/CartContext';
import { useCatalog } from '@/api/CatalogContext';
import { useFavorites } from '@/api/FavoritesContext';
import { formatMinor } from '@/api/mappers';
import { AppHeader } from '@/components/AppHeader';
import { DiscoveryScreen } from '@/discovery/components/DiscoveryPrimitives';
import type { Product } from '@/types';
import { colors, radius, spacing } from '@/theme';

function paramToString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

export default function ProductDetailsRoute() {
  const { id: idParam } = useLocalSearchParams<{ id: string | string[] }>();
  const id = paramToString(idParam);
  const productId = Number(id);
  const validProductId = Number.isInteger(productId) && productId > 0;
  const { getProduct, getVariants, currency } = useCatalog();
  const { addItem, itemCount } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const { width } = useWindowDimensions();

  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<ApiVariant[]>([]);
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError('');
      setProduct(null);
      setVariants([]);
      setSelectedVariantId(null);

      if (!validProductId) {
        if (__DEV__) console.warn('[product] invalid product id param:', id);
        setError('Invalid product.');
        setLoading(false);
        return;
      }

      try {
        const [nextProduct, nextVariants] = await Promise.all([
          getProduct(productId),
          getVariants(productId),
        ]);
        if (cancelled) return;
        if (!nextProduct) {
          if (__DEV__) console.warn('[product] not found for id:', productId);
          setError('Product not found.');
          setProduct(null);
          setVariants([]);
          setSelectedVariantId(null);
          return;
        }
        setProduct(nextProduct);
        setVariants(nextVariants);
        setSelectedVariantId(nextVariants[0]?.id ?? null);
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Failed to load product';
          if (__DEV__) console.warn('[product] load failed for id:', productId, message);
          setError(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [getProduct, getVariants, id, productId, validProductId]);

  const selected = useMemo(
    () => variants.find((variant) => variant.id === selectedVariantId) ?? null,
    [variants, selectedVariantId],
  );

  const galleryWidth = Math.min(width, 430) - 36;
  const imageSource = product?.image;

  const onAdd = async () => {
    if (!selected) {
      setFeedback('Select a variant first.');
      return;
    }
    setAdding(true);
    setFeedback('');
    try {
      const result = await addItem(selected.id, quantity);
      if (!result.ok) {
        setFeedback(result.message);
        return;
      }
      setFeedback('Added to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader cartCount={itemCount} onCart={() => router.push('/(shop)/cart')} />
      <DiscoveryScreen>
        {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 40 }} />}
        {!loading && !!error && <Text style={styles.error}>{error}</Text>}
        {!loading && !error && !product && (
          <Text style={styles.error}>Product not found.</Text>
        )}
        {!loading && product && (
          <>
            <View style={styles.gallery}>
              <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
                <View style={[styles.slide, { width: galleryWidth }]}>
                  <Image source={imageSource} resizeMode="contain" style={styles.image} />
                </View>
              </ScrollView>
              <Pressable
                onPress={() => toggleFavorite(product.id)}
                style={styles.favorite}
              >
                <Heart
                  size={21}
                  color={colors.primary}
                  fill={favorites.has(product.id) ? colors.primary : 'transparent'}
                />
              </Pressable>
            </View>
            <Text style={styles.name}>{product.name}</Text>
            {!!product.description && <Text style={styles.description}>{product.description}</Text>}
            <Text style={styles.price}>
              {formatMinor(
                selected?.price_amount ?? product.price,
                currency,
                product.currencyCode,
                product.minorUnit,
              )}
            </Text>

            <Text style={styles.label}>Variant</Text>
            {!variants.length && (
              <Text style={styles.description}>No variants available for this product.</Text>
            )}
            <View style={styles.variants}>
              {variants.map((variant) => {
                const label =
                  Object.values(
                    Object.fromEntries(
                      (variant.product_variant_option_values ?? []).map((option) => [
                        option.name,
                        option.value,
                      ]),
                    ),
                  ).join(' / ') || variant.sku;
                const available = availableVariantQuantity(variant);
                return (
                  <Pressable
                    key={variant.id}
                    onPress={() => setSelectedVariantId(variant.id)}
                    style={[
                      styles.variant,
                      selectedVariantId === variant.id && styles.variantActive,
                      available < 1 && styles.variantDisabled,
                    ]}
                    disabled={available < 1}
                  >
                    <Text style={styles.variantText}>
                      {label} ({available} left)
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.buyRow}>
              <View style={styles.quantity}>
                <Pressable onPress={() => setQuantity((q) => Math.max(1, q - 1))}>
                  <Minus size={18} color={colors.ink} />
                </Pressable>
                <Text style={styles.quantityText}>{quantity}</Text>
                <Pressable onPress={() => setQuantity((q) => q + 1)}>
                  <Plus size={18} color={colors.ink} />
                </Pressable>
              </View>
              <Pressable onPress={onAdd} style={styles.add} disabled={adding || !selected}>
                <ShoppingCart size={20} color={colors.white} />
                <Text style={styles.addText}>{adding ? 'Adding…' : 'Add to Cart'}</Text>
              </Pressable>
            </View>
            {!!feedback && <Text style={styles.feedback}>{feedback}</Text>}
            <Text style={styles.unavailable}>
              Reviews are unavailable — not supported by the current backend.
            </Text>
          </>
        )}
      </DiscoveryScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  gallery: {
    height: 285,
    borderRadius: radius.xl,
    backgroundColor: colors.lavender,
    overflow: 'hidden',
  },
  slide: { height: 255, alignItems: 'center', justifyContent: 'center' },
  image: { width: '90%', height: '90%' },
  favorite: {
    position: 'absolute',
    right: 14,
    top: 14,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: colors.ink, fontSize: 25, lineHeight: 30, fontWeight: '800', marginTop: spacing.lg },
  description: { color: colors.body, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
  price: { color: colors.ink, fontSize: 25, fontWeight: '800', marginTop: spacing.md },
  label: { color: colors.body, fontSize: 12, marginTop: spacing.lg, fontWeight: '700' },
  variants: { gap: spacing.sm, marginTop: spacing.sm },
  variant: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  variantActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  variantDisabled: { opacity: 0.4 },
  variantText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  buyRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
  quantity: {
    width: 115,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.lavender,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  quantityText: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  add: {
    flex: 1,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  feedback: { marginTop: spacing.md, color: colors.primary, fontWeight: '700' },
  error: { color: colors.red, marginTop: spacing.xl },
  unavailable: { marginTop: spacing.xl, color: colors.muted, fontSize: 11 },
});
