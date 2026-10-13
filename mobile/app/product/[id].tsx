import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '@/theme';

export default function ProductDetailsPlaceholder() {
  const params = useLocalSearchParams<{ id?: string; slug?: string }>();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Product' }} />
      <Text style={styles.title}>Product details</Text>
      <Text style={styles.copy}>
        Product #{params.id}
        {params.slug ? ` (${params.slug})` : ''} — option selection and full
        details screen will reuse shared product/variant APIs.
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
