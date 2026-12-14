import { Check, LockKeyhole } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { AuthButton } from '../components/AuthButton';
import { AuthHeader } from '../components/AuthHeader';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

const requirements = ['At least 8 characters', 'Include a letter and a number', 'Include a special character'];

export function ResetPasswordScreen({
  navigate,
  goBack,
  token = '',
}: AuthNavigationProps & { token?: string }) {
  const { resetPassword } = useAuth();
  const [tokenValue, setTokenValue] = useState(token);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    if (!tokenValue.trim()) {
      setError('Reset token is required (from your email link).');
      return;
    }
    setLoading(true);
    try {
      const result = await resetPassword(tokenValue.trim(), password, confirm);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      navigate('Login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <AuthTitle title="Reset Password" description="Create a new password for your account." />
        <View style={styles.form}>
          <AuthInput
            icon={LockKeyhole}
            placeholder="Reset token from email"
            value={tokenValue}
            onChangeText={setTokenValue}
            autoCapitalize="none"
          />
          <AuthInput
            icon={LockKeyhole}
            placeholder="New password"
            value={password}
            onChangeText={setPassword}
            secure
            autoCapitalize="none"
            autoComplete="new-password"
          />
          <AuthInput
            icon={LockKeyhole}
            placeholder="Confirm new password"
            value={confirm}
            onChangeText={setConfirm}
            secure
            autoCapitalize="none"
            autoComplete="new-password"
          />
          <View style={styles.requirements}>
            {requirements.map((requirement) => (
              <View key={requirement} style={styles.requirement}>
                <View style={styles.check}>
                  <Check size={12} color={authTheme.colors.white} strokeWidth={3} />
                </View>
                <Text style={styles.requirementText}>{requirement}</Text>
              </View>
            ))}
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}
          <AuthButton onPress={onSubmit} disabled={loading || password.length < 8 || !confirm}>
            {loading ? 'Saving…' : 'Reset Password'}
          </AuthButton>
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.md, marginTop: authTheme.spacing.xl },
  requirements: { gap: 8 },
  requirement: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  check: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: authTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requirementText: { color: authTheme.colors.body, fontSize: 12 },
  error: { color: '#FF4D5A', fontSize: 12 },
});
