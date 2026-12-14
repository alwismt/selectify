import { Bell, ShoppingCart } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';
import { Logo } from './Logo';

export function AppHeader({ cartCount, onCart }: { cartCount: number; onCart: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { paddingTop: insets.top, minHeight: 64 + insets.top }]}>
      <Logo compact />
      <View style={styles.actions}>
        <Pressable style={styles.iconButton} accessibilityLabel="Notifications">
          <Bell size={21} color={colors.ink} />
          <View style={styles.dot} />
        </Pressable>
        <Pressable onPress={onCart} style={styles.iconButton} accessibilityLabel={`${cartCount} items in cart`}>
          <ShoppingCart size={22} color={colors.ink} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    minHeight: 64,
    flexShrink: 0,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actions: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 5 },
  iconButton: { width: 38, height: 40, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', right: 7, top: 7, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.white },
  badge: { position: 'absolute', right: 1, top: 1, minWidth: 18, height: 18, paddingHorizontal: 4, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '800' },
});
