import { Search, SlidersHorizontal } from 'lucide-react-native';
import { StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

export function SearchBar({ value, onChangeText, showFilter = false }: { value?: string; onChangeText?: (value: string) => void; showFilter?: boolean }) {
  return <View style={styles.wrap}>
    <Search size={20} color={colors.body} />
    <TextInput value={value} onChangeText={onChangeText} placeholder="Search products, brands, categories..." placeholderTextColor={colors.muted} style={styles.input} />
    {showFilter && <SlidersHorizontal size={19} color={colors.primary} />}
  </View>;
}
const styles = StyleSheet.create({
  wrap: { height: 48, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: '#FAF9FD', flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md },
  input: { flex: 1, color: colors.ink, fontFamily: type.regular, fontSize: 14 },
});
