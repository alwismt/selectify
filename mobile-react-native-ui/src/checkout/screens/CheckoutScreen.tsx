import { ChevronRight, Home, Truck } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { addresses } from '../../account/data';
import { formatPrice } from '../../data/catalog';
import { colors, radius, spacing } from '../../theme';
import { CheckoutProgress, CheckoutScreen as Layout, PrimaryButton } from '../components/CheckoutPrimitives';
import type { CartLine, DeliveryMethod } from '../types';

export function CheckoutOverviewScreen({ lines, addressId, delivery, onDelivery, onAddress, onContinue }: { lines: CartLine[]; addressId: string; delivery: DeliveryMethod; onDelivery: (method: DeliveryMethod) => void; onAddress: () => void; onContinue: () => void }) {
  const address = addresses.find(item => item.id === addressId) ?? addresses[0];
  const subtotal = lines.filter(item => item.selected).reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = delivery === 'standard' ? 4.99 : 9.99;
  return <Layout title="Checkout"><CheckoutProgress step={1} />
    <Section title="Shipping Address"><Pressable onPress={onAddress} style={styles.address}><Home size={18} color={colors.ink} /><View style={styles.copy}><Text style={styles.name}>{address.label}</Text><Text style={styles.detail}>{address.line1}, {address.line2}</Text></View><ChevronRight size={18} color={colors.ink} /></Pressable></Section>
    <Section title="Delivery Method">{([['standard', 'Standard Delivery', '2–5 business days', 4.99], ['express', 'Express Delivery', '1–2 business days', 9.99]] as const).map(([id, name, detail, price]) => <Pressable key={id} onPress={() => onDelivery(id)} style={[styles.delivery, delivery === id && styles.selected]}><View style={[styles.radio, delivery === id && styles.radioSelected]} /><Truck size={18} color={colors.ink} /><View style={styles.copy}><Text style={styles.name}>{name}</Text><Text style={styles.detail}>{detail}</Text></View><Text style={styles.name}>{formatPrice(price)}</Text></Pressable>)}</Section>
    <Section title={`Order Summary (${lines.filter(item => item.selected).length})`}><View style={styles.images}>{lines.filter(item => item.selected).map(item => <View key={item.product.id} style={styles.thumb}><Image source={item.product.image} style={styles.image} resizeMode="contain" /></View>)}</View></Section>
    <View style={styles.total}><Text style={styles.totalText}>Total</Text><Text style={styles.totalValue}>{formatPrice(subtotal + shipping)}</Text></View><PrimaryButton label="Continue to Payment →" onPress={onContinue} />
  </Layout>;
}
function Section({ title, children }: React.PropsWithChildren<{ title: string }>) { return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>; }
const styles = StyleSheet.create({
  section: { marginBottom: spacing.lg }, sectionTitle: { color: colors.ink, fontSize: 13, fontWeight: '900', marginBottom: spacing.sm }, address: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, copy: { flex: 1 }, name: { color: colors.ink, fontSize: 11, fontWeight: '800' }, detail: { color: colors.body, fontSize: 9, marginTop: 2 },
  delivery: { minHeight: 62, padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm }, selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft }, radio: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.5, borderColor: colors.muted }, radioSelected: { borderWidth: 5, borderColor: colors.primary },
  images: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.lavender }, thumb: { width: 54, height: 48, borderRadius: radius.sm, backgroundColor: colors.white }, image: { width: '100%', height: '100%' }, total: { marginTop: 'auto', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, totalText: { color: colors.ink, fontSize: 18, fontWeight: '900' }, totalValue: { color: colors.ink, fontSize: 20, fontWeight: '900' },
});
