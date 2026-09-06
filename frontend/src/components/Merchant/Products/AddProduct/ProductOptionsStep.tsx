"use client";

import { useState } from "react";
import type { ProductOption, SingleInventory } from "./types";
import { compactInputClassName, inputClassName, withInputError } from "./types";
import { variantPreviewParts } from "./variantMath";

type ProductOptionsStepProps = {
  hasOptions: boolean;
  options: ProductOption[];
  singleInventory: SingleInventory;
  fieldErrors: Record<string, string>;
  onHasOptionsChange: (value: boolean) => void;
  onOptionsChange: (options: ProductOption[]) => void;
  onSingleInventoryChange: (patch: Partial<SingleInventory>) => void;
};

export default function ProductOptionsStep({
  hasOptions,
  options,
  singleInventory,
  fieldErrors,
  onHasOptionsChange,
  onOptionsChange,
  onSingleInventoryChange,
}: ProductOptionsStepProps) {
  const [draftValues, setDraftValues] = useState<Record<string, string>>({});
  const preview = variantPreviewParts(options);

  const updateOption = (id: string, patch: Partial<ProductOption>) => {
    onOptionsChange(
      options.map((opt) => (opt.id === id ? { ...opt, ...patch } : opt))
    );
  };

  const addValue = (optionId: string) => {
    const raw = (draftValues[optionId] ?? "").trim();
    if (!raw) return;
    const option = options.find((o) => o.id === optionId);
    if (!option) return;
    if (option.values.some((v) => v.toLowerCase() === raw.toLowerCase())) {
      setDraftValues((prev) => ({ ...prev, [optionId]: "" }));
      return;
    }
    updateOption(optionId, { values: [...option.values, raw] });
    setDraftValues((prev) => ({ ...prev, [optionId]: "" }));
  };

  const removeValue = (optionId: string, value: string) => {
    const option = options.find((o) => o.id === optionId);
    if (!option) return;
    updateOption(optionId, {
      values: option.values.filter((v) => v !== value),
    });
  };

  const removeOption = (optionId: string) => {
    if (options.length <= 1) return;
    onOptionsChange(options.filter((o) => o.id !== optionId));
  };

  const addOption = () => {
    onOptionsChange([
      ...options,
      { id: crypto.randomUUID(), name: "", values: [] },
    ]);
  };

  return (
    <div>
      <h3 className="font-medium text-lg text-dark mb-2.5">
        Does this product have different options?
      </h3>

      <div className="flex flex-col gap-2.5 mb-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="radio"
            name="hasOptions"
            className="mt-1 accent-blue"
            checked={hasOptions}
            onChange={() => onHasOptionsChange(true)}
          />
          <span className="text-custom-sm text-dark">
            Yes, this product has multiple options (e.g. size, color)
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="radio"
            name="hasOptions"
            className="mt-1 accent-blue"
            checked={!hasOptions}
            onChange={() => onHasOptionsChange(false)}
          />
          <span className="text-custom-sm text-dark">
            No, this product has only one version
          </span>
        </label>
      </div>

      {hasOptions ? (
        <>
          <h4 className="font-medium text-dark mb-2.5">Product options</h4>
          <p className="text-custom-sm text-dark-4 mb-5">
            Add the options and values for this product. These will be used to
            generate variants.
          </p>

          <div className="flex flex-col gap-5">
            {options.map((option) => (
              <div
                key={option.id}
                className="rounded-md border border-gray-3 bg-white p-5"
              >
                <div className="mb-5">
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <label
                      htmlFor={`option-name-${option.id}`}
                      className="block text-dark"
                    >
                      Option name
                    </label>
                    <button
                      type="button"
                      aria-label="Remove option"
                      onClick={() => removeOption(option.id)}
                      disabled={options.length <= 1}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-red hover:bg-gray-1 disabled:opacity-40"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  <input
                    id={`option-name-${option.id}`}
                    type="text"
                    value={option.name}
                    onChange={(e) =>
                      updateOption(option.id, { name: e.target.value })
                    }
                    placeholder="e.g. Color"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor={`option-value-${option.id}`}
                    className="mb-2.5 block text-dark"
                  >
                    Values
                  </label>
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <input
                      id={`option-value-${option.id}`}
                      type="text"
                      value={draftValues[option.id] ?? ""}
                      onChange={(e) =>
                        setDraftValues((prev) => ({
                          ...prev,
                          [option.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addValue(option.id);
                        }
                      }}
                      placeholder="e.g. Black"
                      className={`${compactInputClassName} max-w-xs`}
                    />
                    <button
                      type="button"
                      onClick={() => addValue(option.id)}
                      className="text-custom-sm font-medium text-blue hover:text-blue-dark"
                    >
                      + Add value
                    </button>
                  </div>

                  {option.values.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {option.values.map((value) => (
                        <span
                          key={value}
                          className="inline-flex items-center gap-1.5 rounded-md border border-gray-3 bg-white px-2.5 py-1 text-custom-sm text-dark"
                        >
                          {value}
                          <button
                            type="button"
                            aria-label={`Remove ${value}`}
                            onClick={() => removeValue(option.id, value)}
                            className="text-dark-4 hover:text-red"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addOption}
            className="mt-5 text-custom-sm font-medium text-blue hover:text-blue-dark"
          >
            + Add another option
          </button>

          {fieldErrors.options ? (
            <p className="mt-3 text-custom-sm text-red">{fieldErrors.options}</p>
          ) : null}

          {preview.total > 0 ? (
            <div className="mt-6 rounded-md border border-blue/20 bg-blue/5 px-4 py-3 text-custom-sm text-dark">
              <p>
                <span className="font-medium text-blue">Variant preview:</span>{" "}
                {preview.parts.join(" × ")} ={" "}
                <span className="font-medium">
                  {preview.total} possible variants
                </span>
                . You can review and disable combinations in the next step.
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <div className="rounded-md border border-gray-3 bg-white p-5">
          <p className="mb-5 text-custom-sm text-dark-4">
            No variants will be generated. This product will have one purchasable
            version.
          </p>
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="singleSku" className="mb-2.5 block">
                SKU <span className="text-red">*</span>
              </label>
              <input
                id="singleSku"
                type="text"
                value={singleInventory.sku}
                onChange={(e) =>
                  onSingleInventoryChange({ sku: e.target.value })
                }
                placeholder="e.g. TSHIRT-001"
                className={withInputError(
                  inputClassName,
                  Boolean(fieldErrors.singleSku)
                )}
                autoCapitalize="characters"
                spellCheck={false}
              />
              {fieldErrors.singleSku ? (
                <p className="mt-2 text-custom-sm text-red">
                  {fieldErrors.singleSku}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="singlePrice" className="mb-2.5 block">
                Price <span className="text-red">*</span>
              </label>
              <input
                id="singlePrice"
                type="text"
                inputMode="decimal"
                value={singleInventory.price}
                onChange={(e) =>
                  onSingleInventoryChange({ price: e.target.value })
                }
                className={withInputError(
                  inputClassName,
                  Boolean(fieldErrors.singlePrice)
                )}
                placeholder="e.g. 29.99"
              />
              {fieldErrors.singlePrice ? (
                <p className="mt-2 text-custom-sm text-red">
                  {fieldErrors.singlePrice}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="singleStock" className="mb-2.5 block">
                Stock Quantity <span className="text-red">*</span>
              </label>
              <input
                id="singleStock"
                type="text"
                inputMode="numeric"
                value={singleInventory.stock}
                onChange={(e) =>
                  onSingleInventoryChange({ stock: e.target.value })
                }
                placeholder="e.g. 10"
                className={withInputError(
                  inputClassName,
                  Boolean(fieldErrors.singleStock)
                )}
              />
              {fieldErrors.singleStock ? (
                <p className="mt-2 text-custom-sm text-red">
                  {fieldErrors.singleStock}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
