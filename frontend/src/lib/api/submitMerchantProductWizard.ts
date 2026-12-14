import {
  parseMajorAmountToMinor,
} from "@/lib/format";
import {
  buildOptionValueIdMap,
  resolveOptionValueIdsForCombination,
  validateVariantOptionSelections,
} from "@/lib/variantOptions";
import type { MerchantApiProductOption } from "@/types/merchantProduct";
import type {
  ProductOption,
  SingleInventory,
  WizardVariant,
} from "@/components/Merchant/Products/AddProduct/types";
import type { EditableImage } from "@/lib/editableImage";

export type WizardSubmitStage = "product" | "options" | "variants";

export type WizardSubmitInput = {
  info: {
    name: string;
    description: string;
    sku: string;
    price: string;
  };
  categoryIds: number[];
  hasOptions: boolean;
  options: ProductOption[];
  singleInventory: SingleInventory;
  variants: WizardVariant[];
  productImages: EditableImage[];
  minorUnit: number;
  createdProductId: number | null;
  createdVariantSkus: string[];
};

export type WizardSubmitResult =
  | { ok: true; productId: number }
  | {
      ok: false;
      stage: WizardSubmitStage;
      error: string;
      productId: number | null;
      createdVariantSkus: string[];
    };

async function parseErrorMessage(res: Response): Promise<string> {
  const data: unknown = await res.json().catch(() => null);
  if (
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    "message" in data &&
    typeof (data as { message: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }
  if (
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    Object.values(data).every((v) => typeof v === "string")
  ) {
    return Object.values(data as Record<string, string>).join(" ");
  }
  return `Request failed (${res.status})`;
}

async function createProduct(
  input: WizardSubmitInput
): Promise<{ ok: true; productId: number } | { ok: false; error: string }> {
  const priceMinor = parseMajorAmountToMinor(input.info.price, input.minorUnit);
  if (priceMinor == null) {
    return { ok: false, error: "Invalid product price." };
  }

  const primaryImage =
    input.productImages.find((img) => img.isPrimary) ?? input.productImages[0];
  if (!primaryImage?.file) {
    return { ok: false, error: "A product image file is required." };
  }

  const formData = new FormData();
  formData.append("name", input.info.name.trim());
  formData.append("description", input.info.description);
  formData.append("sku", input.info.sku.trim());
  formData.append("price", String(priceMinor));
  for (const id of input.categoryIds) {
    formData.append("categoryIds", String(id));
  }
  formData.append("image", primaryImage.file);

  const res = await fetch("/api/merchant/products", {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  if (res.status !== 201) {
    return { ok: false, error: await parseErrorMessage(res) };
  }

  const data: unknown = await res.json().catch(() => null);
  const productId =
    data &&
    typeof data === "object" &&
    "productId" in data &&
    typeof (data as { productId: unknown }).productId === "number"
      ? (data as { productId: number }).productId
      : null;

  if (!productId) {
    return { ok: false, error: "Product created but response was invalid." };
  }
  return { ok: true, productId };
}

async function createOptions(
  productId: number,
  hasOptions: boolean,
  options: ProductOption[]
): Promise<
  | { ok: true; options: MerchantApiProductOption[] }
  | { ok: false; error: string }
> {
  const body = hasOptions
    ? {
        options: options.map((o, index) => ({
          name: o.name.trim(),
          position: index,
          values: o.values.map((v) => v.trim()).filter(Boolean),
        })),
      }
    : {
        options: [{ name: "Title", position: 0, values: ["Default"] }],
      };

  const res = await fetch(`/api/merchant/products/${productId}/options`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.status !== 201) {
    return { ok: false, error: await parseErrorMessage(res) };
  }

  const data: unknown = await res.json().catch(() => null);
  if (!Array.isArray(data)) {
    return { ok: false, error: "Options created but response was invalid." };
  }
  return { ok: true, options: data as MerchantApiProductOption[] };
}

async function createVariant(
  productId: number,
  payload: {
    sku: string;
    price: number;
    quantity: number;
    option_value_ids: number[];
  }
): Promise<{ ok: true } | { ok: false; error: string }> {
  const res = await fetch(`/api/merchant/products/${productId}/variants`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (res.status !== 201) {
    return { ok: false, error: await parseErrorMessage(res) };
  }
  return { ok: true };
}

async function loadOrCreateOptions(
  productId: number,
  hasOptions: boolean,
  options: ProductOption[]
): Promise<
  | { ok: true; options: MerchantApiProductOption[] }
  | { ok: false; error: string }
> {
  const getRes = await fetch(`/api/merchant/products/${productId}/options`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });
  if (getRes.ok) {
    const existing: unknown = await getRes.json().catch(() => null);
    if (Array.isArray(existing) && existing.length > 0) {
      return { ok: true, options: existing as MerchantApiProductOption[] };
    }
  }

  return createOptions(productId, hasOptions, options);
}

/**
 * Multi-request product create: product → options → variants.
 * Reuses createdProductId on retry; skips variant SKUs already created.
 * Loads existing options via GET when retrying after a partial success.
 */
export async function submitMerchantProductWizard(
  input: WizardSubmitInput
): Promise<WizardSubmitResult> {
  let productId = input.createdProductId;
  const createdVariantSkus = [...input.createdVariantSkus];

  if (!productId) {
    const productResult = await createProduct(input);
    if (productResult.ok === false) {
      return {
        ok: false,
        stage: "product",
        error: productResult.error,
        productId: null,
        createdVariantSkus,
      };
    }
    productId = productResult.productId;
  }

  const optionsResult = await loadOrCreateOptions(
    productId,
    input.hasOptions,
    input.options
  );
  if (optionsResult.ok === false) {
    return {
      ok: false,
      stage: "options",
      error: optionsResult.error,
      productId,
      createdVariantSkus,
    };
  }

  const maps = buildOptionValueIdMap(optionsResult.options);

  const enabledVariants = input.hasOptions
    ? input.variants.filter((v) => v.enabled)
    : [
        {
          id: "single",
          values: ["Default"],
          sku: input.singleInventory.sku.trim() || input.info.sku.trim(),
          price: input.singleInventory.price || input.info.price,
          stock: input.singleInventory.stock || "0",
          enabled: true,
        } satisfies WizardVariant,
      ];

  const optionNamesInOrder = input.hasOptions
    ? input.options.map((o) => o.name.trim())
    : ["Title"];

  const resolved: { variant: WizardVariant; optionValueIds: number[] }[] = [];

  for (const variant of enabledVariants) {
    if (createdVariantSkus.includes(variant.sku.trim().toUpperCase())) {
      continue;
    }

    const valuesInOrder = input.hasOptions ? variant.values : ["Default"];

    const resolvedIds = resolveOptionValueIdsForCombination(
      maps,
      optionNamesInOrder,
      valuesInOrder
    );
    if (resolvedIds.ok === false) {
      return {
        ok: false,
        stage: "variants",
        error: resolvedIds.error,
        productId,
        createdVariantSkus,
      };
    }
    resolved.push({ variant, optionValueIds: resolvedIds.optionValueIds });
  }

  const validation = validateVariantOptionSelections(
    maps,
    resolved.map((r) => ({ optionValueIds: r.optionValueIds }))
  );
  if (validation.ok === false) {
    return {
      ok: false,
      stage: "variants",
      error: validation.error,
      productId,
      createdVariantSkus,
    };
  }

  for (const item of resolved) {
    const priceMinor = parseMajorAmountToMinor(
      item.variant.price,
      input.minorUnit
    );
    const quantity = Number(item.variant.stock);
    if (priceMinor == null || !Number.isInteger(quantity) || quantity <= 0) {
      return {
        ok: false,
        stage: "variants",
        error: `Invalid price or stock for SKU ${item.variant.sku}.`,
        productId,
        createdVariantSkus,
      };
    }

    const variantResult = await createVariant(productId, {
      sku: item.variant.sku.trim(),
      price: priceMinor,
      quantity,
      option_value_ids: item.optionValueIds,
    });

    if (variantResult.ok === false) {
      return {
        ok: false,
        stage: "variants",
        error: `${variantResult.error} (SKU ${item.variant.sku})`,
        productId,
        createdVariantSkus,
      };
    }

    createdVariantSkus.push(item.variant.sku.trim().toUpperCase());
  }

  return { ok: true, productId };
}
