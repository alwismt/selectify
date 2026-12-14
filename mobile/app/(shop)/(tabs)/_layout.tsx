import { Tabs, router, usePathname } from 'expo-router';
import { useMemo, useState } from 'react';
import { useAuth } from '@/api/AuthContext';
import { BottomNav } from '@/components/BottomNav';
import { MenuDrawer, type MenuDrawerRoute } from '@/components/MenuDrawer';
import type { TabName } from '@/types';

function tabFromPath(pathname: string): TabName {
  if (pathname.includes('/categories')) return 'Categories';
  if (pathname.includes('/wishlist')) return 'Wishlist';
  if (pathname.includes('/profile')) return 'Profile';
  return 'Home';
}

function routeForTab(tab: Exclude<TabName, 'Profile'>): string {
  switch (tab) {
    case 'Categories':
      return '/(shop)/(tabs)/categories';
    case 'Wishlist':
      return '/(shop)/(tabs)/wishlist';
    default:
      return '/(shop)/(tabs)';
  }
}

export default function TabsLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const active = useMemo(() => tabFromPath(pathname), [pathname]);
  const { user, logout } = useAuth();

  const accountName = user
    ? `${user.first_name}${user.last_name ? ` ${user.last_name[0]}.` : ''}`.trim()
    : 'Guest';
  const accountEmail = user?.email ?? '';
  const initials =
    `${user?.first_name?.[0] ?? ''}${user?.last_name?.[0] ?? ''}`.toUpperCase() || '?';

  const onNavigate = (route: MenuDrawerRoute) => {
    setMenuOpen(false);
    switch (route) {
      case 'Home':
        router.push('/(shop)/(tabs)');
        break;
      case 'Categories':
        router.push('/(shop)/(tabs)/categories');
        break;
      case 'Wishlist':
        router.push('/(shop)/(tabs)/wishlist');
        break;
      case 'Profile':
        router.push('/(shop)/(tabs)/profile');
        break;
      case 'Settings':
        router.push('/(shop)/settings');
        break;
      case 'Support':
        router.push('/(shop)/support');
        break;
      case 'Deals':
      case 'NewArrivals':
        router.push('/(shop)/listing');
        break;
      case 'TopBrands':
        router.push('/(shop)/brand-store' as never);
        break;
    }
  };

  const onLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.replace('/(auth)/welcome');
  };

  return (
    <>
      <Tabs
        screenOptions={{ headerShown: false }}
        tabBar={() => (
          <BottomNav
            active={active}
            menuOpen={menuOpen}
            onChange={(tab) => router.push(routeForTab(tab) as never)}
            onMenu={() => setMenuOpen(true)}
          />
        )}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="categories" options={{ title: 'Categories' }} />
        <Tabs.Screen name="wishlist" options={{ title: 'Wishlist' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile', href: null }} />
        <Tabs.Screen name="product/[id]" options={{ href: null, title: 'Product' }} />
      </Tabs>
      <MenuDrawer
        visible={menuOpen}
        active={active}
        onClose={() => setMenuOpen(false)}
        onNavigate={onNavigate}
        onLogout={onLogout}
        accountName={accountName}
        accountEmail={accountEmail}
        initials={initials}
      />
    </>
  );
}
