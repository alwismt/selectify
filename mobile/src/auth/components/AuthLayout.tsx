import type { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { authTheme } from '../theme';

interface AuthLayoutProps extends PropsWithChildren {
  centered?: boolean;
}

export function AuthLayout({ children, centered = false }: AuthLayoutProps) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.root}
        contentContainerStyle={[
          styles.content,
          centered && styles.centered,
          { paddingBottom: authTheme.spacing.xxl + insets.bottom },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, minHeight: 0, backgroundColor: authTheme.colors.white },
  content: {
    flexGrow: 1,
    paddingHorizontal: authTheme.contentPadding,
    paddingBottom: authTheme.spacing.xxl,
  },
  centered: { justifyContent: 'center' },
  inner: { width: '100%', maxWidth: 430, alignSelf: 'center' },
});
