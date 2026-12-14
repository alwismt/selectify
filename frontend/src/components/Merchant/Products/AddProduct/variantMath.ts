import type { ProductOption, WizardVariant } from "./types";

export function combinationCount(options: ProductOption[]): number {
  const withValues = options.filter((o) => o.name.trim() && o.values.length > 0);
  if (withValues.length === 0) return 0;
  return withValues.reduce((acc, opt) => acc * opt.values.length, 1);
}

export function variantPreviewParts(options: ProductOption[]): {
  parts: string[];
  total: number;
} {
  const withValues = options.filter((o) => o.name.trim() && o.values.length > 0);
  const parts = withValues.map((opt) => {
    const count = opt.values.length;
    const label = opt.name.trim().toLowerCase();
    const plural =
      count === 1
        ? label
        : label.endsWith("s")
          ? label
          : `${label}s`;
    return `${count} ${plural}`;
  });
  return { parts, total: combinationCount(options) };
}

export function fingerprintValues(values: string[]): string {
  return values.join("\u0001");
}

export function cartesianCombinations(
  options: ProductOption[]
): string[][] {
  const withValues = options.filter((o) => o.name.trim() && o.values.length > 0);
  if (withValues.length === 0) return [];

  return withValues.reduce<string[][]>(
    (acc, opt) => {
      if (acc.length === 0) {
        return opt.values.map((v) => [v]);
      }
      const next: string[][] = [];
      for (const prefix of acc) {
        for (const value of opt.values) {
          next.push([...prefix, value]);
        }
      }
      return next;
    },
    []
  );
}

function skuCode(value: string): string {
  return value
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 12);
}

export function generateVariantSku(
  productSku: string,
  values: string[]
): string {
  const prefix = productSku.trim().toUpperCase() || "SKU";
  const suffix = values.map(skuCode).filter(Boolean).join("-");
  return suffix ? `${prefix}-${suffix}` : prefix;
}

export function buildVariantsFromOptions(
  options: ProductOption[],
  existing: WizardVariant[],
  defaults: { sku: string; price: string; stock: string }
): WizardVariant[] {
  const combos = cartesianCombinations(options);
  const existingByKey = new Map(
    existing.map((v) => [fingerprintValues(v.values), v])
  );

  return combos.map((values) => {
    const key = fingerprintValues(values);
    const prev = existingByKey.get(key);
    if (prev) {
      return { ...prev, values };
    }
    return {
      id: crypto.randomUUID(),
      values,
      sku: generateVariantSku(defaults.sku, values),
      price: defaults.price,
      stock: defaults.stock || "0",
      enabled: true,
    };
  });
}

export function buildSingleVariant(
  inventory: { sku: string; price: string; stock: string },
  existing: WizardVariant[]
): WizardVariant[] {
  const prev = existing[0];
  return [
    {
      id: prev?.id ?? crypto.randomUUID(),
      values: ["Default"],
      sku: inventory.sku.trim() || prev?.sku || "",
      price: inventory.price.trim() || prev?.price || "",
      stock: inventory.stock.trim() || prev?.stock || "0",
      enabled: true,
    },
  ];
}

export function findVisualOption(
  options: ProductOption[],
  preferredId: string | null
): ProductOption | null {
  const usable = options.filter((o) => o.name.trim() && o.values.length > 0);
  if (usable.length === 0) return null;

  if (preferredId) {
    const preferred = usable.find((o) => o.id === preferredId);
    if (preferred) return preferred;
  }

  const color = usable.find((o) => o.name.trim().toLowerCase() === "color");
  return color ?? usable[0];
}

export function categoryPath(
  categories: { categoryId: number; name: string; children?: unknown[] }[],
  categoryId: number,
  parentPath: string[] = []
): string[] | null {
  for (const category of categories) {
    const path = [...parentPath, category.name];
    if (category.categoryId === categoryId) return path;
    if (category.children?.length) {
      const found = categoryPath(
        category.children as {
          categoryId: number;
          name: string;
          children?: unknown[];
        }[],
        categoryId,
        path
      );
      if (found) return found;
    }
  }
  return null;
}
