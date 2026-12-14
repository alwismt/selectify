import { Mail } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { AuthButton } from '../components/AuthButton';
import { AuthHeader } from '../components/AuthHeader';
import { AuthIllustration } from '../components/AuthIllustration';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function ForgotPasswordScreen({ navigate, goBack }: AuthNavigationProps) {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const result = await forgotPassword(email.trim());
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setMessage('If an account exists with this email, a password reset link has been sent.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <AuthTitle
          title="Forgot Password?"
          description="No worries! Enter your email address and we'll send you a reset link."
        />
        <View style={styles.form}>
          <AuthInput
            icon={Mail}
            placeholder="Email address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
          {!!message && <Text style={styles.message}>{message}</Text>}
          <AuthButton onPress={onSubmit} disabled={loading || !email}>
            {loading ? 'Sending…' : 'Send Reset Link'}
          </AuthButton>
          {!!message && (
            <AuthButton variant="secondary" onPress={() => navigate('ResetPassword')}>
              I have a reset token
            </AuthButton>
          )}
        </View>
        <View style={styles.illustration}>
          <AuthIllustration />
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.md, marginTop: authTheme.spacing.xl },
  illustration: { marginTop: authTheme.spacing.xxxl },
  error: { color: '#FF4D5A', fontSize: 12 },
  message: { color: authTheme.colors.body, fontSize: 12, lineHeight: 18 },
});
