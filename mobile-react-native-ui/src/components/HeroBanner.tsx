import { ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import heroProducts from '../assets/hero-products.png';
import { colors, radius, spacing, type } from '../theme';

export function HeroBanner() {
  return <View style={styles.banner}>
    <View style={styles.glow} />
    <View style={styles.copy}>
      <Text style={styles.title}>The smarter{'\n'}way to shop.</Text>
      <Text style={styles.subtitle}>Great products, brands and deals — all in one place.</Text>
      <Pressable style={styles.button}><Text style={styles.buttonText}>Explore deals</Text><ArrowRight size={17} color={colors.primary} /></Pressable>
    </View>
    <Image source={heroProducts} resizeMode="contain" style={styles.products} />
    <View style={styles.dots}><View style={styles.dotActive} /><View style={styles.dot} /><View style={styles.dot} /></View>
  </View>;
}
const styles = StyleSheet.create({
  banner: { height: 220, borderRadius: radius.xl, overflow: 'hidden', backgroundColor: colors.primaryDark, padding: spacing.xl },
  glow: { position: 'absolute', width: 260, height: 260, borderRadius: 130, right: -55, top: -95, backgroundColor: '#6F50FF' },
  copy: { width: '58%', zIndex: 2 },
  title: { color: colors.white, fontFamily: type.bold, fontSize: 30, fontWeight: '800', lineHeight: 32, letterSpacing: -1 },
  subtitle: { color: '#EEEAFF', fontSize: 13, lineHeight: 18, marginTop: 8 },
  button: { marginTop: 14, alignSelf: 'flex-start', height: 39, paddingHorizontal: 15, borderRadius: radius.pill, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 7 },
  buttonText: { color: colors.primary, fontFamily: type.bold, fontSize: 13, fontWeight: '800' },
  products: { position: 'absolute', width: 222, height: 154, right: -10, bottom: 10 },
  dots: { position: 'absolute', bottom: 10, left: '46%', flexDirection: 'row', gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,.42)' },
  dotActive: { width: 16, height: 6, borderRadius: 3, backgroundColor: colors.white },
});
