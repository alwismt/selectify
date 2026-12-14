import { Check, Minus, Plus, Trash2 } from 'lucide-react-native';
import type { PropsWithChildren } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatPrice } from '../../data/catalog';
import { colors, layout, radius, spacing } from '../../theme';
import type { CartLine } from '../types';

export function CheckoutScreen({ title, action, children }: PropsWithChildren<{ title: string; action?: React.ReactNode }>) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: spacing.xxl + insets.bottom }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heading}>
        <Text style={styles.title}>{title}</Text>
        {action}
      </View>
      {children}
    </ScrollView>
  );
}
export function PrimaryButton({ label, onPress, secondary = false, disabled = false }: { label: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable disabled={disabled} onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary, disabled && styles.disabled]}><Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{label}</Text></Pressable>;
}
export function Selection({ selected }: { selected: boolean }) {
  return <View style={[styles.selection, selected && styles.selectionActive]}>{selected && <Check size={13} color={colors.white} />}</View>;
}
export function QuantitySelector({ quantity, onChange }: { quantity: number; onChange: (quantity: number) => void }) {
  return <View style={styles.quantity}><Pressable onPress={() => onChange(Math.max(1, quantity - 1))}><Minus size={14} color={colors.ink} /></Pressable><Text style={styles.quantityText}>{quantity}</Text><Pressable onPress={() => onChange(quantity + 1)}><Plus size={14} color={colors.ink} /></Pressable></View>;
}
export function CartItem({ line, onSelect, onQuantity, onRemove, onProduct }: { line: CartLine; onSelect: () => void; onQuantity: (quantity: number) => void; onRemove: () => void; onProduct: () => void }) {
  return <View style={styles.cartItem}><Pressable onPress={onSelect}><Selection selected={line.selected} /></Pressable><Pressable onPress={onProduct} style={styles.imageWrap}><Image source={line.product.image} resizeMode="contain" style={styles.image} /></Pressable><View style={styles.itemCopy}><View style={styles.itemTop}><Pressable onPress={onProduct} style={styles.itemNameWrap}><Text numberOfLines={2} style={styles.itemName}>{line.product.name}</Text></Pressable><Pressable onPress={onRemove}><Trash2 size={17} color={colors.ink} /></Pressable></View><Text style={styles.variant}>{line.variant}</Text><View style={styles.itemBottom}><QuantitySelector quantity={line.quantity} onChange={onQuantity} /><Text style={styles.price}>{formatPrice(line.product.price * line.quantity)}</Text></View></View></View>;
}
export function CartSummary({ subtotal, shipping = 4.99 }: { subtotal: number; shipping?: number }) {
  return <View style={styles.summary}><SummaryRow label="Subtotal" value={formatPrice(subtotal)} /><SummaryRow label="Shipping" value={formatPrice(shipping)} /><View style={styles.divider} /><SummaryRow label="Total" value={formatPrice(subtotal + shipping)} strong /></View>;
}
export function SummaryRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <View style={styles.summaryRow}><Text style={[styles.summaryLabel, strong && styles.strong]}>{label}</Text><Text style={[styles.summaryValue, strong && styles.total]}>{value}</Text></View>;
}
export function CheckoutProgress({ step }: { step: 1 | 2 | 3 }) {
  return <View style={styles.progress}>{['Address', 'Payment', 'Review'].map((label, index) => <View key={label} style={styles.progressItem}><View style={[styles.step, index + 1 <= step && styles.stepActive]}><Text style={[styles.stepText, index + 1 <= step && styles.stepTextActive]}>{index + 1}</Text></View><Text style={styles.stepLabel}>{label}</Text>{index < 2 && <View style={[styles.progressLine, index + 1 < step && styles.progressLineActive]} />}</View>)}</View>;
}
export function OrderItems({ lines, onProduct }: { lines: CartLine[]; onProduct: (line: CartLine) => void }) {
  return <View>{lines.map(line => <Pressable key={line.product.id} onPress={() => onProduct(line)} style={styles.orderItem}><View style={styles.orderImage}><Image source={line.product.image} resizeMode="contain" style={styles.image} /></View><View style={styles.orderCopy}><Text numberOfLines={2} style={styles.orderName}>{line.product.name}</Text><Text style={styles.variant}>{line.variant} · ×{line.quantity}</Text></View><Text style={styles.orderPrice}>{formatPrice(line.product.price * line.quantity)}</Text></Pressable>)}</View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0, backgroundColor: colors.white }, content: { flexGrow: 1, paddingHorizontal: layout.contentPadding, paddingBottom: spacing.xxl },
  heading: { minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, title: { color: colors.ink, fontSize: 26, fontWeight: '900' },
  button: { minHeight: 50, borderRadius: radius.lg, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: spacing.md }, buttonSecondary: { backgroundColor: colors.primarySoft }, buttonText: { color: colors.white, fontSize: 14, fontWeight: '800' }, buttonTextSecondary: { color: colors.ink }, disabled: { opacity: 0.5 },
  selection: { width: 20, height: 20, borderRadius: 6, borderWidth: 1.5, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center' }, selectionActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  quantity: { width: 74, height: 28, borderRadius: radius.pill, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }, quantityText: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  cartItem: { minHeight: 105, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border }, imageWrap: { width: 82, height: 82, borderRadius: radius.md, backgroundColor: colors.lavender, overflow: 'hidden' }, image: { width: '100%', height: '100%' }, itemCopy: { flex: 1, minWidth: 0 }, itemTop: { flexDirection: 'row', alignItems: 'flex-start' }, itemNameWrap: { flex: 1, paddingRight: spacing.sm }, itemName: { color: colors.ink, fontSize: 12, lineHeight: 16, fontWeight: '800' }, variant: { color: colors.body, fontSize: 10, marginTop: 3 }, itemBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm }, price: { color: colors.ink, fontSize: 14, fontWeight: '900' },
  summary: { padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, marginTop: spacing.lg }, summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 }, summaryLabel: { color: colors.ink, fontSize: 12 }, summaryValue: { color: colors.ink, fontSize: 12, fontWeight: '700' }, divider: { height: 1, backgroundColor: colors.border, marginVertical: 3 }, strong: { fontWeight: '900', fontSize: 16 }, total: { fontSize: 19, fontWeight: '900' },
  progress: { flexDirection: 'row', marginBottom: spacing.xl }, progressItem: { flex: 1, alignItems: 'center' }, step: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.lavenderStrong, alignItems: 'center', justifyContent: 'center', zIndex: 1 }, stepActive: { backgroundColor: colors.primary }, stepText: { color: colors.ink, fontSize: 11, fontWeight: '800' }, stepTextActive: { color: colors.white }, stepLabel: { color: colors.ink, fontSize: 9, fontWeight: '700', marginTop: 4 }, progressLine: { position: 'absolute', height: 2, backgroundColor: colors.lavenderStrong, width: '100%', left: '50%', top: 13 }, progressLineActive: { backgroundColor: colors.primary },
  orderItem: { minHeight: 70, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: spacing.sm }, orderImage: { width: 54, height: 54, borderRadius: radius.md, backgroundColor: colors.lavender, overflow: 'hidden' }, orderCopy: { flex: 1, marginHorizontal: spacing.md }, orderName: { color: colors.ink, fontSize: 11, fontWeight: '800' }, orderPrice: { color: colors.ink, fontSize: 11, fontWeight: '900' },
});
