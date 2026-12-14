/** Site default currency from GET /config */
export type SiteCurrency = {
  code: string;
  name: string;
  minorUnit: number;
  isActive: boolean;
  isDefault: boolean;
};

/** Matches GET /config JSON (`currency` field). */
export type SiteConfig = {
  currency: SiteCurrency | null;
};

export function isSiteCurrency(value: unknown): value is SiteCurrency {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.code === "string" &&
    typeof item.name === "string" &&
    typeof item.minorUnit === "number" &&
    typeof item.isActive === "boolean" &&
    typeof item.isDefault === "boolean"
  );
}
