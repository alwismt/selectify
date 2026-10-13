import type { ApiCategory } from '@selectify/shared';
import { useRouter } from 'expo-router';
import { memo, useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useCategories } from '@/hooks/useCategories';
import { theme } from '@/theme';
import { SectionHeader } from './SectionHeader';

function CategoryItem({
  item,
  onPress,
}: {
  item: ApiCategory;
  onPress: (item: ApiCategory) => void;
}) {
  const initial = item.name.trim().charAt(0).toUpperCase() || '?';
  return (
    <Pressable
      style={styles.item}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={item.name}
    >
      <View style={styles.circle}>
        <Text style={styles.initial}>{initial}</Text>
      </View>
      <Text style={styles.label} numberOfLines={2}>
        {item.name}
      </Text>
    </Pressable>
  );
}

const MemoCategoryItem = memo(CategoryItem);

export function CategoryCarousel() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useCategories();

  const onPress = useCallback(
    (item: ApiCategory) => {
      router.push({
        pathname: '/categories/[slug]',
        params: { slug: item.slug, name: item.name },
      });
    },
    [router]
  );

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Browse by Category"
        onViewAll={() => router.push('/categories')}
      />
      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
      ) : isError ? (
        <Pressable onPress={() => void refetch()} style={styles.state}>
          <Text style={styles.stateText}>Couldn’t load categories. Tap to retry.</Text>
        </Pressable>
      ) : !data?.length ? (
        <Text style={styles.state}>No categories yet.</Text>
      ) : (
        <FlatList
          horizontal
          data={data}
          keyExtractor={(item) => String(item.categoryId)}
          renderItem={({ item }) => (
            <MemoCategoryItem item={item} onPress={onPress} />
          )}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.lg,
  },
  list: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
  item: {
    width: 84,
    alignItems: 'center',
  },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.colors.gray2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  initial: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.primary,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: theme.colors.navy,
  },
  loader: {
    marginVertical: theme.spacing.md,
  },
  state: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  stateText: {
    color: theme.colors.muted,
    fontSize: 14,
  },
});
