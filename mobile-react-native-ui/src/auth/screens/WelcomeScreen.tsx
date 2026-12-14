import { ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import heroProducts from '../../assets/hero-products.png';
import { AuthButton } from '../components/AuthButton';
import { AuthFooter } from '../components/AuthFooter';
import { AuthHeader } from '../components/AuthHeader';
import { AuthLayout } from '../components/AuthLayout';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function WelcomeScreen({ navigate, onAuthenticated }: AuthNavigationProps) {
  const { height } = useWindowDimensions();
  const compact = height < 720;
  return (
    <>
      <AuthHeader onSkip={onAuthenticated} />
      <AuthLayout>
        <View style={[styles.illustration, compact && styles.illustrationCompact]}>
          <View style={styles.blobOne} />
          <View style={styles.blobTwo} />
          <Image source={heroProducts} resizeMode="contain" style={styles.image} />
        </View>
        <Text style={styles.title}>The smarter{'\n'}way to shop.</Text>
        <Text style={styles.description}>
          Discover great products, top brands, and the best deals — all in one place.
        </Text>
        <View style={styles.dots}>
          <View style={styles.dotActive} /><View style={styles.dot} /><View style={styles.dot} />
        </View>
        <View style={styles.bottom}>
          <AuthButton onPress={() => navigate('Login')}>
            <View style={styles.buttonLabel}><Text style={styles.buttonText}>Get Started</Text><ArrowRight size={17} color={authTheme.colors.white} /></View>
          </AuthButton>
          <AuthFooter prompt="Already have an account?" action="Log In" onPress={() => navigate('Login')} />
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  illustration: {
    height: 265,
    marginTop: authTheme.spacing.md,
    borderRadius: authTheme.radius.xl,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: authTheme.colors.primarySoft,
  },
  illustrationCompact: { height: 215 },
  blobOne: { position: 'absolute', width: 330, height: 220, borderRadius: 120, backgroundColor: '#CFC6FF', top: 15, right: -45, transform: [{ rotate: '8deg' }] },
  blobTwo: { position: 'absolute', width: 190, height: 190, borderRadius: 95, backgroundColor: '#A999FF', left: -45, bottom: -60 },
  image: { width: '104%', height: '96%' },
  title: { color: authTheme.colors.ink, fontSize: 34, lineHeight: 37, fontWeight: '800', letterSpacing: -1.2, marginTop: authTheme.spacing.xl },
  description: { color: authTheme.colors.body, fontSize: 14, lineHeight: 20, marginTop: authTheme.spacing.md },
  dots: { flexDirection: 'row', alignSelf: 'center', gap: 5, marginTop: authTheme.spacing.lg },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#D9D3FA' },
  dotActive: { width: 18, height: 7, borderRadius: 4, backgroundColor: authTheme.colors.primary },
  bottom: { gap: authTheme.spacing.lg, marginTop: 'auto', paddingTop: authTheme.spacing.xl },
  buttonLabel: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0 },
  buttonText: { minWidth: 96, color: authTheme.colors.white, fontSize: 14, fontWeight: '800' },
});
