import type { ApiCategory } from '@selectify/shared';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCategories } from '@/hooks/useCategories';
import { theme } from '@/theme';

export default function CategoriesScreen() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useCategories();

  const openCategory = (item: ApiCategory) => {
    router.push({
      pathname: '/categories/[slug]',
      params: { slug: item.slug, name: item.name },
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Categories</Text>
      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
      ) : isError ? (
        <Pressable onPress={() => void refetch()} style={styles.state}>
          <Text style={styles.stateText}>Couldn’t load. Tap to retry.</Text>
        </Pressable>
      ) : (
        <FlatList
          data={data ?? []}
          keyExtractor={(item) => String(item.categoryId)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.stateText}>No categories yet.</Text>
          }
          renderItem={({ item }) => (
            <Pressable style={styles.row} onPress={() => openCategory(item)}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  heading: {
    ...theme.typography.title,
    color: theme.colors.navy,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  list: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.gray2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    fontWeight: '700',
    color: theme.colors.primary,
  },
  name: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.navy,
  },
  chevron: {
    fontSize: 22,
    color: theme.colors.muted,
  },
  loader: {
    marginTop: theme.spacing.xl,
  },
  state: {
    padding: theme.spacing.md,
  },
  stateText: {
    color: theme.colors.muted,
    fontSize: 14,
  },
});
