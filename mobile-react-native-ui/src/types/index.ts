import type { ImageSourcePropType } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';

export type TabName = 'Home' | 'Categories' | 'Wishlist' | 'Profile';
export interface Product {
  id: string; name: string; price: number; originalPrice?: number; rating: number;
  reviews: string; image: ImageSourcePropType; discount?: string; featured?: boolean;
}
export interface Category { id: string; name: string; image: ImageSourcePropType }
export interface NavItem { label: string; icon: LucideIcon; target?: TabName }
