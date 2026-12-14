import { CreditCard, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../../theme';
import { AccountScreen } from '../components/AccountScreen';
import { ActionMenu, PrimaryButton, SelectionDot } from '../components/AccountPrimitives';
import { paymentMethods } from '../data';
import { accountColors } from '../theme';

const brandColors = {
  Visa: accountColors.brand.visa,
  Mastercard: accountColors.brand.mastercard,
  PayPal: accountColors.brand.paypal,
};

export function PaymentsScreen() {
  const [selected, setSelected] = useState('visa');
  return (
    <AccountScreen title="Payment Methods">
      <View style={styles.list}>
        {paymentMethods.map(method => <Pressable key={method.id} onPress={() => setSelected(method.id)} style={[styles.card, selected === method.id && styles.cardSelected]}>
          <SelectionDot selected={selected === method.id} />
          <View style={styles.brand}><CreditCard size={22} color={brandColors[method.brand]} /><Text style={[styles.brandText, { color: brandColors[method.brand] }]}>{method.brand}</Text></View>
          <View style={styles.copy}><Text style={styles.detail}>{method.detail}</Text><Text style={styles.secondary}>{method.secondary}</Text></View>
          <ActionMenu />
        </Pressable>)}
      </View>
      <View style={styles.button}><PrimaryButton onPress={() => undefined}><View style={styles.buttonLabel}><Plus size={19} color={colors.white} /><Text style={styles.buttonText}>Add Payment Method</Text></View></PrimaryButton></View>
    </AccountScreen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  card: { minHeight: 78, padding: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, ...shadow.card },
  cardSelected: { backgroundColor: colors.lavender, borderColor: colors.lavenderStrong },
  brand: { width: 92, marginLeft: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 7 },
  brandText: { fontSize: 11, fontWeight: '900' },
  copy: { flex: 1 },
  detail: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  secondary: { color: colors.body, fontSize: 10, marginTop: 3 },
  button: { marginTop: 'auto', paddingTop: spacing.xl },
  buttonLabel: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: '800' },
});
