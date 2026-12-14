"use client";

import type { ReactNode } from "react";
import type { EditableImage } from "@/lib/editableImage";
import { stripHtmlToText } from "@/lib/sanitizeHtml";
import type { ApiCategory } from "@/types/category";
import type {
  ProductInfoState,
  ProductOption,
  WizardStep,
  WizardVariant,
} from "./types";
import { categoryPath } from "./variantMath";

type ProductReviewStepProps = {
  info: ProductInfoState;
  categoryIds: number[];
  categories: ApiCategory[];
  currencyLabel: string;
  hasOptions: boolean;
  options: ProductOption[];
  variants: WizardVariant[];
  productImages: EditableImage[];
  optionImages: Record<string, EditableImage[]>;
  onEditStep: (step: Exclude<WizardStep, "success">) => void;
};

function ReviewSection({
  title,
  children,
  onEdit,
}: {
  title: string;
  children: ReactNode;
  onEdit: () => void;
}) {
  return (
    <div className="rounded-md border border-gray-3 p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h4 className="font-medium text-dark">{title}</h4>
        <button
          type="button"
          onClick={onEdit}
          className="text-custom-sm font-medium text-blue hover:text-blue-dark"
        >
          Edit
        </button>
      </div>
      {children}
    </div>
  );
}

export default function ProductReviewStep({
  info,
  categoryIds,
  categories,
  currencyLabel,
  hasOptions,
  options,
  variants,
  productImages,
  optionImages,
  onEditStep,
}: ProductReviewStepProps) {
  const primaryImage =
    productImages.find((img) => img.isPrimary) ?? productImages[0] ?? null;

  const descriptionPreview = stripHtmlToText(info.description).trim();

  const categoryLabels = categoryIds.map((id) => {
    const path = categoryPath(categories, id);
    return path ? path.join(" › ") : String(id);
  });

  const enabledCount = variants.filter((v) => v.enabled).length;
  const optionImageSets = Object.keys(optionImages).filter(
    (key) => (optionImages[key] ?? []).length > 0
  ).length;

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-md border border-gray-3 p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="font-medium text-lg text-dark">Product</h3>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="text-custom-sm font-medium text-blue hover:text-blue-dark"
          >
            Edit
          </button>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="shrink-0">
            {primaryImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={primaryImage.previewUrl}
                alt=""
                className="h-28 w-28 rounded-md object-cover border border-gray-3"
              />
            ) : (
              <div className="h-28 w-28 rounded-md border border-gray-3 bg-gray-1" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-medium text-dark text-lg mb-3 break-words">
              {info.name || "Untitled product"}
            </h4>
            <dl className="grid gap-2.5 text-custom-sm sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-dark-4">Description</dt>
                <dd className="mt-0.5 text-dark break-words line-clamp-3">
                  {descriptionPreview || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-dark-4">SKU</dt>
                <dd className="mt-0.5 text-dark">{info.sku || "—"}</dd>
              </div>
              <div>
                <dt className="text-dark-4">Categories</dt>
                <dd className="mt-0.5 text-dark">
                  {categoryLabels.length > 0
                    ? categoryLabels.join("; ")
                    : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-dark-4">Price</dt>
                <dd className="mt-0.5 text-dark">{info.price || "—"}</dd>
              </div>
              <div>
                <dt className="text-dark-4">Currency</dt>
                <dd className="mt-0.5 text-dark">{currencyLabel}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <ReviewSection title="Options" onEdit={() => onEditStep(2)}>
        {hasOptions ? (
          <ul className="flex flex-col gap-2 text-custom-sm text-dark">
            {options
              .filter((o) => o.name.trim())
              .map((option) => (
                <li key={option.id}>
                  <span className="font-medium">{option.name}:</span>{" "}
                  {option.values.length > 0
                    ? option.values.join(", ")
                    : "No values"}
                </li>
              ))}
          </ul>
        ) : (
          <p className="text-custom-sm text-dark-4">
            Single version product (no options).
          </p>
        )}
      </ReviewSection>

      <ReviewSection title="Variants" onEdit={() => onEditStep(3)}>
        <p className="text-custom-sm text-dark">
          {variants.length} variant{variants.length === 1 ? "" : "s"} (
          {enabledCount} included)
        </p>
      </ReviewSection>

      <ReviewSection title="Images" onEdit={() => onEditStep(4)}>
        <p className="text-custom-sm text-dark">
          {productImages.length} product image
          {productImages.length === 1 ? "" : "s"}
          {optionImageSets > 0
            ? `, ${optionImageSets} option-specific set${
                optionImageSets === 1 ? "" : "s"
              }`
            : ""}
        </p>
      </ReviewSection>
    </div>
  );
}
