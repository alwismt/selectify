import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { MenuDrawer } from '../components/MenuDrawer';
import { AccountHeader } from '../account/components/AccountHeader';
import { AddAddressScreen } from '../account/screens/AddAddressScreen';
import { AddressesScreen } from '../account/screens/AddressesScreen';
import { OrderDetailsScreen } from '../account/screens/OrderDetailsScreen';
import { OrdersScreen } from '../account/screens/OrdersScreen';
import { PaymentsScreen } from '../account/screens/PaymentsScreen';
import { SettingsScreen } from '../account/screens/SettingsScreen';
import { SupportScreen } from '../account/screens/SupportScreen';
import type { AccountRoute } from '../account/types';
import { BrandStoreScreen } from '../discovery/screens/BrandStoreScreen';
import { FilterScreen } from '../discovery/screens/FilterScreen';
import { ListingScreen } from '../discovery/screens/ListingScreen';
import { ProductDetailsScreen } from '../discovery/screens/ProductDetailsScreen';
import { SearchResultsScreen } from '../discovery/screens/SearchResultsScreen';
import { SearchScreen } from '../discovery/screens/SearchScreen';
import type { DiscoveryRoute } from '../discovery/types';
import { AddressSelectionScreen } from '../checkout/screens/AddressSelectionScreen';
import { CartScreen } from '../checkout/screens/CartScreen';
import { CheckoutOverviewScreen } from '../checkout/screens/CheckoutScreen';
import { OrderSuccessScreen } from '../checkout/screens/OrderSuccessScreen';
import { PaymentMethodScreen } from '../checkout/screens/PaymentMethodScreen';
import { ReviewOrderScreen } from '../checkout/screens/ReviewOrderScreen';
import type { CartLine, CheckoutRoute, DeliveryMethod } from '../checkout/types';
import { products } from '../data/catalog';
import { CategoriesScreen } from '../screens/CategoriesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { WishlistScreen } from '../screens/WishlistScreen';
import { colors } from '../theme';
import type { Product, TabName } from '../types';

export function ShopNavigator({ onLogout }: { onLogout: () => void }) {
  const [active, setActive] = useState<TabName>('Home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>(() => products.slice(0, 3).map((product, index) => ({ product, variant: index === 1 ? 'Size 42' : 'Black', quantity: 1, selected: true })));
  const [checkoutStack, setCheckoutStack] = useState<CheckoutRoute[]>([]);
  const [checkoutAddingAddress, setCheckoutAddingAddress] = useState(false);
  const [addressId, setAddressId] = useState('home');
  const [paymentId, setPaymentId] = useState('visa');
  const [delivery, setDelivery] = useState<DeliveryMethod>('standard');
  const [checkoutError, setCheckoutError] = useState('');
  const [cartFeedback, setCartFeedback] = useState('');
  const [accountStack, setAccountStack] = useState<AccountRoute[]>(['Profile']);
  const [discoveryStack, setDiscoveryStack] = useState<DiscoveryRoute[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(() => new Set(['headphones', 'sneakers', 'watch', 'earbuds']));
  const toggleFavorite = (id: string) => setFavorites(current => {
    const next = new Set(current);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const addToCart = (product: Product) => {
    setCart(current => {
      const existing = current.find(line => line.product.id === product.id && line.variant === 'Black');
      return existing
        ? current.map(line => line === existing ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, variant: 'Black', quantity: 1, selected: true }];
    });
    setCartFeedback(`${product.name} added to cart`);
    setTimeout(() => setCartFeedback(''), 1800);
  };
  const updateCart = (id: string, update: (line: CartLine) => CartLine) => setCart(current => current.map(line => line.product.id === id ? update(line) : line));
  const accountRoute = accountStack[accountStack.length - 1];
  const pushAccount = (route: AccountRoute) => setAccountStack(current => [...current, route]);
  const popAccount = () => setAccountStack(current => current.length > 1 ? current.slice(0, -1) : current);
  const discoveryRoute = discoveryStack[discoveryStack.length - 1];
  const pushDiscovery = (route: DiscoveryRoute) => setDiscoveryStack(current => [...current, route]);
  const popDiscovery = () => setDiscoveryStack(current => current.slice(0, -1));
  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setActive('Categories');
    setDiscoveryStack(['ProductDetails']);
    setCheckoutStack([]);
  };
  const showResults = (query: string) => {
    setSearchQuery(query);
    pushDiscovery('SearchResults');
  };
  const screen = useMemo(() => {
    const common = { favorites, toggleFavorite, onAdd: addToCart };
    const checkoutRoute = checkoutStack[checkoutStack.length - 1];
    if (checkoutAddingAddress) return <AddAddressScreen onSaved={() => setCheckoutAddingAddress(false)} />;
    if (checkoutRoute === 'Cart') return <CartScreen lines={cart} onClear={() => setCart([])} onSelect={id => updateCart(id, line => ({ ...line, selected: !line.selected }))} onQuantity={(id, quantity) => updateCart(id, line => ({ ...line, quantity }))} onRemove={id => setCart(current => current.filter(line => line.product.id !== id))} onProduct={openProduct} onCheckout={() => setCheckoutStack(current => [...current, 'Checkout'])} />;
    if (checkoutRoute === 'Checkout') return <CheckoutOverviewScreen lines={cart} addressId={addressId} delivery={delivery} onDelivery={setDelivery} onAddress={() => setCheckoutStack(current => [...current, 'Address'])} onContinue={() => setCheckoutStack(current => [...current, 'Address'])} />;
    if (checkoutRoute === 'Address') return <AddressSelectionScreen selected={addressId} onSelect={setAddressId} onAdd={() => setCheckoutAddingAddress(true)} onUse={() => setCheckoutStack(current => current[current.length - 2] === 'Review' ? current.slice(0, -1) : [...current, 'Payment'])} />;
    if (checkoutRoute === 'Payment') return <PaymentMethodScreen selected={paymentId} onSelect={setPaymentId} onContinue={() => setCheckoutStack(current => current[current.length - 2] === 'Review' ? current.slice(0, -1) : [...current, 'Review'])} />;
    if (checkoutRoute === 'Review') return <ReviewOrderScreen lines={cart} addressId={addressId} paymentId={paymentId} delivery={delivery} onAddress={() => setCheckoutStack(current => [...current, 'Address'])} onPayment={() => setCheckoutStack(current => [...current, 'Payment'])} onProduct={openProduct} onPlace={() => setCheckoutError('Order placement is unavailable because no payment or order service is connected. Your cart has not been charged or cleared.')} error={checkoutError} />;
    if (checkoutRoute === 'Success') return <OrderSuccessScreen onTrack={() => { setCheckoutStack([]); setActive('Profile'); setAccountStack(['Profile', 'Orders', 'OrderDetails']); }} onContinue={() => { setCheckoutStack([]); setActive('Home'); }} />;
    if (active === 'Categories') {
      if (discoveryRoute === 'Listing') return <ListingScreen favorites={favorites} onFavorite={toggleFavorite} onAdd={common.onAdd} onProduct={openProduct} onSearch={() => pushDiscovery('Search')} />;
      if (discoveryRoute === 'ProductDetails') return <ProductDetailsScreen product={selectedProduct} favorite={favorites.has(selectedProduct.id)} onFavorite={() => toggleFavorite(selectedProduct.id)} onAdd={() => addToCart(selectedProduct)} />;
      if (discoveryRoute === 'Search') return <SearchScreen onResults={showResults} />;
      if (discoveryRoute === 'SearchResults') return <SearchResultsScreen favorites={favorites} onFavorite={toggleFavorite} onAdd={common.onAdd} initialQuery={searchQuery} onProduct={openProduct} onFilter={() => pushDiscovery('Filter')} onBrand={() => pushDiscovery('Brand')} />;
      if (discoveryRoute === 'Filter') return <FilterScreen onApply={popDiscovery} />;
      if (discoveryRoute === 'Brand') return <BrandStoreScreen favorites={favorites} onFavorite={toggleFavorite} onAdd={common.onAdd} onProduct={openProduct} />;
      return <CategoriesScreen onCategoryPress={() => pushDiscovery('Listing')} />;
    }
    if (active === 'Wishlist') return <WishlistScreen {...common} onProduct={openProduct} />;
    if (active === 'Profile') {
      if (accountRoute === 'Orders') return <OrdersScreen onOrderPress={() => pushAccount('OrderDetails')} />;
      if (accountRoute === 'OrderDetails') return <OrderDetailsScreen />;
      if (accountRoute === 'Addresses') return <AddressesScreen onAdd={() => pushAccount('AddAddress')} />;
      if (accountRoute === 'AddAddress') return <AddAddressScreen onSaved={popAccount} />;
      if (accountRoute === 'Payments') return <PaymentsScreen />;
      if (accountRoute === 'Settings') return <SettingsScreen />;
      if (accountRoute === 'Support') return <SupportScreen />;
      return <ProfileScreen onNavigate={pushAccount} onWishlist={() => setActive('Wishlist')} onLogout={onLogout} />;
    }
    return <HomeScreen {...common} onProduct={openProduct} onNavigate={setActive} />;
  }, [accountRoute, active, addressId, cart, checkoutAddingAddress, checkoutError, checkoutStack, delivery, discoveryRoute, favorites, onLogout, paymentId, searchQuery, selectedProduct]);
  const navigate = (tab: TabName) => {
    if (tab === 'Profile') setAccountStack(['Profile']);
    setActive(tab);
    setDrawerOpen(false);
  };
  const openDrawer = () => {
    // Mount after the tab press finishes so the modal cannot receive the same web click.
    setTimeout(() => setDrawerOpen(true), 0);
  };
  return <View style={styles.root}>
    {checkoutStack.length || checkoutAddingAddress
      ? <AccountHeader onBack={() => checkoutAddingAddress ? setCheckoutAddingAddress(false) : setCheckoutStack(current => current.slice(0, -1))} />
      : (active === 'Profile' && accountRoute !== 'Profile') || (active === 'Categories' && discoveryRoute)
        ? <AccountHeader onBack={active === 'Categories' ? popDiscovery : popAccount} />
        : <AppHeader cartCount={cartCount} onCart={() => setCheckoutStack(['Cart'])} />}
    {screen}
    {!!cartFeedback && <View style={styles.toast}><Text style={styles.toastText}>{cartFeedback}</Text></View>}
    {!checkoutStack.length && !checkoutAddingAddress && <BottomNav
      active={active}
      menuOpen={drawerOpen}
      onChange={navigate}
      onMenu={openDrawer}
    />}
    {!checkoutStack.length && <MenuDrawer visible={drawerOpen} active={active} onClose={() => setDrawerOpen(false)} onNavigate={navigate} />}
  </View>;
}
const styles = StyleSheet.create({
  root: { flex: 1, minHeight: 0, position: 'relative', backgroundColor: colors.white },
  toast: { position: 'absolute', left: 24, right: 24, bottom: 88, minHeight: 42, borderRadius: 21, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  toastText: { color: colors.white, fontSize: 11, fontWeight: '800', textAlign: 'center' },
});
