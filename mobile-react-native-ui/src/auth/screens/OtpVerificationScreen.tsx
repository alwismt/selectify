import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthButton } from '../components/AuthButton';
import { AuthHeader } from '../components/AuthHeader';
import { AuthLayout } from '../components/AuthLayout';
import { AuthTitle } from '../components/AuthTitle';
import { OtpInput } from '../components/OtpInput';
import { authTheme } from '../theme';
import type { AuthNavigationProps } from '../types';

export function OtpVerificationScreen({ goBack, onAuthenticated }: AuthNavigationProps) {
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(56);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => setSeconds(current => Math.max(0, current - 1)), 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const resend = () => {
    if (seconds === 0) setSeconds(56);
  };

  return (
    <>
      <AuthHeader onBack={goBack} />
      <AuthLayout>
        <AuthTitle title="Enter Verification Code" description={"We've sent a 6-digit code to\njonas@selectify.com."} />
        <View style={styles.form}>
          <OtpInput value={code} onChange={setCode} />
          <AuthButton onPress={onAuthenticated}>Verify</AuthButton>
          <Pressable onPress={resend} style={styles.resend}>
            <Text style={styles.resendText}>
              Resend code in <Text style={styles.countdown}>00:{String(seconds).padStart(2, '0')}</Text>
            </Text>
          </Pressable>
        </View>
      </AuthLayout>
    </>
  );
}

const styles = StyleSheet.create({
  form: { gap: authTheme.spacing.xxl, marginTop: authTheme.spacing.xxl },
  resend: { alignSelf: 'center', padding: authTheme.spacing.sm },
  resendText: { color: authTheme.colors.body, fontSize: 13 },
  countdown: { color: authTheme.colors.primary, fontWeight: '800' },
});
