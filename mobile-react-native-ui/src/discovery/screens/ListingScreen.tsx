import { ChevronDown, Search } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Product } from '../../types';
import { categories, products } from '../../data/catalog';
import { colors, radius, spacing } from '../../theme';
import { CategoryCard } from '../../components/CategoryCard';
import { DiscoveryScreen, DiscoveryTitle, ProductGrid } from '../components/DiscoveryPrimitives';

export function ListingScreen({ favorites, onFavorite, onAdd, onProduct, onSearch }: { favorites: Set<string>; onFavorite: (id: string) => void; onAdd: (product: Product) => void; onProduct: (product: Product) => void; onSearch: () => void }) {
  return <DiscoveryScreen>
    <View style={styles.titleRow}><DiscoveryTitle title="Electronics" subtitle="Discover smart technology for every part of your life." /><Pressable onPress={onSearch} style={styles.search}><Search size={20} color={colors.primary} /></Pressable></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.shortcuts}>{categories.slice(0, 5).map(category => <CategoryCard key={category.id} category={category} />)}</ScrollView>
    <View style={styles.meta}><Text style={styles.count}>128 products</Text><Pressable style={styles.sort}><Text style={styles.sortText}>Popular</Text><ChevronDown size={16} color={colors.ink} /></Pressable></View>
    <ProductGrid products={products} favorites={favorites} onFavorite={onFavorite} onAdd={onAdd} onProduct={onProduct} />
  </DiscoveryScreen>;
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  search: { marginLeft: 'auto', width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  shortcuts: { gap: spacing.sm, paddingBottom: spacing.lg },
  meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  count: { color: colors.body, fontSize: 12 },
  sort: { height: 36, paddingHorizontal: spacing.md, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 5 },
  sortText: { color: colors.ink, fontSize: 11, fontWeight: '700' },
});
