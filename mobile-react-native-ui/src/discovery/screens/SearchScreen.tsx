import { Clock3, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { Chip, DiscoveryScreen, DiscoverySearch, DiscoveryTitle } from '../components/DiscoveryPrimitives';

export function SearchScreen({ onResults }: { onResults: (query: string) => void }) {
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState(['wireless headphones', 'smartwatch', 'white sneakers']);
  return <DiscoveryScreen>
    <DiscoveryTitle title="Search" subtitle="Find products, categories and brands." />
    <DiscoverySearch value={query} onChange={setQuery} onSubmit={() => query && onResults(query)} />
    <Section title="Popular Searches"><View style={styles.chips}>{['Headphones', 'Smart Home', 'Gaming', 'Sneakers', 'Watches'].map(item => <Chip key={item} label={item} onPress={() => onResults(item)} />)}</View></Section>
    <Section title="Popular Brands"><View style={styles.brands}>{['Apple', 'SAMSUNG', 'SONY', 'JBL'].map(item => <Pressable key={item} onPress={() => onResults(item)} style={styles.brand}><Text style={styles.brandText}>{item}</Text></Pressable>)}</View></Section>
    <Section title="Recent Searches">{recent.map(item => <View key={item} style={styles.recent}><Clock3 size={17} color={colors.body} /><Pressable onPress={() => onResults(item)} style={styles.recentTextWrap}><Text style={styles.recentText}>{item}</Text></Pressable><Pressable onPress={() => setRecent(current => current.filter(value => value !== item))}><X size={17} color={colors.body} /></Pressable></View>)}</Section>
  </DiscoveryScreen>;
}
function Section({ title, children }: React.PropsWithChildren<{ title: string }>) { return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>; }
const styles = StyleSheet.create({
  section: { marginTop: spacing.xl }, sectionTitle: { color: colors.ink, fontSize: 17, fontWeight: '800', marginBottom: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, brands: { flexDirection: 'row', gap: spacing.sm },
  brand: { flex: 1, height: 50, borderWidth: 1, borderColor: colors.border, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }, brandText: { color: colors.ink, fontSize: 11, fontWeight: '900' },
  recent: { minHeight: 48, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: spacing.md }, recentTextWrap: { flex: 1 }, recentText: { color: colors.ink, fontSize: 13 },
});
