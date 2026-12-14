import { LockKeyhole, Mail, Phone, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { AuthButton } from '../components/AuthButton';
import { AuthCheckbox } from '../components/AuthCheckbox';
import { AuthFooter } from '../components/AuthFooter';
import { AuthHeader } from '../components/AuthHeader';
import { AuthInput } from '../components/AuthInput';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function RegisterScreen({ navigate, goBack, onAuthenticated }: AuthNavigationProps) {
  const { register } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const result = await register({
        email: email.trim(),
        password,
        confirmPassword: confirm,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
      });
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
        <View style={styles.form}>
          <AuthTitle title="Create Account" description="Join Selectify and start shopping with the best deals." />
          <AuthInput icon={UserRound} placeholder="First name" value={firstName} onChangeText={setFirstName} autoComplete="given-name" />
          <AuthInput icon={UserRound} placeholder="Last name" value={lastName} onChangeText={setLastName} autoComplete="family-name" />
          <AuthInput icon={Mail} placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
          <AuthInput icon={Phone} placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel" />
          <AuthInput icon={LockKeyhole} placeholder="Password" value={password} onChangeText={setPassword} secure autoCapitalize="none" autoComplete="new-password" />
          <AuthInput icon={LockKeyhole} placeholder="Confirm password" value={confirm} onChangeText={setConfirm} secure autoCapitalize="none" autoComplete="new-password" />
          <AuthCheckbox checked={terms} onChange={setTerms}>
            <Text style={styles.terms}>
              I agree to the <Text style={styles.link}>Terms & Conditions</Text> and <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </AuthCheckbox>
          {!!error && <Text style={styles.error}>{error}</Text>}
          <AuthButton
            onPress={onSubmit}
            disabled={
              !terms ||
              loading ||
              !firstName ||
              !lastName ||
              !email ||
              !phone ||
              password.length < 8 ||
              !confirm
            }
          >
            {loading ? 'Creating…' : 'Create Account'}
          </AuthButton>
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
  error: { color: '#FF4D5A', fontSize: 12 },
});
