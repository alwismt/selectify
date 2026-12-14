import { router } from 'expo-router';
import {
  Bell,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Heart,
  Info,
  LogOut,
  MapPin,
  Package,
  Settings,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { useCart } from '@/api/CartContext';
import { AppHeader } from '@/components/AppHeader';
import { Screen } from '@/components/Screen';
import { colors, layout, radius, shadow, spacing, type } from '@/theme';

const first: Array<{ label: string; icon: LucideIcon; href?: string; alert?: boolean }> = [
  { label: 'My Orders', icon: Package, href: '/(shop)/orders' },
  { label: 'My Addresses', icon: MapPin, href: '/(shop)/addresses' },
  { label: 'Payment Methods', icon: CreditCard, href: '/(shop)/payments' },
  { label: 'Wishlist', icon: Heart, href: '/(shop)/(tabs)/wishlist' },
  { label: 'Notifications', icon: Bell, alert: true },
];
const second: Array<{ label: string; icon: LucideIcon; href?: string }> = [
  { label: 'Account Settings', icon: Settings, href: '/(shop)/settings' },
  { label: 'Help & Support', icon: CircleHelp, href: '/(shop)/support' },
  { label: 'About Selectify', icon: Info },
];

export default function ProfileTab() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const initials =
    `${user?.first_name?.[0] ?? ''}${user?.last_name?.[0] ?? ''}`.toUpperCase() || '?';

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader cartCount={itemCount} onCart={() => router.push('/(shop)/cart')} />
      <Screen>
        <View style={styles.heading}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>Manage your account and preferences.</Text>
        </View>
        <Pressable style={styles.user}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.userCopy}>
            <Text style={styles.userName}>
              {user?.first_name} {user?.last_name}
            </Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
          <ChevronRight size={20} color={colors.body} />
        </Pressable>
        <Group items={first} />
        <Group items={second} />
        <Pressable
          onPress={async () => {
            await logout();
            router.replace('/(auth)/welcome');
          }}
          style={styles.logout}
        >
          <LogOut size={20} color={colors.primary} />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </Screen>
    </View>
  );
}

function Group({
  items,
}: {
  items: Array<{ label: string; icon: LucideIcon; href?: string; alert?: boolean }>;
}) {
  return (
    <View style={styles.group}>
      {items.map(({ label, icon: Icon, href, alert }, index) => (
        <Pressable
          key={label}
          onPress={() => href && router.push(href as never)}
          style={[styles.row, index < items.length - 1 && styles.rowBorder]}
        >
          <View style={styles.rowIcon}>
            <Icon size={19} color={colors.ink} />
          </View>
          <Text style={styles.rowText}>{label}</Text>
          {alert ? <View style={styles.alert} /> : null}
          <ChevronRight size={18} color={colors.body} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl },
  title: {
    color: colors.ink,
    fontFamily: type.bold,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 },
  user: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.lavender,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontSize: 16, fontWeight: '800' },
  userCopy: { flex: 1, marginLeft: spacing.md },
  userName: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  email: { color: colors.body, fontSize: 12, marginTop: 3 },
  group: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    overflow: 'hidden',
    ...shadow.card,
  },
  row: {
    height: 54,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: { width: 34 },
  rowText: { flex: 1, color: colors.ink, fontSize: 13, fontWeight: '600' },
  alert: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginRight: spacing.md,
  },
  logout: {
    marginHorizontal: layout.contentPadding,
    marginTop: spacing.xl,
    height: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  logoutText: { color: colors.primary, fontSize: 14, fontWeight: '800' },
});
