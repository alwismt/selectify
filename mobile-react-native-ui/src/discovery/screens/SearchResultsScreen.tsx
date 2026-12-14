import { ChevronDown, Store } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { products } from '../../data/catalog';
import { colors, radius, spacing } from '../../theme';
import type { Product } from '../../types';
import { DiscoveryScreen, DiscoverySearch, ProductGrid, SegmentTabs } from '../components/DiscoveryPrimitives';

const tabs = ['Products', 'Brands', 'Categories'] as const;
export function SearchResultsScreen({ initialQuery, favorites, onFavorite, onAdd, onProduct, onFilter, onBrand }: { initialQuery: string; favorites: Set<string>; onFavorite: (id: string) => void; onAdd: (product: Product) => void; onProduct: (product: Product) => void; onFilter: () => void; onBrand: () => void }) {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<(typeof tabs)[number]>('Products');
  return <DiscoveryScreen>
    <View style={styles.top}><DiscoverySearch value={query} onChange={setQuery} onFilter={onFilter} /></View>
    <Text style={styles.title}>Results for “{query || 'All products'}”</Text><Text style={styles.count}>128 matches found</Text>
    <SegmentTabs items={tabs} active={tab} onChange={setTab} />
    {tab === 'Products' && <><View style={styles.sortRow}><Text style={styles.count}>Showing top results</Text><Pressable style={styles.sort}><Text style={styles.sortText}>Most popular</Text><ChevronDown size={15} color={colors.ink} /></Pressable></View><ProductGrid products={products} favorites={favorites} onFavorite={onFavorite} onAdd={onAdd} onProduct={onProduct} /></>}
    {tab === 'Brands' && <View style={styles.list}>{['Selectify Audio', 'Nova Tech', 'Urban Sound'].map((name, index) => <Pressable key={name} onPress={onBrand} style={styles.brand}><View style={styles.logo}><Store size={22} color={colors.primary} /></View><View style={styles.brandCopy}><Text style={styles.brandName}>{name}</Text><Text style={styles.count}>{18 + index * 12} products · Verified store</Text></View><Text style={styles.link}>Visit</Text></Pressable>)}</View>}
    {tab === 'Categories' && <View style={styles.list}>{['Headphones', 'Wireless Audio', 'Electronics'].map(name => <Pressable key={name} style={styles.category}><Text style={styles.brandName}>{name}</Text><Text style={styles.link}>View products</Text></Pressable>)}</View>}
  </DiscoveryScreen>;
}
const styles = StyleSheet.create({
  top: { marginTop: spacing.lg }, title: { color: colors.ink, fontSize: 22, fontWeight: '800', marginTop: spacing.xl }, count: { color: colors.body, fontSize: 11, marginTop: 4, marginBottom: spacing.lg },
  sortRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xl }, sort: { paddingHorizontal: spacing.md, height: 34, borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, flexDirection: 'row', alignItems: 'center', gap: 5 }, sortText: { color: colors.ink, fontSize: 10, fontWeight: '700' },
  list: { gap: spacing.md, marginTop: spacing.xl }, brand: { minHeight: 74, padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, flexDirection: 'row', alignItems: 'center' }, logo: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, brandCopy: { flex: 1, marginLeft: spacing.md }, brandName: { color: colors.ink, fontSize: 14, fontWeight: '800' }, link: { color: colors.primary, fontSize: 11, fontWeight: '800' },
  category: { height: 58, paddingHorizontal: spacing.lg, borderRadius: radius.md, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
