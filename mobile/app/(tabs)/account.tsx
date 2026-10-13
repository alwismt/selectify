import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/theme';

export default function AccountScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Account</Text>
      <View style={styles.body}>
        <Text style={styles.copy}>
          Sign in to sync your cart and orders. Authentication uses the shared
          AuthService and SecureStore session storage.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  heading: {
    ...theme.typography.title,
    color: theme.colors.navy,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  body: { paddingHorizontal: theme.spacing.md },
  copy: { color: theme.colors.muted, fontSize: 15, lineHeight: 22 },
});
