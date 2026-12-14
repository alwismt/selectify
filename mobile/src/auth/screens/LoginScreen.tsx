import { LockKeyhole, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { AuthButton } from '../components/AuthButton';
import { AuthCheckbox } from '../components/AuthCheckbox';
import { AuthFooter, OrDivider } from '../components/AuthFooter';
import { AuthHeader } from '../components/AuthHeader';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function LoginScreen({ navigate, goBack, onAuthenticated }: AuthNavigationProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await login(email.trim(), password, remember);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      onAuthenticated();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <View style={styles.title}>
          <AuthTitle title="Log In" description="Welcome back! Log in to your account to continue shopping." />
        </View>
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
          <AuthInput
            icon={LockKeyhole}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secure
            autoCapitalize="none"
            autoComplete="current-password"
          />
          <View style={styles.options}>
            <AuthCheckbox checked={remember} onChange={setRemember}>
              Remember me
            </AuthCheckbox>
            <Pressable onPress={() => navigate('ForgotPassword')}>
              <Text style={styles.link}>Forgot password?</Text>
            </Pressable>
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}
          <AuthButton onPress={onSubmit} disabled={loading || !email || password.length < 8}>
            {loading ? 'Logging in…' : 'Log In'}
          </AuthButton>
          <OrDivider />
          <Text style={styles.socialHint}>Social login is unavailable with the current backend.</Text>
        </View>
        <View style={styles.footer}>
          <AuthFooter prompt="Don't have an account?" action="Register" onPress={() => navigate('Register')} />
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: authTheme.spacing.xl },
  form: { gap: authTheme.spacing.md, marginTop: authTheme.spacing.xl },
  options: { minHeight: 30, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  link: { color: authTheme.colors.primary, fontSize: 12, fontWeight: '800' },
  footer: { marginTop: authTheme.spacing.xxl },
  error: { color: authTheme.colors.red ?? '#FF4D5A', fontSize: 12 },
  socialHint: { color: authTheme.colors.body, fontSize: 11, textAlign: 'center' },
});
