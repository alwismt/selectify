import { router, useLocalSearchParams } from 'expo-router';
import { Check } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/checkout/components/CheckoutPrimitives';
import { colors, radius, spacing } from '@/theme';

export default function CheckoutSuccessRoute() {
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.logo}>
        <View style={styles.check}>
          <Check size={16} color={colors.white} strokeWidth={3} />
        </View>
      </View>
      <Text style={styles.title}>Order placed</Text>
      <Text style={styles.body}>
        Thanks for shopping with Selectify. Live shipment tracking is not available on the current backend.
      </Text>
      <View style={styles.order}>
        <View style={styles.copy}>
          <Text style={styles.label}>Order number</Text>
          <Text style={styles.number}>#{orderId || '—'}</Text>
        </View>
      </View>
      <PrimaryButton label="View orders" onPress={() => router.replace('/(shop)/orders')} />
      <PrimaryButton label="Continue shopping" secondary onPress={() => router.replace('/(shop)/(tabs)')} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 28,
    justifyContent: 'center',
    gap: spacing.md,
  },
  logo: {
    alignSelf: 'center',
    width: 120,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, fontSize: 28, fontWeight: '900', textAlign: 'center', marginTop: spacing.xl },
  body: { color: colors.body, fontSize: 12, lineHeight: 17, textAlign: 'center' },
  order: {
    minHeight: 66,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    marginVertical: spacing.md,
  },
  copy: { flex: 1 },
  label: { color: colors.body, fontSize: 9 },
  number: { color: colors.ink, fontSize: 13, fontWeight: '800', marginTop: 4 },
});
