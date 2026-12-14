import { API_PATHS, orderAddress, type ApiClient } from '@selectify/shared';

export type ApiOrderItem = {
  id: number;
  order_id: number;
  variant_id: number;
  sku: string;
  unit_price: number;
  quantity: number;
  attributes: unknown;
  created_at?: string;
};

export type ApiOrder = {
  id: number;
  user_id: number;
  status: string;
  currency: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  items?: ApiOrderItem[];
  client_secret?: string;
};

export type ShippingAddressInput = {
  phone?: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postal_code: string;
  country_code: string;
};

export async function createOrder(client: ApiClient): Promise<ApiOrder> {
  const res = await client.clientFetch(API_PATHS.orders, { method: 'POST' });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  return (await res.json()) as ApiOrder;
}

export async function fetchOrders(client: ApiClient): Promise<ApiOrder[]> {
  const data = await client.apiClientGet<ApiOrder[]>(API_PATHS.orders);
  return Array.isArray(data) ? data : [];
}

export async function setOrderShippingAddress(
  client: ApiClient,
  orderId: number,
  address: ShippingAddressInput,
): Promise<unknown> {
  const res = await client.clientFetch(orderAddress(orderId), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(address),
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : undefined;
}

export function mapOrderStatus(status: string): 'Processing' | 'Shipped' | 'Delivered' {
  switch (status) {
    case 'shipped':
      return 'Shipped';
    case 'completed':
      return 'Delivered';
    default:
      return 'Processing';
  }
}
