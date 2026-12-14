import { router, useLocalSearchParams } from 'expo-router';
import { ResetPasswordScreen } from '@/auth/screens/ResetPasswordScreen';

export default function ResetPasswordRoute() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  return (
    <ResetPasswordScreen
      token={typeof token === 'string' ? token : ''}
      navigate={(screen) => {
        if (screen === 'Login') router.replace('/(auth)/login');
      }}
      goBack={() => router.back()}
      onAuthenticated={() => router.replace('/(shop)/(tabs)')}
    />
  );
}
