import { CreditCard, LockKeyhole, Plus } from 'lucide-react-native';
import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import { CheckoutScreen, PrimaryButton } from '@/checkout/components/CheckoutPrimitives';
import { colors, radius, spacing } from '@/theme';

export default function PaymentsRoute() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <CheckoutScreen title="Payment Methods">
        <View style={styles.emptyCard}>
          <CreditCard size={22} color={colors.primary} />
          <View style={styles.copy}>
            <Text style={styles.detail}>No saved cards</Text>
            <Text style={styles.secondary}>
              Saved payment methods are not available on the current backend. Checkout uses Stripe
              PaymentIntent via the order client_secret.
            </Text>
          </View>
        </View>
        <Pressable
          onPress={() =>
            Alert.alert(
              'Payment methods',
              'Adding a payment method requires a connected secure payment service that is not exposed on the customer API.',
            )
          }
          style={styles.add}
        >
          <Plus size={19} color={colors.ink} />
          <Text style={styles.addText}>Add New Payment Method</Text>
        </Pressable>
        <View style={styles.secure}>
          <LockKeyhole size={24} color={colors.primary} />
          <View style={styles.copy}>
            <Text style={styles.secureTitle}>Your payment is secure</Text>
            <Text style={styles.secondary}>
              We use industry-standard encryption to protect your payment information.
            </Text>
          </View>
        </View>
        <PrimaryButton label="Back to profile" onPress={() => router.back()} secondary />
      </CheckoutScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyCard: {
    minHeight: 72,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  copy: { flex: 1 },
  detail: { color: colors.ink, fontSize: 11, fontWeight: '800' },
  secondary: { color: colors.body, fontSize: 9, lineHeight: 13, marginTop: 3 },
  add: {
    minHeight: 50,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  addText: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  secure: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    marginTop: spacing.lg,
  },
  secureTitle: { color: colors.ink, fontSize: 12, fontWeight: '900' },
});
