import { API_PATHS } from '@selectify/shared';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { useCheckout } from '@/api/CheckoutContext';
import { getApiClient } from '@/api/client';
import type { ShippingAddressInput } from '@/api/orders';
import { AccountHeader } from '@/account/components/AccountHeader';
import {
  CheckoutProgress,
  CheckoutScreen,
  PrimaryButton,
} from '@/checkout/components/CheckoutPrimitives';
import { colors, radius, spacing } from '@/theme';

type DefaultAddress = ShippingAddressInput & {
  id?: number;
  label?: string;
  is_default?: boolean;
};

export default function CheckoutAddressRoute() {
  const { onUnauthorized } = useAuth();
  const { address, setAddress } = useCheckout();
  const [form, setForm] = useState<ShippingAddressInput>(
    address ?? {
      line1: '',
      city: '',
      postal_code: '',
      country_code: 'IE',
      phone: '',
      line2: '',
      region: '',
    },
  );
  const [error, setError] = useState('');
  const [loadingDefault, setLoadingDefault] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const client = getApiClient(onUnauthorized);
        const data = await client.apiClientGet<DefaultAddress | Record<string, never>>(
          API_PATHS.userDefaultAddress,
        );
        if (cancelled || !data || !('line1' in data) || !data.line1) return;
        setForm({
          phone: data.phone ?? '',
          line1: data.line1,
          line2: data.line2 ?? '',
          city: data.city,
          region: data.region ?? '',
          postal_code: data.postal_code,
          country_code: data.country_code || 'IE',
        });
      } catch {
        // empty default is fine
      } finally {
        if (!cancelled) setLoadingDefault(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [onUnauthorized]);

  const onContinue = () => {
    if (!form.line1.trim() || !form.city.trim() || !form.postal_code.trim() || form.country_code.trim().length !== 2) {
      setError('Line 1, city, postal code, and 2-letter country code are required.');
      return;
    }
    setAddress({
      ...form,
      country_code: form.country_code.trim().toUpperCase(),
      phone: form.phone?.trim() || undefined,
      line2: form.line2?.trim() || undefined,
      region: form.region?.trim() || undefined,
    });
    router.push('/(shop)/checkout/review');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <CheckoutScreen title="Shipping Address">
        <CheckoutProgress step={1} />
        <Text style={styles.note}>
          Address book CRUD is not available. Enter shipping details for this order (also saved as your default).
        </Text>
        {loadingDefault && <Text style={styles.note}>Loading default address…</Text>}
        {(
          [
            ['Phone', 'phone'],
            ['Address line 1', 'line1'],
            ['Address line 2', 'line2'],
            ['City', 'city'],
            ['Region', 'region'],
            ['Postal code', 'postal_code'],
            ['Country code (e.g. IE)', 'country_code'],
          ] as const
        ).map(([label, key]) => (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              value={String(form[key] ?? '')}
              onChangeText={(value) => setForm((current) => ({ ...current, [key]: value }))}
              style={styles.input}
              autoCapitalize={key === 'country_code' ? 'characters' : 'words'}
            />
          </View>
        ))}
        {!!error && <Text style={styles.error}>{error}</Text>}
        <PrimaryButton label="Continue to review" onPress={onContinue} />
      </CheckoutScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  note: { color: colors.body, fontSize: 12, lineHeight: 18, marginBottom: spacing.md },
  field: { marginBottom: spacing.md },
  label: { color: colors.body, fontSize: 11, marginBottom: 6, fontWeight: '700' },
  input: {
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.lavender,
    color: colors.ink,
  },
  error: { color: colors.red, marginBottom: spacing.md },
});
