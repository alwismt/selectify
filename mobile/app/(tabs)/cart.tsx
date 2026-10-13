import { formatMoney } from '@selectify/shared';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/hooks/useCart';
import { useSiteConfig } from '@/hooks/useProducts';
import { theme } from '@/theme';

export default function CartScreen() {
  const router = useRouter();
  const { data: cart, isLoading, isError, refetch } = useCart();
  const { data: siteConfig } = useSiteConfig();
  const currency = siteConfig?.currency ?? { code: 'USD', minorUnit: 2 };
  const items = cart?.items ?? [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Cart</Text>
      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
      ) : isError ? (
        <Pressable onPress={() => void refetch()} style={styles.state}>
          <Text style={styles.stateText}>Couldn’t load cart. Tap to retry.</Text>
        </Pressable>
      ) : items.length === 0 ? (
        <View style={styles.state}>
          <Text style={styles.stateText}>Your cart is empty.</Text>
          <Pressable
            style={styles.cta}
            onPress={() => router.push('/(tabs)')}
          >
            <Text style={styles.ctaText}>Continue shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View style={styles.rowCopy}>
                  <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.variant.product.name}
                  </Text>
                  <Text style={styles.meta}>Qty {item.quantity}</Text>
                </View>
                <Text style={styles.price}>
                  {formatMoney(
                    item.variant.price_amount * item.quantity,
                    currency
                  )}
                </Text>
              </View>
            )}
          />
          <View style={styles.footer}>
            <Text style={styles.subtotalLabel}>Subtotal</Text>
            <Text style={styles.subtotal}>
              {formatMoney(cart?.subtotal ?? 0, currency)}
            </Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  heading: {
    ...theme.typography.title,
    color: theme.colors.navy,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  list: { paddingHorizontal: theme.spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  rowCopy: { flex: 1, paddingRight: theme.spacing.sm },
  itemTitle: { fontSize: 15, color: theme.colors.navy, fontWeight: '500' },
  meta: { marginTop: 4, color: theme.colors.muted, fontSize: 13 },
  price: { fontWeight: '700', color: theme.colors.navy },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
  },
  subtotalLabel: { fontSize: 16, color: theme.colors.navy },
  subtotal: { fontSize: 16, fontWeight: '700', color: theme.colors.navy },
  loader: { marginTop: theme.spacing.xl },
  state: { padding: theme.spacing.md, alignItems: 'flex-start' },
  stateText: { color: theme.colors.muted, fontSize: 14 },
  cta: {
    marginTop: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: theme.radius.sm,
  },
  ctaText: { color: theme.colors.white, fontWeight: '600' },
});
