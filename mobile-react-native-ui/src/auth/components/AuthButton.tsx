import type { PropsWithChildren } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { authTheme } from '../theme';

interface AuthButtonProps extends PropsWithChildren {
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
}

export function AuthButton({
  children,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
}: AuthButtonProps) {
  const secondary = variant === 'secondary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondary : styles.primary,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading
        ? <ActivityIndicator color={secondary ? authTheme.colors.primary : authTheme.colors.white} />
        : typeof children === 'string'
          ? <Text style={[styles.label, secondary && styles.secondaryLabel]}>{children}</Text>
          : children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    minHeight: 50,
    borderRadius: authTheme.radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: authTheme.spacing.lg,
  },
  primary: { backgroundColor: authTheme.colors.primary },
  secondary: { backgroundColor: authTheme.colors.primarySoft },
  pressed: { opacity: 0.86 },
  disabled: { opacity: 0.55 },
  label: { color: authTheme.colors.white, fontSize: 14, fontWeight: '800' },
  secondaryLabel: { color: authTheme.colors.primary },
});
