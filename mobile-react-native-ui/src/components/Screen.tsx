import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { layout } from '../theme';

export function Screen({ children }: PropsWithChildren) {
  return <ScrollView style={styles.flex} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
}
const styles = StyleSheet.create({
  flex: { flex: 1, minHeight: 0 },
  content: { paddingBottom: layout.tabBarHeight + 24 },
});
