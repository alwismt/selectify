export const queryKeys = {
  products: ['products'] as const,
  categories: ['categories'] as const,
  siteConfig: ['siteConfig'] as const,
  cart: ['cart'] as const,
  productVariants: (productId: number) =>
    ['productVariants', productId] as const,
};
