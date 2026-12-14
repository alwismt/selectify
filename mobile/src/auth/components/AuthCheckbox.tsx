import { Check } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { authTheme } from '../theme';

export function AuthCheckbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <Pressable onPress={() => onChange(!checked)} style={styles.row}>
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Check size={13} color={authTheme.colors.white} strokeWidth={3} />}
      </View>
      {typeof children === 'string'
        ? <Text style={styles.label}>{children}</Text>
        : <View style={styles.content}>{children}</View>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: authTheme.spacing.sm },
  box: {
    width: 19,
    height: 19,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: authTheme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  boxChecked: { borderColor: authTheme.colors.primary, backgroundColor: authTheme.colors.primary },
  label: { color: authTheme.colors.ink, fontSize: 12, lineHeight: 20 },
  content: { flex: 1 },
});
