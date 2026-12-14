import { ChevronRight, MoreVertical } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import type { PropsWithChildren, ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../../theme';
import type { OrderStatus } from '../types';
import { accountColors } from '../theme';

export function AccountCard({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export function MenuRow({
  icon: Icon,
  label,
  detail,
  onPress,
  toggle,
  value,
  onValueChange,
  last = false,
}: {
  icon: LucideIcon;
  label: string;
  detail?: string;
  onPress?: () => void;
  toggle?: boolean;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  last?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.row, !last && styles.rowBorder]}>
      <View style={styles.rowIcon}><Icon size={19} color={colors.ink} /></View>
      <View style={styles.rowCopy}>
        <Text style={styles.rowLabel}>{label}</Text>
        {detail && <Text style={styles.rowDetail}>{detail}</Text>}
      </View>
      {toggle
        ? <Switch value={value} onValueChange={onValueChange} trackColor={{ false: accountColors.switchOff, true: colors.primary }} thumbColor={colors.white} />
        : <ChevronRight size={18} color={colors.body} />}
    </Pressable>
  );
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const palette = status === 'Delivered'
    ? styles.delivered
    : status === 'Shipped'
      ? styles.shipped
      : styles.processing;
  return <View style={[styles.badge, palette]}><View style={[styles.badgeDot, palette]} /><Text numberOfLines={1} style={[styles.badgeText, palette]}>{status}</Text></View>;
}

export function SelectionDot({ selected }: { selected: boolean }) {
  return <View style={[styles.selection, selected && styles.selectionSelected]}>{selected && <View style={styles.selectionInner} />}</View>;
}

export function ActionMenu() {
  return <Pressable style={styles.more} accessibilityLabel="More actions"><MoreVertical size={19} color={colors.ink} /></Pressable>;
}

export function PrimaryButton({ children, onPress }: { children: ReactNode; onPress: () => void }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>{typeof children === 'string' ? <Text style={styles.buttonText}>{children}</Text> : children}</Pressable>;
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, overflow: 'hidden', ...shadow.card },
  row: { minHeight: 56, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center' },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: { width: 34 },
  rowCopy: { flex: 1 },
  rowLabel: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  rowDetail: { color: colors.body, fontSize: 10, marginTop: 2 },
  badge: { borderRadius: radius.pill, paddingHorizontal: 8, height: 25, flexShrink: 0, flexDirection: 'row', gap: 5, alignItems: 'center' },
  badgeDot: { width: 6, height: 6, borderRadius: 3, paddingHorizontal: 0 },
  badgeText: { minWidth: 58, fontSize: 10, fontWeight: '800', paddingHorizontal: 0 },
  delivered: { backgroundColor: accountColors.status.deliveredBackground, color: accountColors.status.deliveredText },
  shipped: { backgroundColor: accountColors.status.shippedBackground, color: accountColors.status.shippedText },
  processing: { backgroundColor: accountColors.status.processingBackground, color: accountColors.status.processingText },
  selection: { width: 21, height: 21, borderRadius: 11, borderWidth: 1.5, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
  selectionSelected: { borderColor: colors.primary },
  selectionInner: { width: 13, height: 13, borderRadius: 7, backgroundColor: colors.primary },
  more: { width: 32, height: 38, alignItems: 'flex-end', justifyContent: 'center' },
  button: { minHeight: 50, borderRadius: radius.lg, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  buttonPressed: { opacity: 0.86 },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: '800' },
});
