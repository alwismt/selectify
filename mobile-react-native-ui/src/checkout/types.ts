import type { Product } from '../types';

export type CheckoutRoute = 'Cart' | 'Checkout' | 'Address' | 'Payment' | 'Review' | 'Success';
export interface CartLine {
  product: Product;
  variant: string;
  quantity: number;
  selected: boolean;
}
export type DeliveryMethod = 'standard' | 'express';
