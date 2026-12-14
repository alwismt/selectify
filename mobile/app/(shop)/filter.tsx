import { Check } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AccountHeader } from '@/account/components/AccountHeader';
import {
  Chip,
  DiscoveryScreen,
  DiscoveryTitle,
} from '@/discovery/components/DiscoveryPrimitives';
import { useCatalog } from '@/api/CatalogContext';
import { colors, radius, spacing } from '@/theme';

export default function FilterRoute() {
  const { products } = useCatalog();
  const [brands, setBrands] = useState<string[]>(['Selectify']);
  const [rating, setRating] = useState('4+');
  const [sort, setSort] = useState('Popular');

  const toggle = (brand: string) =>
    setBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand],
    );
  const reset = () => {
    setBrands([]);
    setRating('All');
    setSort('Popular');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <DiscoveryScreen>
        <View style={styles.heading}>
          <DiscoveryTitle title="Filter & Sort" subtitle="Refine your search results." />
          <Pressable onPress={reset}>
            <Text style={styles.reset}>Reset all</Text>
          </Pressable>
        </View>
        <Section title="Price range">
          <Text style={styles.price}>€20 — €250</Text>
          <View style={styles.track}>
            <View style={styles.fill} />
            <View style={[styles.thumb, { left: '12%' }]} />
            <View style={[styles.thumb, { right: '12%' }]} />
          </View>
          <View style={styles.priceLabels}>
            <Text style={styles.muted}>€0</Text>
            <Text style={styles.muted}>€500+</Text>
          </View>
        </Section>
        <Section title="Brands">
          {['Selectify', 'Sony', 'JBL', 'Samsung', 'Apple'].map((brand) => (
            <Pressable key={brand} onPress={() => toggle(brand)} style={styles.option}>
              <View style={[styles.checkbox, brands.includes(brand) && styles.checked]}>
                {brands.includes(brand) && <Check size={13} color={colors.white} />}
              </View>
              <Text style={styles.optionText}>{brand}</Text>
              <Text style={styles.muted}>{12 + brand.length}</Text>
            </Pressable>
          ))}
        </Section>
        <Section title="Customer rating">
          <View style={styles.chips}>
            {['All', '3+', '4+', '4.5+'].map((item) => (
              <Chip
                key={item}
                label={`${item}${item === 'All' ? '' : ' stars'}`}
                selected={rating === item}
                onPress={() => setRating(item)}
              />
            ))}
          </View>
        </Section>
        <Section title="Sort by">
          {['Popular', 'Newest', 'Price: Low to High', 'Price: High to Low'].map((item) => (
            <Pressable key={item} onPress={() => setSort(item)} style={styles.option}>
              <View style={[styles.radio, sort === item && styles.radioActive]} />
              <Text style={styles.optionText}>{item}</Text>
            </Pressable>
          ))}
        </Section>
        <Text style={styles.note}>
          Server-side filters are not available. Applying returns the currently loaded product list
          ({products.length}).
        </Text>
        <Pressable
          onPress={() => router.push('/(shop)/listing')}
          style={styles.apply}
        >
          <Text style={styles.applyText}>Show {products.length} products</Text>
        </Pressable>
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
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reset: { color: colors.primary, fontSize: 11, fontWeight: '800' },
  section: {
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  price: { color: colors.primary, fontSize: 14, fontWeight: '800' },
  track: {
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginTop: spacing.xl,
  },
  fill: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    height: 5,
    backgroundColor: colors.primary,
  },
  thumb: {
    position: 'absolute',
    top: -7,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: colors.white,
    borderWidth: 5,
    borderColor: colors.primary,
  },
  priceLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  option: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  optionText: { flex: 1, color: colors.ink, fontSize: 12 },
  muted: { color: colors.muted, fontSize: 10 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: colors.primary, borderColor: colors.primary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.border,
  },
  radioActive: { borderWidth: 5, borderColor: colors.primary },
  note: { color: colors.muted, fontSize: 11, marginTop: spacing.lg, lineHeight: 16 },
  apply: {
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  applyText: { color: colors.white, fontSize: 14, fontWeight: '800' },
});
