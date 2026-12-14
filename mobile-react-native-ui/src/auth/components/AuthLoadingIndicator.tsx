import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { authTheme } from '../theme';

export function AuthLoadingIndicator() {
  return (
    <View style={styles.wrap} accessibilityLabel="Loading">
      <ActivityIndicator size="small" color={authTheme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
