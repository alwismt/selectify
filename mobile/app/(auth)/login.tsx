import { router } from 'expo-router';
import { LoginScreen } from '@/auth/screens/LoginScreen';

export default function LoginRoute() {
  return (
    <LoginScreen
      navigate={(screen) => {
        if (screen === 'Register') router.push('/(auth)/register');
        if (screen === 'ForgotPassword') router.push('/(auth)/forgot-password');
      }}
      goBack={() => router.back()}
      onAuthenticated={() => router.replace('/(shop)/(tabs)')}
    />
  );
}
