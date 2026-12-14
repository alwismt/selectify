import { CreditCard, Home } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { addresses, paymentMethods } from '../../account/data';
import { formatPrice } from '../../data/catalog';
import { colors, spacing } from '../../theme';
import type { Product } from '../../types';
import { CartSummary, CheckoutProgress, CheckoutScreen, OrderItems, PrimaryButton } from '../components/CheckoutPrimitives';
import type { CartLine, DeliveryMethod } from '../types';

export function ReviewOrderScreen({ lines, addressId, paymentId, delivery, onAddress, onPayment, onProduct, onPlace, error }: { lines: CartLine[]; addressId: string; paymentId: string; delivery: DeliveryMethod; onAddress: () => void; onPayment: () => void; onProduct: (product: Product) => void; onPlace: () => void; error?: string }) {
  const selected = lines.filter(line => line.selected);
  const subtotal = selected.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const address = addresses.find(item => item.id === addressId) ?? addresses[0];
  const payment = paymentMethods.find(item => item.id === paymentId) ?? paymentMethods[0];
  return <CheckoutScreen title="Review Order"><CheckoutProgress step={3} /><ReviewSection icon={<Home size={18} color={colors.ink} />} title="Shipping Address" value={`${address.label}\n${address.line1}, ${address.line2}`} onChange={onAddress} /><ReviewSection icon={<CreditCard size={18} color={colors.ink} />} title="Payment Method" value={payment.detail} onChange={onPayment} /><Text style={styles.items}>Items ({selected.length})</Text><OrderItems lines={selected} onProduct={line => onProduct(line.product)} /><CartSummary subtotal={subtotal} shipping={delivery === 'standard' ? 4.99 : 9.99} />{error && <Text style={styles.error}>{error}</Text>}<PrimaryButton label="Place Order →" onPress={onPlace} /></CheckoutScreen>;
}
function ReviewSection({ icon, title, value, onChange }: { icon: React.ReactNode; title: string; value: string; onChange: () => void }) { return <View style={styles.section}>{icon}<View style={styles.copy}><Text style={styles.title}>{title}</Text><Text style={styles.value}>{value}</Text></View><Pressable onPress={onChange}><Text style={styles.change}>Change</Text></Pressable></View>; }
const styles = StyleSheet.create({ section: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, copy: { flex: 1 }, title: { color: colors.ink, fontSize: 11, fontWeight: '900' }, value: { color: colors.body, fontSize: 9, lineHeight: 14, marginTop: 3 }, change: { color: colors.primary, fontSize: 10, fontWeight: '900' }, items: { color: colors.ink, fontSize: 13, fontWeight: '900', marginTop: spacing.lg }, error: { color: colors.red, fontSize: 10, lineHeight: 14, marginTop: spacing.md, textAlign: 'center' } });
