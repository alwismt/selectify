import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CategoryCard } from '../components/CategoryCard';
import { Screen } from '../components/Screen';
import { SearchBar } from '../components/SearchBar';
import { categories } from '../data/catalog';
import { colors, layout, spacing, type } from '../theme';

export function CategoriesScreen({ onCategoryPress }: { onCategoryPress?: () => void }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase())), [search]);
  return <Screen><View style={styles.heading}><Text style={styles.title}>Categories</Text><Text style={styles.subtitle}>Find exactly what you’re looking for.</Text></View>
    <View style={styles.search}><SearchBar value={search} onChangeText={setSearch} showFilter /></View>
    <View style={styles.grid}>{filtered.map(c => <CategoryCard key={c.id} category={c} large onPress={onCategoryPress} />)}</View>
  </Screen>;
}
const styles = StyleSheet.create({
  heading: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 }, search: { marginHorizontal: layout.contentPadding, marginTop: spacing.lg },
  grid: { marginHorizontal: layout.contentPadding, marginTop: spacing.lg, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
