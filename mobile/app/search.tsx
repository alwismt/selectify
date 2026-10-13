import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string }>();
  const query = typeof params.q === 'string' ? params.q : '';

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Search' }} />
      <Text style={styles.title}>Search results</Text>
      <Text style={styles.copy}>
        {query
          ? `Results for “${query}” will appear here once product search is wired to the shared API.`
          : 'Enter a query from the homepage search bar.'}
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
