import { Pressable, StyleSheet, Text, View } from 'react-native';
import { authTheme } from '../theme';

export function AuthFooter({
  prompt,
  action,
  onPress,
}: {
  prompt: string;
  action: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.prompt}>{prompt}</Text>
      <Pressable onPress={onPress} hitSlop={8}>
        <Text style={styles.action}>{action}</Text>
      </Pressable>
    </View>
  );
}

export function OrDivider() {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.line} />
      <Text style={styles.or}>Or continue with</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  prompt: { color: authTheme.colors.body, fontSize: 12 },
  action: { color: authTheme.colors.primary, fontSize: 12, fontWeight: '800' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: authTheme.spacing.md },
  line: { flex: 1, height: 1, backgroundColor: authTheme.colors.border },
  or: { color: authTheme.colors.body, fontSize: 11 },
});
