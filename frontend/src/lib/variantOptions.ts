import type { ApiVariantOptionValue } from "@/types/api/variant";
import type {
  MerchantApiProductOption,
  MerchantApiProductOptionValue,
  MerchantApiVariantOptionValue,
} from "@/types/merchantProduct";

export type VariantOptionValueLike = {
  name: string;
  value: string;
  position: number;
  option_id?: number;
  option_value_id?: number;
};

const SYNTHETIC_OPTION_NAME = "Title";
const SYNTHETIC_OPTION_VALUE = "Default";

export function isSyntheticTitleDefaultOption(
  name: string,
  value?: string
): boolean {
  if (name.trim().toLowerCase() !== SYNTHETIC_OPTION_NAME.toLowerCase()) {
    return false;
  }
  if (value === undefined) return true;
  return value.trim().toLowerCase() === SYNTHETIC_OPTION_VALUE.toLowerCase();
}

export function isSyntheticProductOption(
  option: Pick<MerchantApiProductOption, "name"> & {
    product_option_values?: Pick<MerchantApiProductOptionValue, "value">[];
  }
): boolean {
  if (!isSyntheticTitleDefaultOption(option.name)) return false;
  const values = option.product_option_values ?? [];
  if (values.length === 0) return true;
  return values.every((v) => isSyntheticTitleDefaultOption(option.name, v.value));
}

/** Sort by position ascending (stable for equal positions). */
export function sortByPosition<T extends { position: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.position - b.position || 0);
}

/** Option values visible in customer/merchant UI (hides Title/Default). */
export function visibleOptionValues<T extends VariantOptionValueLike>(
  values: T[] | null | undefined
): T[] {
  return sortByPosition(values ?? []).filter(
    (v) => !isSyntheticTitleDefaultOption(v.name, v.value)
  );
}

/** Real (non-synthetic) product options, ordered by position. */
export function visibleProductOptions(
  options: MerchantApiProductOption[] | null | undefined
): MerchantApiProductOption[] {
  return sortByPosition(options ?? [])
    .filter((o) => !isSyntheticProductOption(o))
    .map((o) => ({
      ...o,
      product_option_values: sortByPosition(o.product_option_values ?? []),
    }));
}

/** Compatibility map for presentation (does not include synthetic Title/Default). */
export function optionValuesToMap(
  values: VariantOptionValueLike[] | null | undefined
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const v of visibleOptionValues(values)) {
    map[v.name] = v.value;
  }
  return map;
}

/** Merchant/shop label like "Color: Black · Size: M". Empty if only synthetic. */
export function formatOptionLabel(
  values: VariantOptionValueLike[] | null | undefined
): string {
  return visibleOptionValues(values)
    .map((v) => `${v.name}: ${v.value}`)
    .join(" · ");
}

export type OptionValueIdKey = string;

export function optionValueKey(optionName: string, value: string): OptionValueIdKey {
  return `${optionName.trim().toLowerCase()}\0${value.trim().toLowerCase()}`;
}

export type OptionValueIdMaps = {
  /** optionName + value → option_value_id */
  byNameValue: Map<OptionValueIdKey, number>;
  /** option_value_id → { option_id, optionName, value } */
  byValueId: Map<
    number,
    { optionId: number; optionName: string; value: string }
  >;
  /** optionName (lower) → option_id */
  optionIdByName: Map<string, number>;
  /** Real (non-synthetic) options in position order */
  realOptions: MerchantApiProductOption[];
};

/** Build ID maps from POST/GET options response — never rely on array indexes alone. */
export function buildOptionValueIdMap(
  options: MerchantApiProductOption[]
): OptionValueIdMaps {
  const byNameValue = new Map<OptionValueIdKey, number>();
  const byValueId = new Map<
    number,
    { optionId: number; optionName: string; value: string }
  >();
  const optionIdByName = new Map<string, number>();
  const realOptions = visibleProductOptions(options);

  for (const option of sortByPosition(options)) {
    optionIdByName.set(option.name.trim().toLowerCase(), option.id);
    for (const ov of sortByPosition(option.product_option_values ?? [])) {
      byNameValue.set(optionValueKey(option.name, ov.value), ov.id);
      byValueId.set(ov.id, {
        optionId: option.id,
        optionName: option.name,
        value: ov.value,
      });
    }
  }

  return { byNameValue, byValueId, optionIdByName, realOptions };
}

export function canonicalizeOptionValueIds(ids: number[]): string {
  return [...ids].sort((a, b) => a - b).join(",");
}

/**
 * Resolve wizard variant value strings (aligned to wizard option order / names)
 * to backend option_value_ids using the options response map.
 */
export function resolveOptionValueIdsForCombination(
  maps: OptionValueIdMaps,
  optionNamesInOrder: string[],
  valuesInOrder: string[]
): { ok: true; optionValueIds: number[] } | { ok: false; error: string } {
  if (optionNamesInOrder.length !== valuesInOrder.length) {
    return { ok: false, error: "Option/value count mismatch for variant." };
  }

  const optionValueIds: number[] = [];
  const seenOptionIds = new Set<number>();

  for (let i = 0; i < optionNamesInOrder.length; i++) {
    const name = optionNamesInOrder[i];
    const value = valuesInOrder[i];
    const valueId = maps.byNameValue.get(optionValueKey(name, value));
    if (valueId === undefined) {
      return {
        ok: false,
        error: `Could not resolve option value "${name}: ${value}".`,
      };
    }
    const meta = maps.byValueId.get(valueId);
    if (!meta) {
      return { ok: false, error: `Unknown option value id ${valueId}.` };
    }
    const expectedOptionId = maps.optionIdByName.get(name.trim().toLowerCase());
    if (expectedOptionId === undefined || meta.optionId !== expectedOptionId) {
      return {
        ok: false,
        error: `Value "${value}" does not belong to option "${name}".`,
      };
    }
    if (seenOptionIds.has(meta.optionId)) {
      return {
        ok: false,
        error: `Multiple values selected for option "${name}".`,
      };
    }
    seenOptionIds.add(meta.optionId);
    optionValueIds.push(valueId);
  }

  for (const real of maps.realOptions) {
    if (!seenOptionIds.has(real.id)) {
      return {
        ok: false,
        error: `Missing selection for option "${real.name}".`,
      };
    }
  }

  return { ok: true, optionValueIds };
}

export function validateVariantOptionSelections(
  maps: OptionValueIdMaps,
  combinations: { optionValueIds: number[] }[]
): { ok: true } | { ok: false; error: string } {
  const seen = new Set<string>();
  for (const combo of combinations) {
    const ids = combo.optionValueIds;
    const seenOptionIds = new Set<number>();

    for (const valueId of ids) {
      const meta = maps.byValueId.get(valueId);
      if (!meta) {
        return { ok: false, error: `Unknown option value id ${valueId}.` };
      }
      if (seenOptionIds.has(meta.optionId)) {
        return {
          ok: false,
          error: `Multiple values selected for option "${meta.optionName}".`,
        };
      }
      seenOptionIds.add(meta.optionId);
    }

    for (const real of maps.realOptions) {
      if (!seenOptionIds.has(real.id)) {
        return {
          ok: false,
          error: `Missing selection for option "${real.name}".`,
        };
      }
    }

    // Synthetic-only products: realOptions empty; still require exactly the Title/Default id(s)
    if (maps.realOptions.length === 0) {
      if (ids.length !== 1) {
        return {
          ok: false,
          error: "Optionless product must link exactly one default option value.",
        };
      }
    } else if (ids.length !== maps.realOptions.length) {
      return {
        ok: false,
        error: "Each variant must select exactly one value per option.",
      };
    }

    const key = canonicalizeOptionValueIds(ids);
    if (seen.has(key)) {
      return {
        ok: false,
        error: "Two variants resolve to the same option combination.",
      };
    }
    seen.add(key);
  }
  return { ok: true };
}

export type { ApiVariantOptionValue, MerchantApiVariantOptionValue };
