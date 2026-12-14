import { StyleSheet, Text, View } from 'react-native';
import { authTheme } from '../theme';

export function AuthTitle({
  title,
  description,
  centered = false,
}: {
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <View style={centered && styles.centered}>
      <Text style={[styles.title, centered && styles.centeredText]}>{title}</Text>
      <Text style={[styles.description, centered && styles.centeredText]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: 'center' },
  centeredText: { textAlign: 'center' },
  title: {
    color: authTheme.colors.ink,
    fontFamily: authTheme.type.bold,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  description: {
    color: authTheme.colors.body,
    fontSize: 14,
    lineHeight: 20,
    marginTop: authTheme.spacing.xs,
  },
});
