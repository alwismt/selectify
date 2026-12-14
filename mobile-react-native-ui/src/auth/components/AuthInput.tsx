import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type TextInputProps,
} from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { authTheme } from '../theme';

interface AuthInputProps extends Pick<TextInputProps, 'autoCapitalize' | 'autoComplete' | 'textContentType'> {
  icon: LucideIcon;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: KeyboardTypeOptions;
  secure?: boolean;
}

export function AuthInput({
  icon: Icon,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  secure = false,
  ...inputProps
}: AuthInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.wrap}>
      <Icon size={19} color={authTheme.colors.ink} />
      <TextInput
        {...inputProps}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={authTheme.colors.body}
        keyboardType={keyboardType}
        secureTextEntry={secure && !visible}
        style={styles.input}
      />
      {secure && (
        <Pressable
          onPress={() => setVisible(current => !current)}
          style={styles.eye}
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          {visible
            ? <EyeOff size={18} color={authTheme.colors.body} />
            : <Eye size={18} color={authTheme.colors.body} />}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    minHeight: 52,
    paddingHorizontal: authTheme.spacing.md,
    borderWidth: 1,
    borderColor: authTheme.colors.border,
    borderRadius: authTheme.radius.input,
    backgroundColor: authTheme.colors.input,
    flexDirection: 'row',
    alignItems: 'center',
    gap: authTheme.spacing.md,
  },
  input: {
    flex: 1,
    minWidth: 0,
    color: authTheme.colors.ink,
    fontFamily: authTheme.type.regular,
    fontSize: 14,
  },
  eye: { width: 34, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
});
