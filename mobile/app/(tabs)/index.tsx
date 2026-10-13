import { useCallback } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';

import { CategoryCarousel } from '@/components/Home/CategoryCarousel';
import { FeaturedBrands } from '@/components/Home/FeaturedBrands';
import { NewArrivals } from '@/components/Home/NewArrivals';
import { PromoBanner } from '@/components/Home/PromoBanner';
import { SearchBar } from '@/components/Home/SearchBar';
import { queryKeys } from '@/hooks/queryKeys';
import { theme } from '@/theme';

export default function HomeScreen() {
  const queryClient = useQueryClient();

  const onRefresh = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.products }),
      queryClient.invalidateQueries({ queryKey: queryKeys.categories }),
      queryClient.invalidateQueries({ queryKey: queryKeys.siteConfig }),
      queryClient.invalidateQueries({ queryKey: queryKeys.cart }),
    ]);
  }, [queryClient]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SearchBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={() => void onRefresh()}
            tintColor={theme.colors.primary}
          />
        }
      >
        <CategoryCarousel />
        <PromoBanner />
        <NewArrivals />
        <FeaturedBrands />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: theme.spacing.xl,
  },
});
