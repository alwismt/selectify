import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { FEATURED_BRANDS, type FeaturedBrand } from '@/constants/brands';
import { theme } from '@/theme';
import { SectionHeader } from './SectionHeader';

function BrandCard({ brand }: { brand: FeaturedBrand }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{brand.name}</Text>
    </View>
  );
}

export function FeaturedBrands() {
  const router = useRouter();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Featured Brands"
        onViewAll={() => router.push('/(tabs)/more')}
      />
      <FlatList
        horizontal
        data={FEATURED_BRANDS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BrandCard brand={item} />}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.xl,
  },
  list: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  card: {
    width: 110,
    height: 72,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.sm,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.navy,
    textAlign: 'center',
  },
});
