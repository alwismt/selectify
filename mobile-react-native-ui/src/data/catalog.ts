import type { Category, Product } from '../types';
import electronics from '../assets/electronics.png';
import fashion from '../assets/fashion.png';
import home from '../assets/home.png';
import beauty from '../assets/beauty.png';
import gaming from '../assets/gaming.png';
import accessories from '../assets/accessories.png';
import smartHome from '../assets/smart-home.png';
import office from '../assets/office.png';
import headphones from '../assets/headphones.png';
import sneakers from '../assets/sneakers.png';
import watch from '../assets/watch.png';
import earbuds from '../assets/earbuds.png';
import speaker from '../assets/speaker.png';

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', image: electronics },
  { id: 'fashion', name: 'Fashion', image: fashion },
  { id: 'home', name: 'Home', image: home },
  { id: 'beauty', name: 'Beauty', image: beauty },
  { id: 'gaming', name: 'Gaming', image: gaming },
  { id: 'sports', name: 'Sports', image: headphones },
  { id: 'toys', name: 'Toys', image: smartHome },
  { id: 'accessories', name: 'Accessories', image: accessories },
  { id: 'smart-home', name: 'Smart Home', image: smartHome },
  { id: 'office', name: 'Office', image: office },
];
export const products: Product[] = [
  { id: 'headphones', name: 'Wireless Over-Ear Headphones', price: 89.99, rating: 4.7, reviews: '2,348', image: headphones, featured: true },
  { id: 'sneakers', name: 'Minimalist White Sneakers', price: 74, rating: 4.6, reviews: '1,129', image: sneakers, featured: true },
  { id: 'watch', name: 'Smartwatch Pro', price: 149.99, originalPrice: 199.99, rating: 4.6, reviews: '682', image: watch, discount: '-25%' },
  { id: 'earbuds', name: 'Wireless Earbuds', price: 69.99, originalPrice: 99.99, rating: 4.7, reviews: '1,908', image: earbuds, discount: '-30%' },
  { id: 'speaker', name: 'Portable Speaker', price: 39.99, originalPrice: 49.99, rating: 4.5, reviews: '724', image: speaker, discount: '-20%' },
];
export const formatPrice = (price: number) => `€${price.toFixed(2)}`;
