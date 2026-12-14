"use client";

import CategoryTreeSelector from "../CategoryTreeSelector";
import ProductDescriptionEditor from "../ProductDescriptionEditor";
import type { ApiCategory } from "@/types/category";
import type { ProductInfoState } from "./types";
import { inputClassName, withInputError } from "./types";

type ProductInfoStepProps = {
  info: ProductInfoState;
  categoryIds: number[];
  categories: ApiCategory[];
  currencyLabel: string;
  priceHelper: string;
  fieldErrors: Record<string, string>;
  onInfoChange: (patch: Partial<ProductInfoState>) => void;
  onCategoriesChange: (ids: number[]) => void;
};

export default function ProductInfoStep({
  info,
  categoryIds,
  categories,
  currencyLabel,
  priceHelper,
  fieldErrors,
  onInfoChange,
  onCategoriesChange,
}: ProductInfoStepProps) {
  return (
    <div>
      <div className="mb-5">
        <label htmlFor="productName" className="block mb-2.5">
          Name <span className="text-red">*</span>
        </label>
        <input
          type="text"
          id="productName"
          name="productName"
          value={info.name}
          onChange={(e) => onInfoChange({ name: e.target.value })}
          placeholder="e.g. Premium Cotton T-Shirt"
          className={withInputError(inputClassName, Boolean(fieldErrors.name))}
        />
        {fieldErrors.name ? (
          <p className="mt-2 text-custom-sm text-red">{fieldErrors.name}</p>
        ) : null}
      </div>

      <div className="mb-5">
        <label className="block mb-2.5">
          Description <span className="text-red">*</span>
        </label>
        <ProductDescriptionEditor
          value={info.description}
          onChange={(html) => onInfoChange({ description: html })}
          error={fieldErrors.description}
          placeholder="Start writing your product description..."
        />
      </div>

      <div className="mb-5">
        <label htmlFor="productSku" className="block mb-2.5">
          SKU <span className="text-red">*</span>
        </label>
        <input
          type="text"
          id="productSku"
          name="productSku"
          value={info.sku}
          onChange={(e) => onInfoChange({ sku: e.target.value })}
          placeholder="e.g. TSHIRT-001"
          className={withInputError(inputClassName, Boolean(fieldErrors.sku))}
          autoCapitalize="characters"
          spellCheck={false}
        />
        <p className="mt-2 text-custom-sm text-dark-4">
          Uppercase letters, numbers, hyphens, and underscores.
        </p>
        {fieldErrors.sku ? (
          <p className="mt-2 text-custom-sm text-red">{fieldErrors.sku}</p>
        ) : null}
      </div>

      <div className="mb-5">
        <label className="block mb-2.5">
          Categories <span className="text-red">*</span>
        </label>
        <p className="mb-2.5 text-custom-sm text-dark-4">
          Select at least one category. Use search to find nested categories.
        </p>
        <CategoryTreeSelector
          categories={categories}
          selectedIds={categoryIds}
          onChange={onCategoriesChange}
          error={fieldErrors.categoryIds ?? null}
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-5 sm:gap-8 mb-5">
        <div className="w-full">
          <label htmlFor="productPrice" className="block mb-2.5">
            Price <span className="text-red">*</span>
          </label>
          <input
            type="text"
            inputMode="decimal"
            id="productPrice"
            name="productPrice"
            value={info.price}
            onChange={(e) => onInfoChange({ price: e.target.value })}
            placeholder="e.g. 29.99"
            className={withInputError(
              inputClassName,
              Boolean(fieldErrors.price)
            )}
          />
          <p className="mt-2 text-custom-sm text-dark-4">{priceHelper}</p>
          {fieldErrors.price ? (
            <p className="mt-2 text-custom-sm text-red">{fieldErrors.price}</p>
          ) : null}
        </div>
        <div className="w-full">
          <label htmlFor="productCurrency" className="block mb-2.5">
            Currency
          </label>
          <input
            type="text"
            id="productCurrency"
            name="productCurrency"
            value={currencyLabel}
            readOnly
            className={inputClassName}
          />
        </div>
      </div>
    </div>
  );
}
