import { Search, SlidersHorizontal } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing, type } from '../theme';

export function SearchBar({
  value,
  onChangeText,
  showFilter = false,
  onFilterPress,
  onSubmitEditing,
}: {
  value?: string;
  onChangeText?: (value: string) => void;
  showFilter?: boolean;
  onFilterPress?: () => void;
  onSubmitEditing?: () => void;
}) {
  return (
    <View style={styles.wrap}>
      <Search size={20} color={colors.body} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        returnKeyType="search"
        placeholder="Search products, brands, categories..."
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
      {showFilter && (
        <Pressable onPress={onFilterPress} hitSlop={8}>
          <SlidersHorizontal size={19} color={colors.primary} />
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { height: 48, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: '#FAF9FD', flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md },
  input: { flex: 1, color: colors.ink, fontFamily: type.regular, fontSize: 14 },
});
