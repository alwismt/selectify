"use client";

import { useMemo, useState } from "react";
import type { WizardVariant } from "./types";
import { compactInputClassName, inputClassName } from "./types";
import { generateVariantSku } from "./variantMath";

type ProductVariantsStepProps = {
  variants: WizardVariant[];
  productSku: string;
  fieldErrors: Record<string, string>;
  onVariantsChange: (variants: WizardVariant[]) => void;
};

const PAGE_SIZE = 10;

const disabledInputClassName = compactInputClassName;

export default function ProductVariantsStep({
  variants,
  productSku,
  fieldErrors,
  onVariantsChange,
}: ProductVariantsStepProps) {
  const [page, setPage] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkPrice, setBulkPrice] = useState("");
  const [bulkStock, setBulkStock] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const totalPages = Math.max(1, Math.ceil(variants.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const pageStart = safePage * PAGE_SIZE;
  const pageVariants = useMemo(
    () => variants.slice(pageStart, pageStart + PAGE_SIZE),
    [variants, pageStart]
  );

  const activePageVariants = useMemo(
    () => pageVariants.filter((v) => v.enabled),
    [pageVariants]
  );

  const editing = variants.find((v) => v.id === editingId) ?? null;

  const toggleSelect = (id: string) => {
    const variant = variants.find((v) => v.id === id);
    if (!variant?.enabled) return;
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAllPage = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const v of activePageVariants) {
        if (checked) next.add(v.id);
        else next.delete(v.id);
      }
      return next;
    });
  };

  const targetIds = () => {
    const activeIds = new Set(
      variants.filter((v) => v.enabled).map((v) => v.id)
    );
    if (selectedIds.size === 0) return activeIds;
    const next = new Set<string>();
    for (const id of selectedIds) {
      if (activeIds.has(id)) next.add(id);
    }
    return next;
  };

  const applyPrice = () => {
    if (!bulkPrice.trim()) return;
    const ids = targetIds();
    onVariantsChange(
      variants.map((v) =>
        ids.has(v.id) ? { ...v, price: bulkPrice.trim() } : v
      )
    );
  };

  const applyStock = () => {
    if (!bulkStock.trim()) return;
    const ids = targetIds();
    onVariantsChange(
      variants.map((v) =>
        ids.has(v.id) ? { ...v, stock: bulkStock.trim() } : v
      )
    );
  };

  const generateSkus = () => {
    const ids = targetIds();
    onVariantsChange(
      variants.map((v) =>
        ids.has(v.id)
          ? { ...v, sku: generateVariantSku(productSku, v.values) }
          : v
      )
    );
  };

  const updateVariant = (id: string, patch: Partial<WizardVariant>) => {
    onVariantsChange(
      variants.map((v) => (v.id === id ? { ...v, ...patch } : v))
    );
  };

  const excludeVariants = (ids: Set<string>) => {
    if (ids.size === 0) return;
    onVariantsChange(
      variants.map((v) => (ids.has(v.id) ? { ...v, enabled: false } : v))
    );
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const id of ids) next.delete(id);
      return next;
    });
    if (editingId && ids.has(editingId)) {
      setEditingId(null);
    }
  };

  const excludeSelected = () => {
    excludeVariants(new Set(selectedIds));
  };

  const allPageSelected =
    activePageVariants.length > 0 &&
    activePageVariants.every((v) => selectedIds.has(v.id));

  const rangeEnd = Math.min(pageStart + PAGE_SIZE, variants.length);

  return (
    <div>
      <div className="mb-5 rounded-md border border-blue/20 bg-blue/5 px-4 py-3 text-custom-sm text-dark">
        <p className="font-medium text-blue">
          {variants.length} variant{variants.length === 1 ? "" : "s"} generated
        </p>
        <p className="mt-1 text-dark-4">
          Manage SKU, price, stock and exclude variants you don’t sell.
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label className="mb-1.5 block text-custom-sm text-dark-4">
              Set price
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={bulkPrice}
              onChange={(e) => setBulkPrice(e.target.value)}
              className={`${compactInputClassName} w-28`}
              placeholder="e.g. 29.99"
            />
          </div>
          <button
            type="button"
            onClick={applyPrice}
            className="inline-flex rounded-md border border-gray-3 bg-white px-3 py-1.5 text-custom-sm font-medium text-dark hover:border-blue hover:text-blue"
          >
            Apply
          </button>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <div>
            <label className="mb-1.5 block text-custom-sm text-dark-4">
              Set stock
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={bulkStock}
              onChange={(e) => setBulkStock(e.target.value)}
              className={`${compactInputClassName} w-24`}
              placeholder="e.g. 10"
            />
          </div>
          <button
            type="button"
            onClick={applyStock}
            className="inline-flex rounded-md border border-gray-3 bg-white px-3 py-1.5 text-custom-sm font-medium text-dark hover:border-blue hover:text-blue"
          >
            Apply
          </button>
        </div>

        <button
          type="button"
          onClick={generateSkus}
          className="inline-flex rounded-md border border-gray-3 bg-white px-3 py-1.5 text-custom-sm font-medium text-blue hover:border-blue"
        >
          Generate SKUs
        </button>
      </div>

      {selectedIds.size > 0 ? (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-md border border-gray-3 bg-gray-1 px-4 py-2.5 text-custom-sm">
          <span className="font-medium text-dark">
            {selectedIds.size} selected
          </span>
          <button
            type="button"
            onClick={excludeSelected}
            className="font-medium text-blue hover:text-blue-dark"
          >
            Exclude selected
          </button>
        </div>
      ) : null}

      {fieldErrors.variants ? (
        <p className="mb-3 text-custom-sm text-red">{fieldErrors.variants}</p>
      ) : null}

      <div className="overflow-x-auto rounded-md border border-gray-3">
        <table className="w-full min-w-[720px] border-collapse text-left text-custom-sm">
          <thead className="bg-gray-1 text-dark-4">
            <tr>
              <th className="px-3 py-2.5 font-medium">
                <input
                  type="checkbox"
                  checked={allPageSelected}
                  disabled={activePageVariants.length === 0}
                  onChange={(e) => toggleSelectAllPage(e.target.checked)}
                  aria-label="Select all active on page"
                />
              </th>
              <th className="px-3 py-2.5 font-medium">Variant</th>
              <th className="px-3 py-2.5 font-medium">SKU</th>
              <th className="px-3 py-2.5 font-medium">Price</th>
              <th className="px-3 py-2.5 font-medium">Stock</th>
              <th className="px-3 py-2.5 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pageVariants.map((variant) => {
              const isExcluded = !variant.enabled;
              return (
                <tr
                  key={variant.id}
                  className={`border-t border-gray-3 ${
                    isExcluded
                      ? "bg-gray-1 text-dark-4 opacity-80"
                      : "bg-white text-dark"
                  }`}
                >
                  <td className="px-3 py-2 align-middle">
                    <input
                      type="checkbox"
                      checked={!isExcluded && selectedIds.has(variant.id)}
                      disabled={isExcluded}
                      onChange={() => toggleSelect(variant.id)}
                      aria-label={`Select ${variant.values.join(" / ")}`}
                    />
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <span className="inline-flex flex-wrap items-center gap-2">
                      <span>{variant.values.join(" / ")}</span>
                      {isExcluded ? (
                        <span className="inline-flex rounded-md bg-gray-2 px-1.5 py-0.5 text-custom-xs text-dark-4">
                          Excluded
                        </span>
                      ) : null}
                    </span>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <input
                      type="text"
                      value={variant.sku}
                      disabled={isExcluded}
                      onChange={(e) =>
                        updateVariant(variant.id, { sku: e.target.value })
                      }
                      placeholder="e.g. TSHIRT-001-BLK-M"
                      className={`${disabledInputClassName} min-w-[120px]`}
                    />
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={variant.price}
                      disabled={isExcluded}
                      onChange={(e) =>
                        updateVariant(variant.id, { price: e.target.value })
                      }
                      placeholder="e.g. 29.99"
                      className={`${disabledInputClassName} w-24`}
                    />
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={variant.stock}
                      disabled={isExcluded}
                      onChange={(e) =>
                        updateVariant(variant.id, { stock: e.target.value })
                      }
                      placeholder="e.g. 10"
                      className={`${disabledInputClassName} w-20`}
                    />
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <div className="flex flex-wrap items-center gap-3">
                      {isExcluded ? (
                        <button
                          type="button"
                          onClick={() =>
                            updateVariant(variant.id, { enabled: true })
                          }
                          className="font-medium text-blue hover:text-blue-dark"
                        >
                          Restore
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditingId(variant.id)}
                            className="font-medium text-blue hover:text-blue-dark"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              excludeVariants(new Set([variant.id]))
                            }
                            className="font-medium text-dark-4 hover:text-dark"
                          >
                            Exclude
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-custom-sm text-dark-4">
        <span>Rows per page {PAGE_SIZE}</span>
        <div className="flex items-center gap-3">
          <span>
            {variants.length === 0
              ? "0 of 0"
              : `${pageStart + 1}–${rangeEnd} of ${variants.length}`}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              disabled={safePage <= 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded border border-gray-3 px-2 py-1 disabled:opacity-40"
              aria-label="Previous page"
            >
              ‹
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="rounded border border-gray-3 px-2 py-1 disabled:opacity-40"
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {editing && editing.enabled ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-dark/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-variant-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-1"
          >
            <h3
              id="edit-variant-title"
              className="mb-4 font-medium text-lg text-dark"
            >
              Edit variant
            </h3>
            <p className="mb-4 text-custom-sm text-dark-4">
              {editing.values.join(" / ")}
            </p>
            <div className="mb-4">
              <label className="mb-2 block text-custom-sm">SKU</label>
              <input
                type="text"
                value={editing.sku}
                onChange={(e) =>
                  updateVariant(editing.id, { sku: e.target.value })
                }
                placeholder="e.g. TSHIRT-001-BLK-M"
                className={inputClassName}
              />
            </div>
            <div className="mb-6 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 block text-custom-sm">Price</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={editing.price}
                  onChange={(e) =>
                    updateVariant(editing.id, { price: e.target.value })
                  }
                  placeholder="e.g. 29.99"
                  className={inputClassName}
                />
              </div>
              <div>
                <label className="mb-2 block text-custom-sm">Stock</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={editing.stock}
                  onChange={(e) =>
                    updateVariant(editing.id, { stock: e.target.value })
                  }
                  placeholder="e.g. 10"
                  className={inputClassName}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="inline-flex font-medium text-white bg-blue py-2.5 px-6 rounded-md hover:bg-blue-dark"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
