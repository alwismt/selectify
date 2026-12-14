import { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AuthNavigator } from './auth/navigation/AuthNavigator';
import { ShopNavigator } from './navigation/ShopNavigator';
import { colors, layout } from './theme';

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  return (
    <SafeAreaProvider>
      <View style={styles.page}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
        <SafeAreaView style={styles.device} edges={['top', 'bottom']}>
          {authenticated
            ? <ShopNavigator onLogout={() => setAuthenticated(false)} />
            : <AuthNavigator onAuthenticated={() => setAuthenticated(true)} />}
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, width: '100%', minHeight: 0, backgroundColor: colors.canvas, alignItems: 'center' },
  device: {
    flex: 1, width: '100%', height: '100%', minHeight: 0, maxWidth: layout.mobileMaxWidth, backgroundColor: colors.white,
    overflow: 'hidden', shadowColor: colors.ink, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08, shadowRadius: 24,
  },
});
