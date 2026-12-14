import { API_PATHS } from '@selectify/shared';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { getApiClient } from '@/api/client';
import { AccountHeader } from '@/account/components/AccountHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, radius, spacing } from '@/theme';

type DefaultAddress = {
  line1?: string;
  line2?: string;
  city?: string;
  region?: string;
  postal_code?: string;
  country_code?: string;
  phone?: string;
  label?: string;
  is_default?: boolean;
};

export default function AddressesRoute() {
  const { onUnauthorized } = useAuth();
  const [address, setAddress] = useState<DefaultAddress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const client = getApiClient(onUnauthorized);
        const data = await client.apiClientGet<DefaultAddress | Record<string, never>>(
          API_PATHS.userDefaultAddress,
        );
        if (!cancelled) {
          setAddress(data && 'line1' in data && data.line1 ? data : null);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load address');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [onUnauthorized]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <Screen>
        <Text style={styles.title}>Addresses</Text>
        <Text style={styles.note}>
          Only the default address is available from the API. Full address book CRUD is not supported.
        </Text>
        {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />}
        {!!error && <Text style={styles.error}>{error}</Text>}
        {!loading && !address && <Text style={styles.empty}>No default address saved yet. Add one during checkout.</Text>}
        {address && (
          <View style={styles.card}>
            <Text style={styles.label}>{address.label || 'Default'}{address.is_default ? ' · Default' : ''}</Text>
            <Text style={styles.detail}>
              {address.line1}
              {address.line2 ? `\n${address.line2}` : ''}
              {`\n${address.city}${address.region ? `, ${address.region}` : ''} ${address.postal_code}`}
              {`\n${address.country_code}`}
              {address.phone ? `\n${address.phone}` : ''}
            </Text>
          </View>
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    color: colors.ink,
    fontSize: 28,
    fontWeight: '800',
  },
  note: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.sm,
    color: colors.body,
    fontSize: 12,
    lineHeight: 18,
  },
  card: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: { color: colors.ink, fontWeight: '900', fontSize: 14 },
  detail: { color: colors.body, marginTop: spacing.sm, fontSize: 12, lineHeight: 18 },
  error: { color: colors.red, margin: layout.contentPadding },
  empty: { color: colors.body, margin: layout.contentPadding },
});
