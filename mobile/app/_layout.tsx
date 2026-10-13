import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { QueryProvider } from '@/providers/QueryProvider';
import '@/services/api/client';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Splash may already be hidden in some environments
});

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {
      // Ignore if splash was already hidden
    });
  }, []);

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="search"
            options={{ headerShown: true, title: 'Search' }}
          />
          <Stack.Screen
            name="product/[id]"
            options={{ headerShown: true, title: 'Product' }}
          />
          <Stack.Screen
            name="categories/[slug]"
            options={{ headerShown: true, title: 'Category' }}
          />
        </Stack>
      </QueryProvider>
    </SafeAreaProvider>
  );
}
