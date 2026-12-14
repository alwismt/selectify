import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { colors } from '@/theme';

export default function Index() {
  const { ready, authenticated } = useAuth();
  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  return <Redirect href={authenticated ? '/(shop)/(tabs)' : '/(auth)/welcome'} />;
}
