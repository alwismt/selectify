import { ArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Logo } from '../../components/Logo';
import { authTheme } from '../theme';

interface AuthHeaderProps {
  onBack?: () => void;
  onSkip?: () => void;
}

export function AuthHeader({ onBack, onSkip }: AuthHeaderProps) {
  return (
    <View style={styles.header}>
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
          <Pressable onPress={onSkip} hitSlop={10}>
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
  skip: { minWidth: 34, color: authTheme.colors.primary, fontSize: 13, fontWeight: '800' },
});
