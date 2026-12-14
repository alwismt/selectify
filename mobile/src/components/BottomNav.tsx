import { Heart, Home, Layers3, Menu } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { TabName } from '../types';
import { colors, layout, type } from '../theme';

const items = [
  { label: 'Home' as const, icon: Home },
  { label: 'Categories' as const, icon: Layers3 },
  { label: 'Wishlist' as const, icon: Heart },
  { label: 'Menu' as const, icon: Menu },
];

interface BottomNavProps {
  active: TabName;
  menuOpen: boolean;
  onChange: (tab: Exclude<TabName, 'Profile'>) => void;
  onMenu: () => void;
}

export function BottomNav({ active, menuOpen, onChange, onMenu }: BottomNavProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { height: layout.tabBarHeight + insets.bottom, paddingBottom: 8 + insets.bottom }]}>
      {items.map(({ label, icon: Icon }) => {
        const selected = label === 'Menu' ? menuOpen || active === 'Profile' : label === active;
        const handlePress = () => (label === 'Menu' ? onMenu() : onChange(label));
        return (
          <Pressable
            key={label}
            onPress={handlePress}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
          >
            <View style={[styles.iconWrap, selected && styles.iconWrapActive]}>
              <Icon
                size={21}
                color={selected ? colors.primary : colors.ink}
                fill={selected && label === 'Wishlist' ? colors.primary : 'transparent'}
              />
            </View>
            <Text numberOfLines={1} style={[styles.label, selected && styles.labelActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    paddingTop: 7,
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 10,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  iconWrap: {
    width: 34,
    height: 29,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: { backgroundColor: colors.primarySoft },
  label: { color: colors.ink, fontFamily: type.medium, fontSize: 10, fontWeight: '600' },
  labelActive: { color: colors.primary, fontWeight: '800' },
});
