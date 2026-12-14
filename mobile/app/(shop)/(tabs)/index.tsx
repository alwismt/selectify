import { router } from 'expo-router';
import { View } from 'react-native';
import { useCart } from '@/api/CartContext';
import { useFavorites } from '@/api/FavoritesContext';
import { AppHeader } from '@/components/AppHeader';
import { HomeScreen } from '@/screens/HomeScreen';
import { colors } from '@/theme';

export default function HomeTab() {
  const { favorites, toggleFavorite } = useFavorites();
  const { itemCount } = useCart();
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AppHeader cartCount={itemCount} onCart={() => router.push('/(shop)/cart')} />
      <HomeScreen favorites={favorites} toggleFavorite={toggleFavorite} />
    </View>
  );
}
