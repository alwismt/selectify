import { Building2, ChevronDown, CreditCard, Flag, Home, MapPin, Phone, UserRound, BriefcaseBusiness } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { colors, radius, spacing } from '../../theme';
import { AccountScreen } from '../components/AccountScreen';
import { PrimaryButton } from '../components/AccountPrimitives';

const labels = [{ label: 'Home', icon: Home }, { label: 'Work', icon: BriefcaseBusiness }, { label: 'Other', icon: MapPin }] as const;

export function AddAddressScreen({ onSaved }: { onSaved: () => void }) {
  const [label, setLabel] = useState('Home');
  return (
    <AccountScreen title="Add New Address">
      <Text style={styles.fieldLabel}>Address Label</Text>
      <View style={styles.labels}>
        {labels.map(({ label: item, icon: Icon }) => <Pressable key={item} onPress={() => setLabel(item)} style={[styles.labelChip, label === item && styles.labelChipActive]}><Icon size={16} color={label === item ? colors.primary : colors.ink} /><Text style={[styles.labelChipText, label === item && styles.labelChipTextActive]}>{item}</Text></Pressable>)}
      </View>
      <View style={styles.form}>
        <Field label="Full Name" icon={UserRound} value="Jonas V." />
        <Field label="Phone Number" icon={Phone} value="+353 87 123 4567" keyboardType="phone-pad" />
        <Field label="Address" icon={MapPin} value="123 Maple Street" />
        <Field label="City" icon={Building2} value="Dublin" />
        <Field label="Postal Code" icon={CreditCard} value="D01 A2B3" />
        <Field label="Country" icon={Flag} value="Ireland" trailing={<ChevronDown size={18} color={colors.ink} />} />
      </View>
      <View style={styles.button}><PrimaryButton onPress={onSaved}>Save Address</PrimaryButton></View>
    </AccountScreen>
  );
}

function Field({ label, icon: Icon, value, keyboardType, trailing }: { label: string; icon: LucideIcon; value: string; keyboardType?: 'phone-pad'; trailing?: React.ReactNode }) {
  const [text, setText] = useState(value);
  return <View><Text style={styles.fieldLabel}>{label}</Text><View style={styles.inputWrap}><Icon size={18} color={colors.ink} /><TextInput value={text} onChangeText={setText} keyboardType={keyboardType} style={styles.input} />{trailing}</View></View>;
}

const styles = StyleSheet.create({
  fieldLabel: { color: colors.ink, fontSize: 11, fontWeight: '800', marginBottom: 6 },
  labels: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  labelChip: { flex: 1, minHeight: 42, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center' },
  labelChipActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  labelChipText: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  labelChipTextActive: { color: colors.primary },
  form: { gap: spacing.md },
  inputWrap: { minHeight: 46, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  input: { flex: 1, color: colors.ink, fontSize: 13 },
  button: { marginTop: spacing.xl },
});
