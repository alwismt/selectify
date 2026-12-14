import { router } from 'expo-router';
import { WelcomeScreen } from '@/auth/screens/WelcomeScreen';

export default function WelcomeRoute() {
  return (
    <WelcomeScreen
      navigate={(screen) => {
        if (screen === 'Login') router.push('/(auth)/login');
        if (screen === 'Register') router.push('/(auth)/register');
      }}
      goBack={() => router.back()}
      onAuthenticated={() => router.replace('/(auth)/login')}
    />
  );
}
