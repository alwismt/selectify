import { Sparkles } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, type } from '../theme';

export function Logo({ compact = false }: { compact?: boolean }) {
  return <View style={styles.wrap}>
    <View style={[styles.mark, compact && styles.markCompact]}><Sparkles size={compact ? 15 : 18} color={colors.white} strokeWidth={2.8} /></View>
      <Text style={[styles.text, compact && styles.textCompact]}>Selectify</Text>
  </View>;
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0 },
  mark: { width: 34, height: 34, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, transform: [{ rotate: '-9deg' }] },
  markCompact: { width: 29, height: 29, borderRadius: 10 },
  text: { minWidth: 94, color: colors.ink, fontFamily: type.bold, fontSize: 23, fontWeight: '800', letterSpacing: -0.8, flexShrink: 0 },
  textCompact: { fontSize: 21 },
});
