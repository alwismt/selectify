import { router } from 'expo-router';
import { ForgotPasswordScreen } from '@/auth/screens/ForgotPasswordScreen';

export default function ForgotPasswordRoute() {
  return (
    <ForgotPasswordScreen
      navigate={(screen) => {
        if (screen === 'ResetPassword') router.push('/(auth)/reset-password');
        if (screen === 'Login') router.push('/(auth)/login');
      }}
      goBack={() => router.back()}
      onAuthenticated={() => router.replace('/(shop)/(tabs)')}
    />
  );
}
