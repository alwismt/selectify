"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSiteConfig } from "@/app/context/SiteConfigContext";
import { imagesFromVariantFiles } from "@/lib/editableImage";
import {
  formatMinorToMajorInput,
  majorPriceInvalidMessage,
  parseMajorAmountToMinor,
} from "@/lib/format";
import { merchantProductHref } from "@/lib/productPath";
import {
  formatOptionLabel,
  isSyntheticProductOption,
  sortByPosition,
  visibleProductOptions,
} from "@/lib/variantOptions";
import { availableVariantQuantity } from "@/types/api/variant";
import type {
  MerchantApiProductOption,
  MerchantApiProductVariant,
} from "@/types/merchantProduct";
import EditableImageGallery from "./EditableImageGallery";
import { merchantInputClassName, withInputError } from "./formStyles";
import { useEditableImages } from "./useEditableImages";

export const variantFormInputClassName = merchantInputClassName;

type VariantFormState = {
  sku: string;
  /** Major-unit decimal string for the price input. */
  priceAmount: string;
  stockQuantity: string;
  /** option_id → option_value_id */
  selectedByOptionId: Record<number, number>;
};

type VariantFormProps = {
  mode: "create" | "edit";
  productId: number;
  productSlug: string;
  variant?: MerchantApiProductVariant;
};

const KNOWN_FIELD_KEYS = ["sku", "price", "quantity", "option_value_ids"] as const;

function formFromVariant(
  variant: MerchantApiProductVariant | undefined,
  minorUnit: number
): VariantFormState {
  if (!variant) {
    return {
      sku: "",
      priceAmount: "",
      stockQuantity: "",
      selectedByOptionId: {},
    };
  }

  const selectedByOptionId: Record<number, number> = {};
  for (const ov of variant.product_variant_option_values ?? []) {
    selectedByOptionId[ov.option_id] = ov.option_value_id;
  }

  return {
    sku: variant.sku,
    priceAmount: formatMinorToMajorInput(variant.price_amount, minorUnit),
    stockQuantity: String(variant.stock_quantity),
    selectedByOptionId,
  };
}

export default function VariantForm({
  mode,
  productId,
  productSlug,
  variant,
}: VariantFormProps) {
  const router = useRouter();
  const { currency } = useSiteConfig();
  const minorUnit = currency?.minorUnit ?? 2;
  const [form, setForm] = useState<VariantFormState>(() =>
    formFromVariant(variant, minorUnit)
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [options, setOptions] = useState<MerchantApiProductOption[] | null>(
    mode === "create" ? null : []
  );
  const [optionsError, setOptionsError] = useState<string | null>(null);
  const [optionsLoading, setOptionsLoading] = useState(mode === "create");

  const {
    images,
    error: imageError,
    addFiles,
    remove,
    setPrimary,
    isDirty: imagesDirty,
  } = useEditableImages(imagesFromVariantFiles(variant?.files ?? []));

  useEffect(() => {
    if (mode !== "create") return;
    let cancelled = false;
    (async () => {
      setOptionsLoading(true);
      setOptionsError(null);
      try {
        const res = await fetch(
          `/api/merchant/products/${productId}/options`,
          { method: "GET", credentials: "include", cache: "no-store" }
        );
        if (!res.ok) {
          if (!cancelled) {
            setOptionsError("Unable to load product options.");
            setOptions([]);
          }
          return;
        }
        const data: unknown = await res.json();
        if (!cancelled) {
          setOptions(Array.isArray(data) ? (data as MerchantApiProductOption[]) : []);
        }
      } catch {
        if (!cancelled) {
          setOptionsError("Unable to load product options.");
          setOptions([]);
        }
      } finally {
        if (!cancelled) setOptionsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, productId]);

  const realOptions = useMemo(
    () => visibleProductOptions(options ?? []),
    [options]
  );
  const syntheticOnly = useMemo(() => {
    if (!options || options.length === 0) return false;
    return options.every(isSyntheticProductOption);
  }, [options]);
  const noOptionsConfigured =
    mode === "create" &&
    !optionsLoading &&
    options !== null &&
    options.length === 0;
  const canCreate =
    mode === "create" &&
    !optionsLoading &&
    !optionsError &&
    (realOptions.length > 0 || syntheticOnly);

  const reservedQuantity = variant?.reserved_quantity ?? 0;
  const stockQuantity = Number(form.stockQuantity);
  const available = useMemo(() => {
    const stock = Number.isFinite(stockQuantity) ? stockQuantity : 0;
    return availableVariantQuantity({
      stock_quantity: stock,
      reserved_quantity: reservedQuantity,
    });
  }, [stockQuantity, reservedQuantity]);

  const detailsHref = productSlug
    ? merchantProductHref(productId, productSlug)
    : "/merchant/products";

  const editOptionLabel = formatOptionLabel(
    variant?.product_variant_option_values
  );

  const isDirty = useMemo(() => {
    const initial = formFromVariant(variant, minorUnit);
    const formDirty =
      form.sku !== initial.sku ||
      form.priceAmount !== initial.priceAmount ||
      form.stockQuantity !== initial.stockQuantity ||
      JSON.stringify(form.selectedByOptionId) !==
        JSON.stringify(initial.selectedByOptionId);
    return formDirty || (mode === "edit" && imagesDirty);
  }, [form, variant, minorUnit, imagesDirty, mode]);

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleCancel = () => {
    if (
      isDirty &&
      !window.confirm("You have unsaved changes. Discard them and leave?")
    ) {
      return;
    }
    router.push(detailsHref);
  };

  const resolveOptionValueIds = (): number[] | null => {
    if (syntheticOnly && options) {
      const synthetic = sortByPosition(options).find(isSyntheticProductOption);
      const value = sortByPosition(synthetic?.product_option_values ?? [])[0];
      return value ? [value.id] : null;
    }
    const ids: number[] = [];
    for (const option of realOptions) {
      const selected = form.selectedByOptionId[option.id];
      if (!selected) return null;
      const values = option.product_option_values ?? [];
      if (!values.some((v) => v.id === selected)) return null;
      ids.push(selected);
    }
    return ids;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (mode !== "create" || isSubmitting || !canCreate) return;

    setFormError(null);

    const localErrors: Record<string, string> = {};
    if (!form.sku.trim()) {
      localErrors.sku = "This field is required";
    }

    const priceMinor = parseMajorAmountToMinor(form.priceAmount, minorUnit);
    if (!form.priceAmount.trim()) {
      localErrors.price = "This field is required";
    } else if (priceMinor == null) {
      localErrors.price = majorPriceInvalidMessage(minorUnit);
    }

    const quantityRaw = form.stockQuantity.trim();
    const quantity = Number(quantityRaw);
    if (!quantityRaw) {
      localErrors.quantity = "This field is required";
    } else if (!Number.isInteger(quantity) || quantity <= 0) {
      localErrors.quantity = "Invalid value";
    }

    const optionValueIds = resolveOptionValueIds();
    if (!optionValueIds || optionValueIds.length === 0) {
      localErrors.option_value_ids =
        realOptions.length > 0
          ? "Select one value for each option."
          : "Product options are not ready for variant creation.";
    }

    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});

    try {
      const res = await fetch(`/api/merchant/products/${productId}/variants`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          sku: form.sku.trim(),
          price: priceMinor,
          quantity,
          option_value_ids: optionValueIds,
        }),
      });

      const data: unknown = await res.json().catch(() => null);

      if (res.status === 400) {
        if (
          data &&
          typeof data === "object" &&
          !Array.isArray(data) &&
          "message" in data &&
          typeof (data as { message: unknown }).message === "string"
        ) {
          setFormError((data as { message: string }).message);
          return;
        }
        if (
          data &&
          typeof data === "object" &&
          !Array.isArray(data) &&
          Object.values(data).every((v) => typeof v === "string")
        ) {
          const fieldErrorsMap = data as Record<string, string>;
          setFieldErrors(fieldErrorsMap);
          const unknown = Object.entries(fieldErrorsMap).filter(
            ([key]) =>
              !(KNOWN_FIELD_KEYS as readonly string[]).includes(key)
          );
          if (unknown.length > 0) {
            setFormError(unknown.map(([, message]) => message).join(" "));
          }
          return;
        }
        setFormError("Validation failed. Please check your input.");
        return;
      }

      if (res.status !== 201) {
        setFormError("Failed to create variant. Please try again.");
        return;
      }

      router.push(detailsHref);
      router.refresh();
    } catch {
      setFormError("Failed to create variant. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = mode === "create" ? "Add Variant" : "Edit Variant";
  const saveLabel = mode === "create" ? "Add Variant" : "Save Variant";
  const helperText =
    mode === "edit" ? "Variant updates are not available yet." : null;
  const priceHelper = currency
    ? `Enter amount in ${currency.code} (e.g. 399.99).`
    : "Enter the price in major units.";
  const submitDisabled =
    mode === "edit" || isSubmitting || !canCreate || optionsLoading;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full min-w-0 bg-white rounded-xl shadow-1 py-9.5 px-4 sm:px-7.5 xl:px-10"
    >
      <button
        type="button"
        onClick={handleCancel}
        className="inline-flex text-custom-sm font-medium text-dark-4 hover:text-blue mb-5"
      >
        ← Back to Product
      </button>

      <h2 className="font-medium text-xl sm:text-2xl text-dark mb-7.5">
        {title}
      </h2>

      <div className="mb-5">
        <label htmlFor="variantSku" className="block mb-2.5">
          SKU
        </label>
        <input
          type="text"
          id="variantSku"
          name="variantSku"
          value={form.sku}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, sku: e.target.value }));
            clearFieldError("sku");
            setFormError(null);
          }}
          placeholder="e.g. TSHIRT-001-BLK-M"
          className={withInputError(
            variantFormInputClassName,
            Boolean(fieldErrors.sku)
          )}
        />
        {fieldErrors.sku ? (
          <p className="mt-2 text-custom-sm text-red">{fieldErrors.sku}</p>
        ) : null}
      </div>

      <div className="mb-5">
        <label htmlFor="variantPrice" className="block mb-2.5">
          Price
        </label>
        <input
          type="text"
          inputMode="decimal"
          id="variantPrice"
          name="variantPrice"
          value={form.priceAmount}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, priceAmount: e.target.value }));
            clearFieldError("price");
            setFormError(null);
          }}
          placeholder="e.g. 29.99"
          className={withInputError(
            variantFormInputClassName,
            Boolean(fieldErrors.price)
          )}
        />
        <p className="mt-1.5 text-custom-sm text-dark-4">{priceHelper}</p>
        {fieldErrors.price ? (
          <p className="mt-2 text-custom-sm text-red">{fieldErrors.price}</p>
        ) : null}
      </div>

      <div className="mb-5">
        <label htmlFor="variantStock" className="block mb-2.5">
          Stock Quantity
        </label>
        <input
          type="number"
          id="variantStock"
          name="variantStock"
          value={form.stockQuantity}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, stockQuantity: e.target.value }));
            clearFieldError("quantity");
            setFormError(null);
          }}
          placeholder="e.g. 10"
          min={1}
          className={withInputError(
            variantFormInputClassName,
            Boolean(fieldErrors.quantity)
          )}
        />
        {fieldErrors.quantity ? (
          <p className="mt-2 text-custom-sm text-red">{fieldErrors.quantity}</p>
        ) : null}
      </div>

      {mode === "edit" && (
        <div className="flex flex-col lg:flex-row gap-5 sm:gap-8 mb-5">
          <div className="w-full">
            <label htmlFor="variantReserved" className="block mb-2.5">
              Reserved Quantity
            </label>
            <input
              type="text"
              id="variantReserved"
              name="variantReserved"
              value={String(reservedQuantity)}
              readOnly
              className={variantFormInputClassName}
            />
          </div>
          <div className="w-full">
            <label htmlFor="variantAvailable" className="block mb-2.5">
              Available
            </label>
            <input
              type="text"
              id="variantAvailable"
              name="variantAvailable"
              value={String(available)}
              readOnly
              className={variantFormInputClassName}
            />
          </div>
        </div>
      )}

      {mode === "edit" ? (
        <div className="mb-5">
          <p className="block mb-2.5 font-medium text-dark">Options</p>
          <p className="text-custom-sm text-dark">
            {editOptionLabel || "—"}
          </p>
        </div>
      ) : optionsLoading ? (
        <p className="mb-5 text-custom-sm text-dark-4">Loading options…</p>
      ) : optionsError ? (
        <p className="mb-5 text-custom-sm text-red">{optionsError}</p>
      ) : noOptionsConfigured ? (
        <div className="mb-5 rounded-md bg-gray-1 p-4">
          <p className="text-custom-sm text-dark mb-2">
            This product has no options configured. Configure options before
            adding variants.
          </p>
          <Link
            href={detailsHref}
            className="inline-flex text-custom-sm font-medium text-blue hover:underline"
          >
            Back to product
          </Link>
        </div>
      ) : syntheticOnly ? (
        <p className="mb-5 text-custom-sm text-dark-4">
          This product has a single inventory variant (no customer-facing
          options).
        </p>
      ) : (
        <div className="mb-5 space-y-4">
          <p className="font-medium text-dark">Options</p>
          {realOptions.map((option) => {
            const values = sortByPosition(option.product_option_values ?? []);
            return (
              <div key={option.id}>
                <label
                  htmlFor={`option-${option.id}`}
                  className="block mb-2.5"
                >
                  {option.name}
                </label>
                <select
                  id={`option-${option.id}`}
                  value={form.selectedByOptionId[option.id] ?? ""}
                  onChange={(e) => {
                    const valueId = Number(e.target.value);
                    setForm((prev) => ({
                      ...prev,
                      selectedByOptionId: {
                        ...prev.selectedByOptionId,
                        [option.id]: valueId,
                      },
                    }));
                    clearFieldError("option_value_ids");
                    setFormError(null);
                  }}
                  className={withInputError(
                    variantFormInputClassName,
                    Boolean(fieldErrors.option_value_ids)
                  )}
                >
                  <option value="">Select {option.name}</option>
                  {values.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.value}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
          {fieldErrors.option_value_ids ? (
            <p className="text-custom-sm text-red">
              {fieldErrors.option_value_ids}
            </p>
          ) : null}
        </div>
      )}

      {mode === "edit" ? (
        <EditableImageGallery
          title="Variant Images"
          size="md"
          images={images}
          onAdd={addFiles}
          onRemove={remove}
          onSetPrimary={setPrimary}
          error={imageError}
        />
      ) : null}

      {formError ? (
        <p className="mt-8 mb-4 text-custom-sm text-red">{formError}</p>
      ) : helperText ? (
        <p className="mt-8 mb-4 text-custom-sm text-dark-4">{helperText}</p>
      ) : (
        <div className="mt-8 mb-4" />
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitDisabled}
          className={
            submitDisabled
              ? "inline-flex font-medium text-white py-3 px-7 rounded-md bg-gray-4 cursor-not-allowed"
              : "inline-flex font-medium text-white bg-blue py-3 px-7 rounded-md ease-out duration-200 hover:bg-blue-dark"
          }
        >
          {isSubmitting ? "Saving…" : saveLabel}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="inline-flex font-medium text-dark bg-gray-2 py-3 px-7 rounded-md ease-out duration-200 hover:bg-gray-3"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
