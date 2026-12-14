import { ChevronRight } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../../theme';
import { AccountScreen } from '../components/AccountScreen';
import { StatusBadge } from '../components/AccountPrimitives';
import { orders } from '../data';
import type { OrderStatus } from '../types';

type Filter = 'All' | OrderStatus;
const filters: Filter[] = ['All', 'Processing', 'Shipped', 'Delivered'];

export function OrdersScreen({ onOrderPress }: { onOrderPress: () => void }) {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? orders : orders.filter(order => order.status === filter);
  return (
    <AccountScreen title="My Orders">
      <View style={styles.filters}>
        {filters.map(item => (
          <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}>
            <Text numberOfLines={1} style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.list}>
        {visible.map(order => (
          <Pressable key={order.id} onPress={onOrderPress} style={styles.card}>
            <View style={styles.top}>
              <View style={styles.orderCopy}><Text numberOfLines={1} style={styles.orderId}>{order.id}</Text><Text numberOfLines={1} style={styles.date}>{order.date}</Text></View>
              <StatusBadge status={order.status} />
            </View>
            <View style={styles.images}>
              {order.images.map((image, index) => <View key={index} style={styles.imageWrap}><Image source={image} style={styles.image} resizeMode="contain" /></View>)}
              {!!order.extra && <View style={styles.imageWrap}><Text style={styles.extra}>+{order.extra}</Text></View>}
            </View>
            <View style={styles.bottom}><Text numberOfLines={1} style={styles.total}>{order.total}</Text><ChevronRight size={19} color={colors.ink} /></View>
          </Pressable>
        ))}
      </View>
    </AccountScreen>
  );
}

const styles = StyleSheet.create({
  filters: { height: 43, flexDirection: 'row', padding: 3, borderRadius: radius.pill, backgroundColor: colors.lavender, marginBottom: spacing.lg },
  filter: { flex: 1, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  filterActive: { backgroundColor: colors.primary, ...shadow.card },
  filterText: { color: colors.ink, fontSize: 10, fontWeight: '700' },
  filterTextActive: { color: colors.white },
  list: { gap: spacing.md },
  card: { padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, ...shadow.card },
  top: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  orderCopy: { flex: 1, minWidth: 0, marginRight: spacing.sm },
  orderId: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  date: { color: colors.body, fontSize: 11, marginTop: 2 },
  images: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  imageWrap: { width: 62, height: 58, borderRadius: radius.md, backgroundColor: colors.lavender, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  image: { width: '92%', height: '92%' },
  extra: { color: colors.ink, fontWeight: '800', fontSize: 13 },
  bottom: { marginTop: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  total: { color: colors.ink, fontSize: 16, fontWeight: '800' },
});
