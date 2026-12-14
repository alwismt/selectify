import { ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import dealBag from '../assets/deal-bag.png';
import { colors, radius, spacing, type } from '../theme';

export function DealBanner() {
  return <View style={styles.banner}><View style={styles.copy}>
    <Text style={styles.title}>Summer Deals</Text><Text style={styles.subtitle}>Up to 40% off selected categories.</Text>
    <Pressable style={styles.button}><Text style={styles.buttonText}>Shop now</Text><ArrowRight size={15} color={colors.white} /></Pressable>
  </View><Image source={dealBag} resizeMode="contain" style={styles.image} /></View>;
}
const styles = StyleSheet.create({
  banner: { height: 142, borderRadius: radius.xl, overflow: 'hidden', backgroundColor: colors.lavenderStrong, padding: spacing.xl, flexDirection: 'row' },
  copy: { width: '54%', zIndex: 1 },
  title: { color: colors.ink, fontFamily: type.bold, fontSize: 23, fontWeight: '800' },
  subtitle: { color: colors.body, fontSize: 13, lineHeight: 17, marginTop: 2 },
  button: { marginTop: 10, alignSelf: 'flex-start', borderRadius: radius.pill, backgroundColor: colors.primary, paddingHorizontal: 14, height: 35, flexDirection: 'row', gap: 7, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 12, fontWeight: '700' },
  image: { position: 'absolute', width: 205, height: 122, right: -5, bottom: 0 },
});
