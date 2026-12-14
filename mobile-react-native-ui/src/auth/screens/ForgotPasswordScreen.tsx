import { Mail } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AuthButton } from '../components/AuthButton';
import { AuthHeader } from '../components/AuthHeader';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function ForgotPasswordScreen({ navigate, goBack }: AuthNavigationProps) {
  const [email, setEmail] = useState('');
  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <AuthTitle title="Forgot Password?" description="No worries! Enter your email address and we'll send you a reset link." />
        <View style={styles.form}>
          <AuthInput icon={Mail} placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
          <AuthButton onPress={() => navigate('ResetPassword')}>Send Reset Link</AuthButton>
        </View>
        <View style={styles.illustration}><AuthIllustration /></View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.md, marginTop: authTheme.spacing.xl },
  illustration: { marginTop: authTheme.spacing.xxxl },
});
