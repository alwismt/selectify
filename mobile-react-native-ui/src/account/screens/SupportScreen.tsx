import { CreditCard, Headphones, LockKeyhole, MessageCircle, PackageSearch, RotateCcw, Search, Truck } from 'lucide-react-native';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { AccountCard, MenuRow, PrimaryButton } from '../components/AccountPrimitives';
import { AccountScreen } from '../components/AccountScreen';

export function SupportScreen() {
  return (
    <AccountScreen title="Help & Support">
      <View style={styles.search}><Search size={19} color={colors.body} /><TextInput placeholder="Search for help..." placeholderTextColor={colors.body} style={styles.searchInput} /></View>
      <View style={styles.contact}><View style={styles.contactIcon}><Headphones size={25} color={colors.primary} /></View><View style={styles.contactCopy}><Text style={styles.contactTitle}>Contact Support</Text><Text style={styles.contactText}>Get help from our team</Text></View><Text style={styles.chevron}>›</Text></View>
      <Text style={styles.sectionTitle}>Popular Topics</Text>
      <AccountCard>
        <MenuRow icon={PackageSearch} label="Track My Order" />
        <MenuRow icon={RotateCcw} label="Returns & Refunds" />
        <MenuRow icon={CreditCard} label="Payments & Billing" />
        <MenuRow icon={LockKeyhole} label="Account & Security" />
        <MenuRow icon={Truck} label="Shipping & Delivery" last />
      </AccountCard>
      <View style={styles.help}><View style={styles.helpTop}><View style={styles.helpIcon}><MessageCircle size={24} color={colors.primary} /></View><View style={styles.contactCopy}><Text style={styles.contactTitle}>Still need help?</Text><Text style={styles.contactText}>Send us a message and we'll get back to you soon.</Text></View></View><View style={styles.helpButton}><PrimaryButton onPress={() => undefined}>Contact Us →</PrimaryButton></View></View>
    </AccountScreen>
  );
}

const styles = StyleSheet.create({
  search: { height: 48, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.lavender, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  searchInput: { flex: 1, color: colors.ink, fontSize: 13 },
  contact: { marginTop: spacing.md, minHeight: 72, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.lavender, flexDirection: 'row', alignItems: 'center' },
  contactIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white },
  contactCopy: { flex: 1, marginLeft: spacing.md },
  contactTitle: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  contactText: { color: colors.body, fontSize: 10, lineHeight: 14, marginTop: 2 },
  chevron: { color: colors.ink, fontSize: 25 },
  sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: '800', marginTop: spacing.lg, marginBottom: spacing.sm },
  help: { marginTop: spacing.lg, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.lavender },
  helpTop: { flexDirection: 'row', alignItems: 'center' },
  helpIcon: { width: 42, height: 42, borderRadius: radius.md, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  helpButton: { marginTop: spacing.md, alignSelf: 'center', width: 165 },
});
