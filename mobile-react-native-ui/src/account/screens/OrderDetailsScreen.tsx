import { Check, MapPin, Package } from 'lucide-react-native';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { AccountScreen } from '../components/AccountScreen';
import { StatusBadge } from '../components/AccountPrimitives';
import { orderItems } from '../data';

const progress = [
  { label: 'Ordered', date: 'Jan 19' },
  { label: 'Processed', date: 'Jan 19' },
  { label: 'Shipped', date: 'Jan 20' },
  { label: 'Delivered', date: 'Jan 21' },
];

export function OrderDetailsScreen() {
  return (
    <AccountScreen title="Order Details">
      <View style={styles.orderTop}>
        <View style={styles.orderIcon}><Package size={24} color={colors.primary} /></View>
        <View style={styles.orderCopy}><Text numberOfLines={1} style={styles.orderId}>#ORD-78421</Text><Text numberOfLines={1} style={styles.date}>Placed on Jan 19, 2025</Text></View>
        <StatusBadge status="Delivered" />
      </View>
      <View style={styles.progress}>
        <View style={styles.progressLine} />
        {progress.map(step => <View key={step.label} style={styles.step}><View style={styles.check}><Check size={13} color={colors.white} strokeWidth={3} /></View><Text style={styles.stepLabel}>{step.label}</Text><Text style={styles.stepDate}>{step.date}</Text></View>)}
      </View>
      <Text style={styles.sectionTitle}>Items (4)</Text>
      <View style={styles.items}>
        {orderItems.map((item, index) => (
          <View key={item.name} style={[styles.item, index < orderItems.length - 1 && styles.itemBorder]}>
            <View style={styles.imageWrap}><Image source={item.image} resizeMode="contain" style={styles.image} /></View>
            <View style={styles.itemCopy}><Text style={styles.itemName}>{item.name}</Text><Text style={styles.itemPrice}>{item.price}</Text></View>
            <Text style={styles.quantity}>×{item.quantity}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.summary}>
        <SummaryRow label="Subtotal" value="€383.97" />
        <SummaryRow label="Delivery" value="Free" />
        <SummaryRow label="Discount" value="−€64.01" />
        <View style={styles.summaryDivider} />
        <SummaryRow label="Total" value="€319.96" strong />
      </View>
      <Text style={styles.sectionTitle}>Delivery Information</Text>
      <View style={styles.delivery}><MapPin size={20} color={colors.primary} /><View><Text style={styles.deliveryTitle}>Home</Text><Text style={styles.deliveryText}>123 Maple Street{'\n'}Dublin, D01 A2B3, Ireland</Text></View></View>
    </AccountScreen>
  );
}

function SummaryRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <View style={styles.summaryRow}><Text style={[styles.summaryLabel, strong && styles.strong]}>{label}</Text><Text style={[styles.summaryValue, strong && styles.strong]}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  orderTop: { flexDirection: 'row', alignItems: 'center' },
  orderIcon: { width: 48, height: 48, borderRadius: radius.md, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  orderCopy: { flex: 1, marginLeft: spacing.md },
  orderId: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  date: { color: colors.body, fontSize: 10, marginTop: 2 },
  progress: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: spacing.xxl },
  progressLine: { position: 'absolute', height: 2, left: '10%', right: '10%', top: 12, backgroundColor: colors.primary },
  step: { width: '24%', alignItems: 'center' },
  check: { width: 25, height: 25, borderRadius: 13, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepLabel: { color: colors.ink, fontSize: 9, fontWeight: '800', marginTop: 6 },
  stepDate: { color: colors.body, fontSize: 8, marginTop: 2 },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: spacing.lg, marginBottom: spacing.sm },
  items: { borderTopWidth: 1, borderColor: colors.border },
  item: { minHeight: 76, flexDirection: 'row', alignItems: 'center' },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  imageWrap: { width: 64, height: 58, borderRadius: radius.md, backgroundColor: colors.lavender, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  itemCopy: { flex: 1, marginLeft: spacing.md },
  itemName: { color: colors.ink, fontSize: 11, fontWeight: '700', lineHeight: 15 },
  itemPrice: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 2 },
  quantity: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  summary: { gap: spacing.sm },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { color: colors.body, fontSize: 12 },
  summaryValue: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  summaryDivider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  strong: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  delivery: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.lavender },
  deliveryTitle: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  deliveryText: { color: colors.body, fontSize: 10, lineHeight: 15, marginTop: 3 },
});
