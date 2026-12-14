import { ExternalLink } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthButton } from '../components/AuthButton';
import { AuthFooter } from '../components/AuthFooter';
import { AuthHeader } from '../components/AuthHeader';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function EmailVerificationScreen({ navigate, goBack }: AuthNavigationProps) {
  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout centered>
        <AuthIllustration verified />
        <View style={styles.title}>
          <AuthTitle
            title="Verify Your Email"
            description={"We've sent a verification link to\njonas@selectify.com. Please check your inbox and click the link to verify your email."}
            centered
          />
        </View>
        <View style={styles.actions}>
          <AuthButton variant="secondary" onPress={() => navigate('OtpVerification')}>
            <View style={styles.buttonLabel}>
              <Text style={styles.buttonText}>Open Email App</Text>
              <ExternalLink size={17} color={authTheme.colors.primary} />
            </View>
          </AuthButton>
          <AuthFooter prompt="Didn't receive the email?" action="Resend" onPress={() => undefined} />
          <Pressable onPress={() => navigate('OtpVerification')} hitSlop={8}>
            <Text style={styles.codeLink}>Use a verification code instead</Text>
          </Pressable>
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: authTheme.spacing.lg },
  actions: { gap: authTheme.spacing.lg, marginTop: authTheme.spacing.xxl },
  buttonLabel: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  buttonText: { color: authTheme.colors.primary, fontSize: 14, fontWeight: '800' },
  codeLink: { color: authTheme.colors.primary, textAlign: 'center', fontSize: 12, fontWeight: '700' },
});
