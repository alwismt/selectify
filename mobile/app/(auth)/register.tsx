import { router } from 'expo-router';
import { RegisterScreen } from '@/auth/screens/RegisterScreen';

export default function RegisterRoute() {
  return (
    <RegisterScreen
      navigate={(screen) => {
        if (screen === 'Login') router.push('/(auth)/login');
      }}
      goBack={() => router.back()}
      onAuthenticated={() => router.replace('/(shop)/(tabs)')}
    />
  );
}
