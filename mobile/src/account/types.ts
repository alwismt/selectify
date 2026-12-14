import type { ImageSourcePropType } from 'react-native';

export type AccountRoute =
  | 'Profile'
  | 'Orders'
  | 'OrderDetails'
  | 'Addresses'
  | 'AddAddress'
  | 'Payments'
  | 'Settings'
  | 'Support';

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered';

export interface Order {
  id: string;
  date: string;
  total: string;
  status: OrderStatus;
  images: ImageSourcePropType[];
  extra?: number;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  line1: string;
  line2: string;
  isDefault?: boolean;
}

export interface PaymentMethod {
  id: string;
  brand: 'Visa' | 'Mastercard' | 'PayPal';
  detail: string;
  secondary: string;
  isDefault?: boolean;
}
