import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '../types';
import { colors, radius, spacing, type } from '../theme';

export function CategoryCard({ category, large = false, onPress }: { category: Category; large?: boolean; onPress?: () => void }) {
  return <Pressable onPress={onPress} style={[styles.card, large && styles.cardLarge]}>
    <View style={[styles.imageWrap, large && styles.imageWrapLarge]}><Image source={category.image} style={styles.image} resizeMode="contain" /></View>
    <Text numberOfLines={1} style={[styles.label, large && styles.labelLarge]}>{category.name}</Text>
  </Pressable>;
}
const styles = StyleSheet.create({
  card: { width: 91, minHeight: 104, padding: spacing.sm, borderRadius: radius.lg, backgroundColor: colors.lavender, alignItems: 'center', justifyContent: 'space-between' },
  cardLarge: { width: '48.2%', height: 156, padding: spacing.md },
  imageWrap: { width: 70, height: 70, alignItems: 'center', justifyContent: 'center' },
  imageWrapLarge: { width: '100%', height: 112 },
  image: { width: '100%', height: '100%' },
  label: { color: colors.ink, fontFamily: type.bold, fontWeight: '700', fontSize: 12 },
  labelLarge: { fontSize: 15, marginTop: 2 },
});
