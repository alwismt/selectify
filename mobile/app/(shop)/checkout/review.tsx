import { useStripe } from '@stripe/stripe-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '@/api/AuthContext';
import { useCart } from '@/api/CartContext';
import { useCatalog } from '@/api/CatalogContext';
import { useCheckout } from '@/api/CheckoutContext';
import { getApiClient } from '@/api/client';
import { getStripePublishableKey } from '@/api/env';
import { cartItemLabel, formatMinor } from '@/api/mappers';
import { createOrder, setOrderShippingAddress } from '@/api/orders';
import { AccountHeader } from '@/account/components/AccountHeader';
import {
  CheckoutProgress,
  CheckoutScreen,
  PrimaryButton,
} from '@/checkout/components/CheckoutPrimitives';
import { colors, spacing } from '@/theme';

export default function CheckoutReviewRoute() {
  const { onUnauthorized } = useAuth();
  const { cart, refresh } = useCart();
  const { currency } = useCatalog();
  const { address, setLastOrderId, setClientSecret, resetCheckout } = useCheckout();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onPlace = async () => {
    setError('');
    if (!address) {
      setError('Add a shipping address first.');
      return;
    }
    if (!cart?.items.length) {
      setError('Your cart is empty.');
      return;
    }
    if (!getStripePublishableKey()) {
      setError('Stripe publishable key is not configured (EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY).');
      return;
    }

    setLoading(true);
    try {
      const client = getApiClient(onUnauthorized);
      const order = await createOrder(client);
      await setOrderShippingAddress(client, order.id, address);
      setLastOrderId(order.id);
      setClientSecret(order.client_secret ?? null);

      if (!order.client_secret) {
        setError('Order created but no payment client_secret was returned.');
        return;
      }

      const init = await initPaymentSheet({
        paymentIntentClientSecret: order.client_secret,
        merchantDisplayName: 'Selectify',
      });
      if (init.error) {
        setError(init.error.message);
        return;
      }

      const presented = await presentPaymentSheet();
      if (presented.error) {
        setError(presented.error.message);
        return;
      }

      await refresh();
      resetCheckout();
      router.replace({ pathname: '/(shop)/checkout/success', params: { orderId: String(order.id) } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <AccountHeader onBack={() => router.back()} />
      <CheckoutScreen title="Review Order">
        <CheckoutProgress step={3} />
        <Text style={styles.sectionTitle}>Shipping</Text>
        <Text style={styles.body}>
          {address
            ? `${address.line1}${address.line2 ? `, ${address.line2}` : ''}\n${address.city}, ${address.postal_code}, ${address.country_code}`
            : 'No address selected'}
        </Text>
        <Text style={styles.sectionTitle}>Items ({cart?.item_count ?? 0})</Text>
        {cart?.items.map((item) => (
          <Text key={item.id} style={styles.item}>
            {item.variant.product.name} · {cartItemLabel(item)} × {item.quantity} —{' '}
            {formatMinor((item.variant.price_amount ?? 0) * item.quantity, currency)}
          </Text>
        ))}
        <Text style={styles.total}>Total {formatMinor(cart?.subtotal ?? 0, currency)}</Text>
        <Text style={styles.note}>
          Shipping rates and saved cards are not available. Payment uses Stripe PaymentIntent from order creation.
        </Text>
        {!!error && <Text style={styles.error}>{error}</Text>}
        <PrimaryButton
          label={loading ? 'Processing…' : 'Place Order →'}
          onPress={onPlace}
          disabled={loading}
        />
      </CheckoutScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { color: colors.ink, fontSize: 14, fontWeight: '900', marginTop: spacing.lg },
  body: { color: colors.body, fontSize: 12, lineHeight: 18, marginTop: spacing.sm },
  item: { color: colors.body, fontSize: 12, marginTop: spacing.sm },
  total: { color: colors.ink, fontSize: 18, fontWeight: '900', marginTop: spacing.lg },
  note: { color: colors.muted, fontSize: 11, marginVertical: spacing.md, lineHeight: 16 },
  error: { color: colors.red, marginBottom: spacing.md },
});
