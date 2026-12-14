import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, layout, spacing, type } from '../../theme';

export function AccountScreen({
  title,
  subtitle,
  children,
}: PropsWithChildren<{ title: string; subtitle?: string }>) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.heading}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, minHeight: 0, backgroundColor: colors.white },
  content: { flexGrow: 1, paddingHorizontal: layout.contentPadding, paddingBottom: layout.tabBarHeight + spacing.xxl },
  heading: { marginTop: spacing.lg, marginBottom: spacing.lg },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 27, fontWeight: '800', letterSpacing: -0.7 },
  subtitle: { color: colors.body, fontSize: 12, marginTop: spacing.xs },
});
