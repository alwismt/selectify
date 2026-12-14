import { Search, SlidersHorizontal, X } from 'lucide-react-native';
import type { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProductCard } from '../../components/ProductCard';
import type { Product } from '../../types';
import { colors, layout, radius, spacing, type } from '../../theme';

export function DiscoveryScreen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingBottom: layout.tabBarHeight + spacing.xxl + insets.bottom }]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

export function DiscoveryTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return <View style={styles.heading}><Text style={styles.title}>{title}</Text>{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}</View>;
}

export function DiscoverySearch({
  value,
  onChange,
  onSubmit,
  onFilter,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  onFilter?: () => void;
}) {
  return <View style={styles.search}><Search size={19} color={colors.body} /><TextInput value={value} onChangeText={onChange} onSubmitEditing={onSubmit} placeholder="Search products, brands..." placeholderTextColor={colors.muted} returnKeyType="search" style={styles.input} />{value ? <Pressable onPress={() => onChange('')}><X size={18} color={colors.body} /></Pressable> : null}{onFilter && <Pressable onPress={onFilter}><SlidersHorizontal size={19} color={colors.primary} /></Pressable>}</View>;
}

export function SegmentTabs<T extends string>({ items, active, onChange }: { items: readonly T[]; active: T; onChange: (item: T) => void }) {
  return <View style={styles.tabs}>{items.map(item => <Pressable key={item} onPress={() => onChange(item)} style={[styles.tab, item === active && styles.tabActive]}><Text style={[styles.tabText, item === active && styles.tabTextActive]}>{item}</Text></Pressable>)}</View>;
}

export function ProductGrid({
  products,
  favorites,
  onFavorite,
  onAdd,
  onProduct,
}: {
  products: Product[];
  favorites: Set<string>;
  onFavorite: (id: string) => void;
  onAdd: (product: Product) => void;
  onProduct: (product: Product) => void;
}) {
  return <View style={styles.grid}>{products.map(product => <ProductCard key={product.id} product={product} isFavorite={favorites.has(product.id)} onFavorite={() => onFavorite(product.id)} onAdd={onAdd} onProduct={onProduct} />)}</View>;
}

export function Chip({ label, selected = false, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  return <Pressable onPress={onPress} style={[styles.chip, selected && styles.chipActive]}><Text style={[styles.chipText, selected && styles.chipTextActive]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  scroll: { flex: 1, minHeight: 0, backgroundColor: colors.white },
  content: { flexGrow: 1, paddingHorizontal: layout.contentPadding, paddingBottom: layout.tabBarHeight + spacing.xxl },
  heading: { marginTop: spacing.lg, marginBottom: spacing.lg },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 27, fontWeight: '800', letterSpacing: -0.7 },
  subtitle: { color: colors.body, fontSize: 12, lineHeight: 17, marginTop: spacing.xs },
  search: { height: 48, paddingHorizontal: spacing.md, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: { flex: 1, minWidth: 0, color: colors.ink, fontSize: 13 },
  tabs: { height: 43, flexDirection: 'row', padding: 3, borderRadius: radius.pill, backgroundColor: colors.lavender },
  tab: { flex: 1, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: colors.primary },
  tabText: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  tabTextActive: { color: colors.white },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  chip: { minHeight: 36, paddingHorizontal: spacing.md, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  chipText: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  chipTextActive: { color: colors.primary },
});
