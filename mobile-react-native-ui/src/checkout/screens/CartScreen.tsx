import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../theme';
import type { Product } from '../../types';
import { CartItem, CartSummary, CheckoutScreen, PrimaryButton } from '../components/CheckoutPrimitives';
import type { CartLine } from '../types';

export function CartScreen({ lines, onClear, onSelect, onQuantity, onRemove, onProduct, onCheckout }: { lines: CartLine[]; onClear: () => void; onSelect: (id: string) => void; onQuantity: (id: string, quantity: number) => void; onRemove: (id: string) => void; onProduct: (product: Product) => void; onCheckout: () => void }) {
  const selected = lines.filter(line => line.selected);
  const subtotal = selected.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return <CheckoutScreen title={`My Cart (${lines.reduce((sum, line) => sum + line.quantity, 0)})`} action={<Pressable onPress={onClear}><Text style={styles.clear}>Clear All</Text></Pressable>}>
    {lines.length ? <><View>{lines.map(line => <CartItem key={line.product.id} line={line} onSelect={() => onSelect(line.product.id)} onQuantity={quantity => onQuantity(line.product.id, quantity)} onRemove={() => onRemove(line.product.id)} onProduct={() => onProduct(line.product)} />)}</View><View style={styles.footer}><CartSummary subtotal={subtotal} /><PrimaryButton label="Proceed to Checkout →" onPress={onCheckout} disabled={!selected.length} /></View></> : <View style={styles.empty}><Text style={styles.emptyTitle}>Your cart is empty</Text><Text style={styles.emptyText}>Add products you love to begin checkout.</Text></View>}
  </CheckoutScreen>;
}
const styles = StyleSheet.create({ clear: { color: colors.primary, fontSize: 11, fontWeight: '800' }, footer: { marginTop: 'auto' }, empty: { flex: 1, alignItems: 'center', justifyContent: 'center' }, emptyTitle: { color: colors.ink, fontSize: 20, fontWeight: '900' }, emptyText: { color: colors.body, fontSize: 12, marginTop: spacing.sm } });
