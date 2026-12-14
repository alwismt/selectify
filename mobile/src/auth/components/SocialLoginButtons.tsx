import { Apple, Facebook } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { SocialProvider } from '../types';
import { authTheme } from '../theme';

const providers: SocialProvider[] = ['Apple', 'Google', 'Facebook'];

export function SocialLoginButtons({ onPress }: { onPress?: (provider: SocialProvider) => void }) {
  return (
    <View style={styles.row}>
      {providers.map(provider => (
        <Pressable
          key={provider}
          onPress={() => onPress?.(provider)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          accessibilityLabel={`Continue with ${provider}`}
        >
          {provider === 'Apple' && <Apple size={22} color={authTheme.colors.ink} fill={authTheme.colors.ink} />}
          {provider === 'Google' && <Text style={styles.google}>G</Text>}
          {provider === 'Facebook' && <Facebook size={23} color="#1877F2" fill="#1877F2" />}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: authTheme.spacing.sm },
  button: {
    flex: 1,
    height: 48,
    borderRadius: authTheme.radius.md,
    borderWidth: 1,
    borderColor: authTheme.colors.border,
    backgroundColor: authTheme.colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: authTheme.colors.primarySoft },
  google: { color: '#4285F4', fontSize: 22, lineHeight: 26, fontWeight: '800' },
});
