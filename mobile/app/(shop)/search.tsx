import { Clock3, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import {
  Chip,
  DiscoveryScreen,
  DiscoverySearch,
  DiscoveryTitle,
} from '@/discovery/components/DiscoveryPrimitives';
import { colors, spacing } from '@/theme';

export default function SearchRoute() {
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState([
    'wireless headphones',
    'smartwatch',
    'white sneakers',
  ]);

  const goResults = (value: string) => {
    const q = value.trim();
    if (!q) return;
    router.push({ pathname: '/(shop)/search-results', params: { q } });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <DiscoveryScreen>
        <DiscoveryTitle title="Search" subtitle="Find products, categories and brands." />
        <DiscoverySearch
          value={query}
          onChange={setQuery}
          onSubmit={() => goResults(query)}
          onFilter={() => router.push('/(shop)/filter' as never)}
        />
        <Section title="Popular Searches">
          <View style={styles.chips}>
            {['Headphones', 'Smart Home', 'Gaming', 'Sneakers', 'Watches'].map((item) => (
              <Chip key={item} label={item} onPress={() => goResults(item)} />
            ))}
          </View>
        </Section>
        <Section title="Popular Brands">
          <View style={styles.brands}>
            {['Apple', 'SAMSUNG', 'SONY', 'JBL'].map((item) => (
              <Pressable key={item} onPress={() => goResults(item)} style={styles.brand}>
                <Text style={styles.brandText}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </Section>
        <Section title="Recent Searches">
          {recent.map((item) => (
            <View key={item} style={styles.recent}>
              <Clock3 size={17} color={colors.body} />
              <Pressable onPress={() => goResults(item)} style={styles.recentTextWrap}>
                <Text style={styles.recentText}>{item}</Text>
              </Pressable>
              <Pressable
                onPress={() => setRecent((current) => current.filter((value) => value !== item))}
              >
                <X size={17} color={colors.body} />
              </Pressable>
            </View>
          ))}
        </Section>
        <Text style={styles.note}>
          Search filters the products already loaded from the backend (no server search API).
        </Text>
      </DiscoveryScreen>
    </View>
  );
}

function Section({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xl },
  sectionTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  brands: { flexDirection: 'row', gap: spacing.sm },
  brand: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: { color: colors.ink, fontSize: 11, fontWeight: '900' },
  recent: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  recentTextWrap: { flex: 1 },
  recentText: { color: colors.ink, fontSize: 13 },
  note: { color: colors.muted, fontSize: 11, marginTop: spacing.xl, lineHeight: 16 },
});
