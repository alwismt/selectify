import { BriefcaseBusiness, Home, MapPin, Pencil, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../../theme';
import { AccountScreen } from '../components/AccountScreen';
import { ActionMenu, PrimaryButton, SelectionDot } from '../components/AccountPrimitives';
import { addresses } from '../data';

const icons = { Home, Work: BriefcaseBusiness, Other: MapPin };

export function AddressesScreen({ onAdd }: { onAdd: () => void }) {
  const [selected, setSelected] = useState('home');
  return (
    <AccountScreen title="My Addresses">
      <View style={styles.list}>
        {addresses.map(address => {
          const Icon = icons[address.label];
          return <Pressable key={address.id} onPress={() => setSelected(address.id)} style={[styles.card, selected === address.id && styles.cardSelected]}>
            <SelectionDot selected={selected === address.id} />
            <View style={styles.icon}><Icon size={19} color={colors.ink} /></View>
            <View style={styles.copy}><Text style={styles.label}>{address.label}</Text><Text style={styles.address}>{address.line1}{'\n'}{address.line2}</Text></View>
            <Pressable style={styles.edit}><Pencil size={17} color={colors.ink} /></Pressable><ActionMenu />
          </Pressable>;
        })}
      </View>
      <View style={styles.button}><PrimaryButton onPress={onAdd}><View style={styles.buttonLabel}><Plus size={19} color={colors.white} /><Text style={styles.buttonText}>Add New Address</Text></View></PrimaryButton></View>
    </AccountScreen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  card: { minHeight: 95, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.white, ...shadow.card },
  cardSelected: { borderColor: colors.lavenderStrong, backgroundColor: colors.lavender },
  icon: { width: 34, marginLeft: spacing.md },
  copy: { flex: 1 },
  label: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  address: { color: colors.body, fontSize: 10, lineHeight: 15, marginTop: 3 },
  edit: { width: 30, height: 36, alignItems: 'center', justifyContent: 'center' },
  button: { marginTop: 'auto', paddingTop: spacing.xl },
  buttonLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: '800' },
});
