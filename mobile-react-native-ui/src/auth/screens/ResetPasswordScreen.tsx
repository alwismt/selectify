import { Check, LockKeyhole } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthButton } from '../components/AuthButton';
import { AuthHeader } from '../components/AuthHeader';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

const requirements = ['At least 8 characters', 'Include a letter and a number', 'Include a special character'];

export function ResetPasswordScreen({ navigate, goBack }: AuthNavigationProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <AuthTitle title="Reset Password" description="Create a new password for your account." />
        <View style={styles.form}>
          <AuthInput icon={LockKeyhole} placeholder="New password" value={password} onChangeText={setPassword} secure autoCapitalize="none" autoComplete="new-password" />
          <AuthInput icon={LockKeyhole} placeholder="Confirm new password" value={confirm} onChangeText={setConfirm} secure autoCapitalize="none" autoComplete="new-password" />
          <View style={styles.requirements}>
            {requirements.map(requirement => (
              <View key={requirement} style={styles.requirement}>
                <View style={styles.check}><Check size={12} color={authTheme.colors.white} strokeWidth={3} /></View>
                <Text style={styles.requirementText}>{requirement}</Text>
              </View>
            ))}
          </View>
          <AuthButton onPress={() => navigate('Login')}>Reset Password</AuthButton>
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.md, marginTop: authTheme.spacing.xl },
  requirements: { gap: authTheme.spacing.sm, marginVertical: authTheme.spacing.xs },
  requirement: { flexDirection: 'row', alignItems: 'center', gap: authTheme.spacing.sm },
  check: { width: 17, height: 17, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: authTheme.colors.success },
  requirementText: { color: authTheme.colors.body, fontSize: 12 },
});
