import { useRef } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { authTheme } from '../theme';

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
}

export function OtpInput({ value, onChange, length = 6 }: OtpInputProps) {
  const refs = useRef<Array<TextInput | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? '');

  const updateDigit = (digit: string, index: number) => {
    const normalized = digit.replace(/\D/g, '').slice(-1);
    const next = digits.slice();
    next[index] = normalized;
    onChange(next.join('').slice(0, length));
    if (normalized && index < length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, index) => (
        <TextInput
          key={index}
          ref={ref => { refs.current[index] = ref; }}
          value={digit}
          onChangeText={next => updateDigit(next, index)}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace' && !digit && index > 0) refs.current[index - 1]?.focus();
          }}
          keyboardType="number-pad"
          inputMode="numeric"
          maxLength={1}
          selectTextOnFocus
          style={[styles.input, digit && styles.inputFilled]}
          accessibilityLabel={`Verification digit ${index + 1}`}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 7 },
  input: {
    flex: 1,
    maxWidth: 54,
    height: 56,
    borderWidth: 1,
    borderColor: authTheme.colors.border,
    borderRadius: authTheme.radius.md,
    backgroundColor: authTheme.colors.input,
    color: authTheme.colors.ink,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '800',
  },
  inputFilled: { borderColor: authTheme.colors.primary },
});
