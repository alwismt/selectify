/**
 * Featured brands for homepage display.
 * No brand API exists in the backend yet — keep this marketing-only until one does.
 */
export type FeaturedBrand = {
  id: string;
  name: string;
};

export const FEATURED_BRANDS: FeaturedBrand[] = [
  { id: 'apple', name: 'Apple' },
  { id: 'samsung', name: 'Samsung' },
  { id: 'dell', name: 'Dell' },
  { id: 'hp', name: 'HP' },
  { id: 'lenovo', name: 'Lenovo' },
];
