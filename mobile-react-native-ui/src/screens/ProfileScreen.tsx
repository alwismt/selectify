import { Bell, ChevronRight, CircleHelp, CreditCard, Heart, Info, LogOut, MapPin, Package, Settings } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import type { AccountRoute } from '../account/types';
import { colors, layout, radius, shadow, spacing, type } from '../theme';

const first = [
  { label: 'My Orders', icon: Package, target: 'Orders' as const }, { label: 'My Addresses', icon: MapPin, target: 'Addresses' as const },
  { label: 'Payment Methods', icon: CreditCard, target: 'Payments' as const }, { label: 'Wishlist', icon: Heart, target: 'Wishlist' as const },
  { label: 'Notifications', icon: Bell, alert: true },
];
const second = [{ label: 'Account Settings', icon: Settings, target: 'Settings' as const }, { label: 'Help & Support', icon: CircleHelp, target: 'Support' as const }, { label: 'About Selectify', icon: Info }];

export function ProfileScreen({ onNavigate, onWishlist, onLogout }: { onNavigate: (route: AccountRoute) => void; onWishlist: () => void; onLogout: () => void }) {
  return <Screen>
    <View style={styles.heading}><Text style={styles.title}>My Profile</Text><Text style={styles.subtitle}>Manage your account and preferences.</Text></View>
    <Pressable style={styles.user}><View style={styles.avatar}><Text style={styles.avatarText}>JV</Text></View>
      <View style={styles.userCopy}><Text style={styles.userName}>Jonas V.</Text><Text style={styles.email}>jonas@selectify.com</Text></View><ChevronRight size={20} color={colors.body} />
    </Pressable>
    <ProfileGroup items={first} onNavigate={onNavigate} onWishlist={onWishlist} /><ProfileGroup items={second} onNavigate={onNavigate} onWishlist={onWishlist} />
    <Pressable onPress={onLogout} style={styles.logout}><LogOut size={20} color={colors.primary} /><Text style={styles.logoutText}>Log Out</Text></Pressable>
  </Screen>;
}
function ProfileGroup({ items, onNavigate, onWishlist }: { items: Array<{ label: string; icon: LucideIcon; alert?: boolean; target?: AccountRoute | 'Wishlist' }>; onNavigate: (route: AccountRoute) => void; onWishlist: () => void }) {
  return <View style={styles.group}>{items.map(({ label, icon: Icon, alert, target }, index) =>
    <Pressable key={label} onPress={() => target === 'Wishlist' ? onWishlist() : target ? onNavigate(target) : undefined} style={[styles.row, index < items.length - 1 && styles.rowBorder]}>
      <View style={styles.rowIcon}><Icon size={19} color={colors.ink} /></View><Text style={styles.rowText}>{label}</Text>
      {alert && <View style={styles.alert} />}<ChevronRight size={18} color={colors.body} />
    </Pressable>)}
  </View>;
}
const styles = StyleSheet.create({
  heading: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.body, fontSize: 13, marginTop: 3 },
  user: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.white, fontSize: 16, fontWeight: '800' }, userCopy: { flex: 1, marginLeft: spacing.md },
  userName: { color: colors.ink, fontSize: 16, fontWeight: '800' }, email: { color: colors.body, fontSize: 12, marginTop: 3 },
  group: { marginHorizontal: layout.contentPadding, marginTop: spacing.lg, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, overflow: 'hidden', ...shadow.card },
  row: { height: 54, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center' }, rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: { width: 34 }, rowText: { flex: 1, color: colors.ink, fontSize: 13, fontWeight: '600' },
  alert: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.primary, marginRight: spacing.md },
  logout: { marginHorizontal: layout.contentPadding, marginTop: spacing.xl, height: 50, borderRadius: radius.lg, backgroundColor: colors.primarySoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  logoutText: { color: colors.primary, fontSize: 14, fontWeight: '800' },
});
