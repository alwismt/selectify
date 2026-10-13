import { Ionicons } from '@expo/vector-icons';
import { formatMoney, type Product } from '@selectify/shared';
import { useRouter } from 'expo-router';
import { memo } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAddProductToCart } from '@/hooks/useCart';
import { useSiteConfig } from '@/hooks/useProducts';
import { theme } from '@/theme';

type Props = {
  product: Product;
  width: number;
};

function ProductCardComponent({ product, width }: Props) {
  const router = useRouter();
  const { data: siteConfig } = useSiteConfig();
  const addToCart = useAddProductToCart();

  const currency =
    siteConfig?.currency ??
    (product.currency != null && product.minorUnit != null
      ? { code: product.currency, minorUnit: product.minorUnit }
      : { code: 'USD', minorUnit: 2 });

  const imageUrl = product.imgs?.previews?.[0] ?? product.imgs?.thumbnails?.[0];
  const canPurchase = product.inStock !== false;

  const openDetails = () => {
    router.push({
      pathname: '/product/[id]',
      params: { id: String(product.id), slug: product.slug },
    });
  };

  const onAdd = async () => {
    if (!canPurchase || addToCart.isPending) return;
    const result = await addToCart.mutateAsync(product);
    if (result.status === 'needs_options' || result.status === 'unauthenticated') {
      openDetails();
    }
  };

  return (
    <Pressable
      style={[styles.card, { width }]}
      onPress={openDetails}
      accessibilityRole="button"
      accessibilityLabel={product.title}
    >
      <View style={styles.imageWrap}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="image-outline" size={28} color={theme.colors.gray5} />
          </View>
        )}
        <Pressable
          style={[styles.addBtn, !canPurchase && styles.addBtnDisabled]}
          onPress={() => {
            void onAdd();
          }}
          disabled={!canPurchase || addToCart.isPending}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.title} to cart`}
          hitSlop={6}
        >
          {addToCart.isPending ? (
            <ActivityIndicator size="small" color={theme.colors.white} />
          ) : (
            <Ionicons name="add" size={20} color={theme.colors.white} />
          )}
        </Pressable>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {product.title}
      </Text>
      <Text style={styles.price}>
        {formatMoney(product.discountedPrice ?? product.price, currency)}
      </Text>
    </Pressable>
  );
}

export const ProductCard = memo(ProductCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  imageWrap: {
    height: 140,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.gray1,
    marginBottom: theme.spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnDisabled: {
    backgroundColor: theme.colors.gray5,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.navy,
    fontWeight: '500',
    minHeight: 40,
    marginBottom: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.navy,
  },
});
