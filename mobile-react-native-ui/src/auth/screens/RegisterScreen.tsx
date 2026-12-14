import { LockKeyhole, Mail, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthButton } from '../components/AuthButton';
import { AuthCheckbox } from '../components/AuthCheckbox';
import { AuthFooter } from '../components/AuthFooter';
import { AuthHeader } from '../components/AuthHeader';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function RegisterScreen({ navigate, goBack }: AuthNavigationProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(true);
  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <View style={styles.form}>
          <AuthTitle title="Create Account" description="Join Selectify and start shopping with the best deals." />
          <AuthInput icon={UserRound} placeholder="Full name" value={name} onChangeText={setName} autoComplete="name" />
          <AuthInput icon={Mail} placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
          <AuthInput icon={LockKeyhole} placeholder="Password" value={password} onChangeText={setPassword} secure autoCapitalize="none" autoComplete="new-password" />
          <AuthInput icon={LockKeyhole} placeholder="Confirm password" value={confirm} onChangeText={setConfirm} secure autoCapitalize="none" autoComplete="new-password" />
          <AuthCheckbox checked={terms} onChange={setTerms}>
            <Text style={styles.terms}>I agree to the <Text style={styles.link}>Terms & Conditions</Text> and <Text style={styles.link}>Privacy Policy</Text></Text>
          </AuthCheckbox>
          <AuthButton onPress={() => navigate('EmailVerification')} disabled={!terms}>Create Account</AuthButton>
          <AuthFooter prompt="Already have an account?" action="Log In" onPress={() => navigate('Login')} />
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.md },
  terms: { color: authTheme.colors.ink, fontSize: 12, lineHeight: 18 },
  link: { color: authTheme.colors.primary, fontWeight: '800' },
});
