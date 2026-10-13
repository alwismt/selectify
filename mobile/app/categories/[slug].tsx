import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

export default function CategoryListingPlaceholder() {
  const params = useLocalSearchParams<{ slug?: string; name?: string }>();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: params.name ?? 'Category' }} />
      <Text style={styles.title}>{params.name ?? params.slug}</Text>
      <Text style={styles.copy}>
        Product listing for this category will use shared category filters once
        the shop listing API is connected on mobile.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    ...theme.typography.sectionTitle,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
  },
  copy: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});
