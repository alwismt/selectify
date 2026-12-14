import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '@/api/CartContext';
import { useCatalog } from '@/api/CatalogContext';
import { AppHeader } from '@/components/AppHeader';
import { CategoryCard } from '@/components/CategoryCard';
import { Screen } from '@/components/Screen';
import { SearchBar } from '@/components/SearchBar';
import { colors, layout, spacing, type } from '@/theme';

export default function CategoriesTab() {
  const { categories, loading, error, refresh } = useCatalog();
  const { itemCount } = useCart();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      categories.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase())),
    [categories, search],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader cartCount={itemCount} onCart={() => router.push('/(shop)/cart')} />
      <Screen>
        <View style={styles.heading}>
          <Text style={styles.title}>Categories</Text>
          <Text style={styles.subtitle}>Find exactly what you’re looking for.</Text>
        </View>
        <View style={styles.search}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            showFilter
            onFilterPress={() => router.push('/(shop)/filter' as never)}
            onSubmitEditing={() =>
              router.push({ pathname: '/(shop)/search-results', params: { q: search } })
            }
          />
        </View>
        {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />}
        {!!error && (
          <Pressable onPress={() => void refresh()}>
            <Text style={styles.error}>{error}</Text>
          </Pressable>
        )}
        <View style={styles.grid}>
          {filtered.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              large
              onPress={() =>
                router.push({
                  pathname: '/(shop)/listing',
                  params: { categoryId: category.id, name: category.name },
                })
              }
            />
          ))}
        </View>
        {!loading && !filtered.length && (
          <Text style={styles.empty}>
            {categories.length ? 'No categories match your search.' : 'No categories available.'}
          </Text>
        )}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl },
  title: {
    color: colors.ink,
    fontFamily: type.bold,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 },
  search: { marginHorizontal: layout.contentPadding, marginTop: spacing.lg },
  grid: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.lg,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  error: { color: colors.red, margin: layout.contentPadding },
  empty: { color: colors.body, margin: layout.contentPadding },
});
