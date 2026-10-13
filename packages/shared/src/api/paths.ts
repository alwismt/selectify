/** Path constants only (no base URL) */
export const API_PATHS = {
  order: "/order",
  orders: "/orders",
  products: "/products",
  categories: "/categories",
  config: "/config",
  cart: "/cart",
  cartItems: "/cart/items",
  authLogin: "/auth/login",
  authForgotPassword: "/auth/forgot-password",
  authResetPassword: "/auth/reset-password",
  authValidateResetPassword: "/auth/reset-password/validate",
  userInfo: "/user/info",
  userMe: "/user/me",
  userDefaultAddress: "/user/addresses/default",
  merchant: "/merchant",
  merchantLogo: "/merchant/logo",
  merchantCountries: "/merchant/countries",
  merchantProducts: "/merchant/products",
  logout: "/logout",
} as const;

export function merchantProduct(productId: number): string {
  return `/merchant/products/${productId}`;
}

export function merchantProductVariants(productId: number): string {
  return `/merchant/products/${productId}/variants`;
}

export function merchantProductOptions(productId: number): string {
  return `/merchant/products/${productId}/options`;
}

export function productById(productId: number): string {
  return `/products/${productId}`;
}

export function productVariants(productId: number): string {
  return `/products/${productId}/variants`;
}

export function cartItem(cartItemId: number): string {
  return `/cart/items/${cartItemId}`;
}

export function orderAddress(orderId: number): string {
  return `/orders/${orderId}/address`;
}
