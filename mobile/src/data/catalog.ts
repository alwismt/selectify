import { formatMinor } from '@/api/mappers';

/** Display helper for minor-unit amounts (defaults to EUR). */
export function formatPrice(price: number, currencyCode = 'EUR', minorUnit = 2) {
  return formatMinor(price, { code: currencyCode, minorUnit });
}
