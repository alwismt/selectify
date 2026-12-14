import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ShippingAddressInput } from './orders';

type CheckoutContextValue = {
  address: ShippingAddressInput | null;
  setAddress: (address: ShippingAddressInput) => void;
  lastOrderId: number | null;
  setLastOrderId: (id: number | null) => void;
  clientSecret: string | null;
  setClientSecret: (secret: string | null) => void;
  resetCheckout: () => void;
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [address, setAddressState] = useState<ShippingAddressInput | null>(null);
  const [lastOrderId, setLastOrderId] = useState<number | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const setAddress = useCallback((next: ShippingAddressInput) => {
    setAddressState(next);
  }, []);

  const resetCheckout = useCallback(() => {
    setAddressState(null);
    setLastOrderId(null);
    setClientSecret(null);
  }, []);

  const value = useMemo(
    () => ({
      address,
      setAddress,
      lastOrderId,
      setLastOrderId,
      clientSecret,
      setClientSecret,
      resetCheckout,
    }),
    [address, setAddress, lastOrderId, clientSecret, resetCheckout],
  );

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckout(): CheckoutContextValue {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
  return ctx;
}
