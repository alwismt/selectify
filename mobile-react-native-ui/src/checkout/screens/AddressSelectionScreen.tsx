import { BriefcaseBusiness, Home, MapPin, Pencil, Plus } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { addresses } from '../../account/data';
import { colors, radius, spacing } from '../../theme';
import { CheckoutScreen, PrimaryButton, Selection } from '../components/CheckoutPrimitives';

const icons = { Home, Work: BriefcaseBusiness, Other: MapPin };
export function AddressSelectionScreen({ selected, onSelect, onAdd, onUse }: { selected: string; onSelect: (id: string) => void; onAdd: () => void; onUse: () => void }) {
  return <CheckoutScreen title="Select Address"><View style={styles.list}>{addresses.map(address => { const Icon = icons[address.label]; return <Pressable key={address.id} onPress={() => onSelect(address.id)} style={[styles.card, selected === address.id && styles.selected]}><Selection selected={selected === address.id} /><Icon size={20} color={colors.ink} /><View style={styles.copy}><Text style={styles.label}>{address.label}{address.isDefault ? '  · Default' : ''}</Text><Text style={styles.detail}>{address.line1}{'\n'}{address.line2}</Text></View><Pressable onPress={onAdd} accessibilityLabel={`Edit ${address.label} address`}><Pencil size={17} color={colors.ink} /></Pressable></Pressable>; })}</View><View style={styles.footer}><PrimaryButton label="+  Add New Address" secondary onPress={onAdd} /><PrimaryButton label="Use This Address" onPress={onUse} /></View></CheckoutScreen>;
}
const styles = StyleSheet.create({ list: { gap: spacing.md }, card: { minHeight: 94, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }, selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft }, copy: { flex: 1 }, label: { color: colors.ink, fontSize: 13, fontWeight: '900' }, detail: { color: colors.body, fontSize: 10, lineHeight: 15, marginTop: 4 }, footer: { marginTop: 'auto' } });
