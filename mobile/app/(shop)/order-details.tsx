import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useCatalog } from '@/api/CatalogContext';
import { formatMinor } from '@/api/mappers';
import { mapOrderStatus, type ApiOrder } from '@/api/orders';
import { AccountHeader } from '@/account/components/AccountHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, spacing } from '@/theme';

export default function OrderDetailsRoute() {
  const { order: raw } = useLocalSearchParams<{ order?: string }>();
  const { currency } = useCatalog();
  let order: ApiOrder | null = null;
  try {
    order = raw ? (JSON.parse(raw) as ApiOrder) : null;
  } catch {
    order = null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <Screen>
        {!order && <Text style={styles.empty}>Order details unavailable.</Text>}
        {order && (
          <>
            <Text style={styles.title}>Order #{order.id}</Text>
            <Text style={styles.status}>{mapOrderStatus(order.status)} · {order.status}</Text>
            <Text style={styles.total}>
              {formatMinor(order.total, currency ?? { code: order.currency, minorUnit: 2 })}
            </Text>
            <Text style={styles.section}>Items</Text>
            {(order.items ?? []).map((item) => (
              <Text key={item.id} style={styles.item}>
                {item.sku} × {item.quantity} — {formatMinor(item.unit_price * item.quantity, currency ?? { code: order.currency, minorUnit: 2 })}
              </Text>
            ))}
            <Text style={styles.note}>
              There is no GET /orders/:id endpoint — details are taken from the orders list payload. Tracking is unavailable.
            </Text>
          </>
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
  },
  status: { marginHorizontal: layout.contentPadding, marginTop: 6, color: colors.primary, fontWeight: '700' },
  total: { marginHorizontal: layout.contentPadding, marginTop: spacing.md, fontSize: 20, fontWeight: '900', color: colors.ink },
  section: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, fontWeight: '800', color: colors.ink },
  item: { marginHorizontal: layout.contentPadding, marginTop: spacing.sm, color: colors.body },
  note: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, color: colors.muted, fontSize: 11, lineHeight: 16 },
  empty: { margin: layout.contentPadding, color: colors.body },
});
