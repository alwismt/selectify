import { ArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '../../components/Logo';
import { authTheme } from '../theme';

interface AuthHeaderProps {
  onBack?: () => void;
  onSkip?: () => void;
}

export function AuthHeader({ onBack, onSkip }: AuthHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top, minHeight: 66 + insets.top }]}>
      <View style={styles.side}>
        {onBack && (
          <Pressable onPress={onBack} style={styles.iconButton} accessibilityLabel="Go back">
            <ArrowLeft size={21} color={authTheme.colors.ink} />
          </Pressable>
        )}
      </View>
      <Logo compact />
      <View style={[styles.side, styles.sideRight]}>
        {onSkip && (
          <Pressable onPress={onSkip} style={styles.skipButton} hitSlop={12} accessibilityLabel="Skip">
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    minHeight: 66,
    paddingHorizontal: authTheme.contentPadding,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: authTheme.colors.white,
  },
  side: { width: 56, flexShrink: 0, alignItems: 'flex-start' },
  sideRight: { alignItems: 'flex-end' },
  iconButton: { width: 38, height: 38, alignItems: 'flex-start', justifyContent: 'center' },
  skipButton: {
    minWidth: 44,
    minHeight: 44,
    paddingHorizontal: 8,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  skip: { minWidth: 34, color: authTheme.colors.primary, fontSize: 13, fontWeight: '800' },
});
