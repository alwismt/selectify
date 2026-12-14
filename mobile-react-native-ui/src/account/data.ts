import headphones from '../assets/headphones.png';
import sneakers from '../assets/sneakers.png';
import watch from '../assets/watch.png';
import earbuds from '../assets/earbuds.png';
import electronics from '../assets/electronics.png';
import fashion from '../assets/fashion.png';
import gaming from '../assets/gaming.png';
import type { Address, Order, PaymentMethod } from './types';

export const orders: Order[] = [
  { id: '#ORD-78421', date: 'Jan 19, 2025', total: '€319.96', status: 'Delivered', images: [headphones, sneakers, watch], extra: 1 },
  { id: '#ORD-78390', date: 'Jan 15, 2025', total: '€174.99', status: 'Shipped', images: [fashion, earbuds, gaming] },
  { id: '#ORD-78122', date: 'Jan 10, 2025', total: '€899.00', status: 'Processing', images: [electronics] },
];

export const orderItems = [
  { name: 'Wireless Over-Ear Headphones', price: '€89.99', image: headphones, quantity: 1 },
  { name: 'Minimalist White Sneakers', price: '€74.00', image: sneakers, quantity: 1 },
  { name: 'Smartwatch Pro', price: '€149.99', image: watch, quantity: 1 },
  { name: 'Wireless Earbuds', price: '€69.99', image: earbuds, quantity: 1 },
];

export const addresses: Address[] = [
  { id: 'home', label: 'Home', line1: '123 Maple Street', line2: 'Dublin, D01 A2B3, Ireland', isDefault: true },
  { id: 'work', label: 'Work', line1: '456 Business Park', line2: 'Dublin, D02 C4D5, Ireland' },
  { id: 'other', label: 'Other', line1: '789 Oak Avenue', line2: 'Dublin, D03 E6F7, Ireland' },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'visa', brand: 'Visa', detail: 'Visa •••• 4242', secondary: 'Expires 09/27', isDefault: true },
  { id: 'mastercard', brand: 'Mastercard', detail: 'Mastercard •••• 5578', secondary: 'Expires 04/26' },
  { id: 'paypal', brand: 'PayPal', detail: 'PayPal', secondary: 'jonas@selectify.com' },
];
