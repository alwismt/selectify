import {
  BadgePercent,
  CircleHelp,
  Heart,
  Home,
  Layers3,
  LogOut,
  Settings,
  Sparkles,
  Store,
  UserRound,
  X,
} from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { LucideIcon } from 'lucide-react-native';
import type { TabName } from '../types';
import { colors, radius, spacing, type } from '../theme';
import { Logo } from './Logo';

export type MenuDrawerRoute = TabName | 'Settings' | 'Support' | 'Deals' | 'NewArrivals' | 'TopBrands';

type DrawerItem = {
  label: string;
  icon: LucideIcon;
  target?: MenuDrawerRoute;
};

const primary: DrawerItem[] = [
  { label: 'Home', icon: Home, target: 'Home' },
  { label: 'Categories', icon: Layers3, target: 'Categories' },
  { label: 'Wishlist', icon: Heart, target: 'Wishlist' },
  { label: 'Profile', icon: UserRound, target: 'Profile' },
];
const shop: DrawerItem[] = [
  { label: 'Deals & Offers', icon: BadgePercent, target: 'Deals' },
  { label: 'New Arrivals', icon: Sparkles, target: 'NewArrivals' },
  { label: 'Top Brands', icon: Store, target: 'TopBrands' },
];
const support: DrawerItem[] = [
  { label: 'Help & Support', icon: CircleHelp, target: 'Support' },
  { label: 'Settings', icon: Settings, target: 'Settings' },
];

export function MenuDrawer({
  visible,
  active,
  onClose,
  onNavigate,
  onLogout,
  accountName,
  accountEmail,
  initials,
}: {
  visible: boolean;
  active: TabName;
  onClose: () => void;
  onNavigate: (route: MenuDrawerRoute) => void;
  onLogout: () => void;
  accountName: string;
  accountEmail: string;
  initials: string;
}) {
  const slide = useRef(new Animated.Value(-320)).current;
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (visible) {
      slide.setValue(-320);
      Animated.spring(slide, {
        toValue: 0,
        useNativeDriver: true,
        damping: 22,
        stiffness: 230,
      }).start();
    }
  }, [slide, visible]);

  const renderItems = (items: DrawerItem[]) =>
    items.map(({ label, icon: Icon, target }) => {
      const selected = target === active;
      return (
        <Pressable
          key={label}
          onPress={() => target && onNavigate(target)}
          style={[styles.item, selected && styles.itemSelected]}
        >
          <Icon size={20} color={selected ? colors.primary : colors.ink} />
          <Text style={[styles.itemText, selected && styles.itemTextSelected]}>{label}</Text>
        </Pressable>
      );
    });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <Animated.View
          style={[
            styles.drawer,
            {
              transform: [{ translateX: slide }],
              paddingTop: Math.max(insets.top, 48),
              paddingBottom: Math.max(insets.bottom, 28),
            },
          ]}
        >
          <View style={styles.top}>
            <Logo />
            <Pressable onPress={onClose} style={styles.close}>
              <X size={22} color={colors.ink} />
            </Pressable>
          </View>
          <View style={styles.account}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View>
              <Text style={styles.accountName}>{accountName}</Text>
              <Text style={styles.accountEmail}>{accountEmail}</Text>
            </View>
          </View>
          <View style={styles.group}>{renderItems(primary)}</View>
          <View style={styles.divider} />
          <View style={styles.group}>{renderItems(shop)}</View>
          <View style={styles.divider} />
          <View style={styles.group}>{renderItems(support)}</View>
          <View style={styles.divider} />
          <Pressable
            onPress={() => {
              onClose();
              onLogout();
            }}
            style={styles.item}
          >
            <LogOut size={20} color={colors.ink} />
            <Text style={styles.itemText}>Logout</Text>
          </Pressable>
          <Text style={styles.version}>Selectify · Version 1.0</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(17,17,40,.38)' },
  drawer: {
    width: '83%',
    maxWidth: 340,
    height: '100%',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  close: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  account: {
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.lavender,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontWeight: '800', fontSize: 14 },
  accountName: { color: colors.ink, fontFamily: type.bold, fontWeight: '800', fontSize: 15 },
  accountEmail: { color: colors.body, fontSize: 11, marginTop: 2 },
  group: { gap: 3 },
  item: {
    height: 48,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  itemSelected: { backgroundColor: colors.primarySoft },
  itemText: { color: colors.ink, fontFamily: type.medium, fontSize: 14, fontWeight: '600' },
  itemTextSelected: { color: colors.primary, fontWeight: '800' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  version: { color: colors.muted, fontSize: 10, marginTop: 'auto' },
});
