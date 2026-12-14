import { ArrowRight } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, type } from '../theme';

export function SectionHeader({ title, onPress }: { title: string; onPress?: () => void }) {
  return <View style={styles.wrap}><Text style={styles.title}>{title}</Text>
    {onPress && <Pressable onPress={onPress} style={styles.link}><Text style={styles.linkText}>See all</Text><ArrowRight size={17} color={colors.primary} /></Pressable>}
  </View>;
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5 },
  linkText: { color: colors.primary, fontFamily: type.bold, fontWeight: '700', fontSize: 14 },
});
