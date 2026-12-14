import { ArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '../../components/Logo';
import { colors, spacing } from '../../theme';

export function AccountHeader({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top, minHeight: 64 + insets.top }]}>
      <Pressable onPress={onBack} style={styles.back} accessibilityLabel="Go back">
        <ArrowLeft size={21} color={colors.ink} />
      </Pressable>
      <Logo compact />
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: { width: 38, height: 42, alignItems: 'flex-start', justifyContent: 'center' },
  spacer: { width: 38 },
});
