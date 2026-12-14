import type { ImageSourcePropType } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

export type TabName = 'Home' | 'Categories' | 'Wishlist' | 'Profile';

export interface Product {
  id: string;
  numericId?: number;
  name: string;
  /** Minor units when loaded from API; display via formatMinor. */
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: string;
  image: ImageSourcePropType;
  discount?: string;
  featured?: boolean;
  description?: string;
  inStock?: boolean;
  currencyCode?: string;
  minorUnit?: number;
}

export interface Category {
  id: string;
  name: string;
  image: ImageSourcePropType;
  numericId?: number;
  slug?: string;
}

export interface NavItem {
  label: string;
  icon: LucideIcon;
  target?: TabName;
}
