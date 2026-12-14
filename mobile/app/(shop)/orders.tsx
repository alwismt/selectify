import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { useCatalog } from '@/api/CatalogContext';
import { getApiClient } from '@/api/client';
import { formatMinor } from '@/api/mappers';
import { fetchOrders, mapOrderStatus, type ApiOrder } from '@/api/orders';
import { AccountHeader } from '@/account/components/AccountHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, radius, spacing } from '@/theme';

export default function OrdersRoute() {
  const { onUnauthorized } = useAuth();
  const { currency } = useCatalog();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const client = getApiClient(onUnauthorized);
        const data = await fetchOrders(client);
        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load orders');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [onUnauthorized]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <Screen>
        <Text style={styles.title}>My Orders</Text>
        {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />}
        {!!error && <Text style={styles.error}>{error}</Text>}
        {!loading && !orders.length && <Text style={styles.empty}>No orders yet.</Text>}
        {orders.map((order) => (
          <Pressable
            key={order.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/(shop)/order-details',
                params: { order: JSON.stringify(order) },
              })
            }
          >
            <View style={styles.row}>
              <Text style={styles.id}>#{order.id}</Text>
              <Text style={styles.status}>{mapOrderStatus(order.status)}</Text>
            </View>
            <Text style={styles.meta}>
              {formatMinor(order.total, currency ?? { code: order.currency, minorUnit: 2 })} · {order.status}
            </Text>
            <Text style={styles.items}>{order.items?.length ?? 0} item(s)</Text>
          </Pressable>
        ))}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    color: colors.ink,
    fontSize: 28,
    fontWeight: '800',
  },
  card: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  id: { color: colors.ink, fontWeight: '800' },
  status: { color: colors.primary, fontWeight: '800' },
  meta: { color: colors.body, marginTop: 6, fontSize: 12 },
  items: { color: colors.muted, marginTop: 4, fontSize: 11 },
  error: { color: colors.red, margin: layout.contentPadding },
  empty: { color: colors.body, margin: layout.contentPadding },
});
