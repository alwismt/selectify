import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '@/api/CartContext';
import { useCatalog } from '@/api/CatalogContext';
import { cartItemLabel, formatMinor } from '@/api/mappers';
import { AccountHeader } from '@/account/components/AccountHeader';
import { CheckoutScreen, PrimaryButton } from '@/checkout/components/CheckoutPrimitives';
import { colors, radius, spacing } from '@/theme';

export default function CartRoute() {
  const { cart, loading, error, refresh, updateQuantity, removeItem } = useCart();
  const { currency } = useCatalog();
  const [busyId, setBusyId] = useState<number | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <CheckoutScreen title="Cart">
        {loading && <ActivityIndicator color={colors.primary} />}
        {!!error && (
          <Pressable onPress={() => void refresh()}>
            <Text style={styles.error}>{error}</Text>
          </Pressable>
        )}
        {!loading && !(cart?.items.length) && (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <PrimaryButton label="Continue shopping" onPress={() => router.replace('/(shop)/(tabs)')} />
          </View>
        )}
        {cart?.items.map((item) => (
          <View key={item.id} style={styles.row}>
            <View style={styles.imageWrap}>
              {item.imageUrl ? (
                <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="contain" />
              ) : (
                <View style={styles.imagePlaceholder} />
              )}
            </View>
            <View style={styles.copy}>
              <Text style={styles.name}>{item.variant.product.name}</Text>
              <Text style={styles.variant}>{cartItemLabel(item)}</Text>
              <Text style={styles.price}>
                {formatMinor(item.variant.price_amount ?? 0, currency)}
              </Text>
              <View style={styles.qtyRow}>
                <Pressable
                  disabled={busyId === item.id}
                  onPress={async () => {
                    setBusyId(item.id);
                    try {
                      if (item.quantity <= 1) await removeItem(item.id);
                      else await updateQuantity(item.id, item.quantity - 1);
                    } finally {
                      setBusyId(null);
                    }
                  }}
                >
                  <Text style={styles.qtyBtn}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{item.quantity}</Text>
                <Pressable
                  disabled={busyId === item.id}
                  onPress={async () => {
                    setBusyId(item.id);
                    try {
                      await updateQuantity(item.id, item.quantity + 1);
                    } finally {
                      setBusyId(null);
                    }
                  }}
                >
                  <Text style={styles.qtyBtn}>+</Text>
                </Pressable>
                <Pressable
                  onPress={async () => {
                    setBusyId(item.id);
                    try {
                      await removeItem(item.id);
                    } finally {
                      setBusyId(null);
                    }
                  }}
                >
                  <Text style={styles.remove}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
        {!!cart?.items.length && (
          <View style={styles.footer}>
            <Text style={styles.subtotal}>
              Subtotal {formatMinor(cart.subtotal, currency)}
            </Text>
            <PrimaryButton label="Checkout" onPress={() => router.push('/(shop)/checkout/address')} />
          </View>
        )}
      </CheckoutScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  imageWrap: {
    width: 84,
    height: 84,
    borderRadius: radius.md,
    backgroundColor: colors.lavender,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  imagePlaceholder: { flex: 1, backgroundColor: colors.lavenderStrong },
  copy: { flex: 1 },
  name: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  variant: { color: colors.body, fontSize: 11, marginTop: 3 },
  price: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 6 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm },
  qtyBtn: { fontSize: 18, fontWeight: '800', color: colors.ink },
  qty: { fontWeight: '800', color: colors.ink },
  remove: { color: colors.primary, fontWeight: '700', marginLeft: 'auto' },
  footer: { marginTop: 'auto', gap: spacing.md, paddingTop: spacing.lg },
  subtotal: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  empty: { flex: 1, justifyContent: 'center', gap: spacing.lg },
  emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: '900', textAlign: 'center' },
  error: { color: colors.red },
});
