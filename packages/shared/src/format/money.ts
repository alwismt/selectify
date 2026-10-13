export type MoneyCurrency = {
  code: string;
  minorUnit: number;
};

/**
 * Format an integer minor-unit amount for display.
 * Converts to major units only at the presentation boundary.
 */
export function formatMoney(
  amountMinor: number,
  currency: MoneyCurrency
): string {
  const units =
    typeof currency.minorUnit === "number" &&
    Number.isFinite(currency.minorUnit) &&
    currency.minorUnit >= 0
      ? currency.minorUnit
      : 0;
  const amount = Number.isFinite(amountMinor)
    ? amountMinor / 10 ** units
    : 0;

  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency.code,
    minimumFractionDigits: units,
    maximumFractionDigits: units,
  }).format(amount);
}

/** ISO/Intl fraction digits for a currency code (display-only fallback). */
export function intlCurrencyMinorUnit(currencyCode: string): number {
  try {
    const digits = new Intl.NumberFormat("en", {
      style: "currency",
      currency: currencyCode,
    }).resolvedOptions().maximumFractionDigits;
    return typeof digits === "number" ? digits : 2;
  } catch {
    return 2;
  }
}
