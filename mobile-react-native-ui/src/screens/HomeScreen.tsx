import { Clock3, Mail, ShieldCheck, Truck, Undo2 } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CategoryCard } from '../components/CategoryCard';
import { DealBanner } from '../components/DealBanner';
import { HeroBanner } from '../components/HeroBanner';
import { ProductCard } from '../components/ProductCard';
import { Screen } from '../components/Screen';
import { SearchBar } from '../components/SearchBar';
import { SectionHeader } from '../components/SectionHeader';
import { categories, products } from '../data/catalog';
import type { Product, TabName } from '../types';
import { colors, layout, radius, spacing, type } from '../theme';
import headphones from '../assets/collection-headphones.png';
import trophy from '../assets/collection-trophy.png';

interface Props { favorites: Set<string>; toggleFavorite: (id: string) => void; onAdd: (product: Product) => void; onProduct: (product: Product) => void; onNavigate: (tab: TabName) => void }
export function HomeScreen({ favorites, toggleFavorite, onAdd, onProduct, onNavigate }: Props) {
  const [search, setSearch] = useState('');
  return <Screen>
    <View style={styles.section}><SearchBar value={search} onChangeText={setSearch} /></View>
    <View style={styles.section}><HeroBanner /></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
      {categories.slice(0, 6).map(c => <CategoryCard key={c.id} category={c} onPress={() => onNavigate('Categories')} />)}
    </ScrollView>
    <View style={styles.section}><SectionHeader title="Picked for you" onPress={() => onNavigate('Wishlist')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productRow}>
        {products.filter(p => p.featured).map(p => <ProductCard key={p.id} product={p} isFavorite={favorites.has(p.id)} onFavorite={() => toggleFavorite(p.id)} onAdd={onAdd} onProduct={onProduct} />)}
      </ScrollView>
    </View>
    <View style={styles.section}><DealBanner /></View>
    <View style={styles.section}><SectionHeader title="Top brands" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.brands}>
        {['Apple', 'SAMSUNG', 'NIKE', 'adidas', 'SONY', 'JBL'].map(brand => <View key={brand} style={styles.brand}><Text style={styles.brandText}>{brand}</Text></View>)}
      </ScrollView>
    </View>
    <View style={styles.section}>
      <View style={styles.dealsHeading}><SectionHeader title="Deals of the day" /><View style={styles.timer}><Clock3 size={14} color={colors.primary} /><Text style={styles.timerText}>08:14:26</Text></View></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productRow}>
        {products.slice(2).map(p => <ProductCard key={p.id} variant="deal" product={p} isFavorite={favorites.has(p.id)} onFavorite={() => toggleFavorite(p.id)} onAdd={onAdd} onProduct={onProduct} />)}
      </ScrollView>
    </View>
    <View style={styles.section}><SectionHeader title="Shop by collection" />
      <View style={styles.collections}><Collection title="New Arrivals" subtitle="Fresh products every week." image={headphones} /><Collection title="Best Sellers" subtitle="Our most popular picks." image={trophy} /></View>
    </View>
    <View style={styles.section}><SectionHeader title="Why Selectify" />
      <View style={styles.benefits}><Benefit icon={Truck} title="Fast delivery" subtitle="2–5 business days" /><Benefit icon={ShieldCheck} title="Secure payments" subtitle="Your data is safe" /><Benefit icon={Undo2} title="Easy returns" subtitle="30-day return" /></View>
    </View>
    <View style={[styles.section, styles.subscribe]}><View style={styles.mailIcon}><Mail size={21} color={colors.white} /></View>
      <View style={styles.subscribeCopy}><Text style={styles.subscribeTitle}>Stay in the loop</Text><Text style={styles.subscribeText}>New deals and arrivals, delivered.</Text></View>
      <Pressable style={styles.subscribeButton}><Text style={styles.subscribeButtonText}>Join</Text></Pressable>
    </View>
  </Screen>;
}
function Collection({ title, subtitle, image }: { title: string; subtitle: string; image: number }) {
  return <Pressable style={styles.collection}><View style={styles.collectionCopy}><Text style={styles.collectionTitle}>{title}</Text><Text style={styles.collectionSubtitle}>{subtitle}</Text></View><Image source={image} resizeMode="contain" style={styles.collectionImage} /></Pressable>;
}
function Benefit({ icon: Icon, title, subtitle }: { icon: typeof Truck; title: string; subtitle: string }) {
  return <View style={styles.benefit}><Icon size={22} color={colors.primary} /><Text style={styles.benefitTitle}>{title}</Text><Text style={styles.benefitSubtitle}>{subtitle}</Text></View>;
}
const styles = StyleSheet.create({
  section: { marginHorizontal: layout.contentPadding, marginTop: spacing.lg },
  categories: { paddingHorizontal: layout.contentPadding, paddingTop: spacing.lg, gap: spacing.md },
  productRow: { paddingTop: spacing.md, paddingBottom: 3, gap: spacing.md }, brands: { gap: spacing.sm, paddingTop: spacing.md },
  brand: { width: 92, height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  brandText: { color: colors.ink, fontFamily: type.bold, fontWeight: '800', fontSize: 13 },
  dealsHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timer: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primarySoft, paddingHorizontal: 9, paddingVertical: 6, borderRadius: radius.pill },
  timerText: { color: colors.primary, fontSize: 11, fontWeight: '800' },
  collections: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  collection: { flex: 1, height: 104, borderRadius: radius.lg, backgroundColor: colors.lavender, overflow: 'hidden', padding: spacing.md },
  collectionCopy: { width: '68%', zIndex: 1 }, collectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  collectionSubtitle: { color: colors.body, fontSize: 10, lineHeight: 14, marginTop: 4 },
  collectionImage: { position: 'absolute', width: 105, height: 80, right: -10, bottom: -2 },
  benefits: { flexDirection: 'row', marginTop: spacing.md, paddingVertical: spacing.lg, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border },
  benefit: { flex: 1, alignItems: 'center', paddingHorizontal: 4 }, benefitTitle: { color: colors.ink, fontSize: 10, fontWeight: '800', marginTop: 6, textAlign: 'center' },
  benefitSubtitle: { color: colors.muted, fontSize: 8, marginTop: 2, textAlign: 'center' },
  subscribe: { minHeight: 82, marginBottom: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primaryDark, flexDirection: 'row', alignItems: 'center', padding: spacing.lg },
  mailIcon: { width: 42, height: 42, borderRadius: radius.md, borderWidth: 1, borderColor: 'rgba(255,255,255,.25)', alignItems: 'center', justifyContent: 'center' },
  subscribeCopy: { marginLeft: spacing.md, flex: 1 }, subscribeTitle: { color: colors.white, fontSize: 16, fontWeight: '800' },
  subscribeText: { color: '#D9D1FF', fontSize: 10, marginTop: 2 }, subscribeButton: { backgroundColor: colors.white, paddingHorizontal: 16, paddingVertical: 9, borderRadius: radius.pill },
  subscribeButtonText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
});
