"use client";

import { ChangeEvent, useRef } from "react";
import type { EditableImage } from "@/lib/editableImage";
import {
  appendImageFiles,
  removeEditableImage,
  setPrimaryImage,
} from "@/lib/editableImage";
import { ACCEPTED_IMAGE_TYPES, partitionImageFiles } from "@/lib/imageFile";
import type { ProductOption } from "./types";
import { compactInputClassName } from "./types";
import { findVisualOption } from "./variantMath";

type ProductMediaStepProps = {
  productImages: EditableImage[];
  options: ProductOption[];
  hasOptions: boolean;
  mediaOptionId: string | null;
  optionImages: Record<string, EditableImage[]>;
  fieldErrors: Record<string, string>;
  onProductImagesChange: (images: EditableImage[]) => void;
  onMediaOptionIdChange: (id: string | null) => void;
  onOptionImagesChange: (images: Record<string, EditableImage[]>) => void;
};

function ImageThumb({
  image,
  onRemove,
  onSetPrimary,
  showPrimary,
}: {
  image: EditableImage;
  onRemove: () => void;
  onSetPrimary?: () => void;
  showPrimary?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.previewUrl}
          alt=""
          className="h-28 w-28 sm:h-32 sm:w-32 rounded-md object-cover border border-gray-3"
        />
        {showPrimary && image.isPrimary ? (
          <span className="absolute top-1.5 left-1.5 rounded bg-blue px-1.5 py-0.5 text-2xs font-medium text-white">
            Primary
          </span>
        ) : null}
      </div>
      <div className="flex flex-col items-start gap-0.5">
        {showPrimary && onSetPrimary && !image.isPrimary ? (
          <button
            type="button"
            onClick={onSetPrimary}
            className="text-custom-xs font-medium text-blue hover:text-blue-dark"
          >
            Set as Primary
          </button>
        ) : null}
        <button
          type="button"
          onClick={onRemove}
          className="text-custom-xs font-medium text-red hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default function ProductMediaStep({
  productImages,
  options,
  hasOptions,
  mediaOptionId,
  optionImages,
  fieldErrors,
  onProductImagesChange,
  onMediaOptionIdChange,
  onOptionImagesChange,
}: ProductMediaStepProps) {
  const productInputRef = useRef<HTMLInputElement>(null);
  const optionInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const usableOptions = options.filter(
    (o) => o.name.trim() && o.values.length > 0
  );
  const visualOption = hasOptions
    ? findVisualOption(options, mediaOptionId)
    : null;

  const addProductFiles = (files: File[]) => {
    const { accepted, error } = partitionImageFiles(files);
    if (error && accepted.length === 0) {
      return;
    }
    if (accepted.length === 0) return;
    onProductImagesChange(appendImageFiles(productImages, accepted));
  };

  const handleProductInput = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    if (files.length) addProductFiles(files);
    event.target.value = "";
  };

  const addOptionFiles = (value: string, files: File[]) => {
    const { accepted } = partitionImageFiles(files);
    if (accepted.length === 0) return;
    const existing = optionImages[value] ?? [];
    onOptionImagesChange({
      ...optionImages,
      [value]: appendImageFiles(existing, accepted),
    });
  };

  return (
    <div>
      <section>
        <h3 className="font-medium text-lg text-dark mb-2">
          Product images <span className="text-red">*</span>
        </h3>
        <p className="text-custom-sm text-dark-4 mb-5">
          These images will be shown on the product page.
        </p>

        <div
          className="flex flex-wrap gap-3"
          onDragOver={(e) => {
            e.preventDefault();
          }}
          onDrop={(e) => {
            e.preventDefault();
            const files = Array.from(e.dataTransfer.files);
            if (files.length) addProductFiles(files);
          }}
        >
          {productImages.map((image) => (
            <ImageThumb
              key={image.id}
              image={image}
              showPrimary
              onSetPrimary={() =>
                onProductImagesChange(setPrimaryImage(productImages, image.id))
              }
              onRemove={() =>
                onProductImagesChange(
                  removeEditableImage(productImages, image.id)
                )
              }
            />
          ))}

          <button
            type="button"
            onClick={() => productInputRef.current?.click()}
            aria-label="Add product image"
            className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg border border-dashed border-gray-3 bg-gray-1 flex flex-col items-center justify-center gap-1 px-3 text-center hover:border-blue"
          >
            <span className="text-custom-sm font-medium text-blue">
              + Add image
            </span>
            <span className="text-custom-xs text-dark-4">PNG, JPG, WEBP</span>
          </button>
        </div>

        <input
          ref={productInputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          multiple
          className="sr-only"
          onChange={handleProductInput}
        />

        {fieldErrors.images ? (
          <p className="mt-3 text-custom-sm text-red">{fieldErrors.images}</p>
        ) : null}
      </section>

      {hasOptions && usableOptions.length > 0 ? (
        <section className="mt-8 pt-7.5 border-t border-gray-3">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-medium text-lg text-dark">
              Assign images by{" "}
              {visualOption?.name.trim() || "option"} (optional)
            </h3>
            {usableOptions.length > 1 ? (
              <label className="flex items-center gap-2 text-custom-sm text-dark">
                <span className="text-dark-4">Assign by</span>
                <select
                  value={visualOption?.id ?? ""}
                  onChange={(e) =>
                    onMediaOptionIdChange(e.target.value || null)
                  }
                  className={`${compactInputClassName} w-auto`}
                >
                  {usableOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>

          <p className="mb-4 text-custom-sm text-dark-4">
            Add specific images for each{" "}
            {(visualOption?.name || "option").toLowerCase()}. If not set,
            product images will be used for all variants.
          </p>

          <div className="mb-5 rounded-md border border-blue/20 bg-blue/5 px-4 py-3 text-custom-sm text-dark">
            <p>
              <span className="font-medium text-blue">
                {visualOption?.name || "Option"}
              </span>{" "}
              is taken from your product options. These values were added in the
              Options step. If no{" "}
              {(visualOption?.name || "option").toLowerCase()}-specific images
              are assigned, the main product images will be used.
            </p>
          </div>

          {visualOption ? (
            <div className="flex flex-col gap-4">
              {visualOption.values.map((value) => {
                const images = optionImages[value] ?? [];
                return (
                  <div
                    key={value}
                    className="flex flex-col gap-3 rounded-md border border-gray-3 bg-gray-1 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="w-28 shrink-0 font-medium text-dark">
                      {value}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {images.map((image) => (
                        <div key={image.id} className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={image.previewUrl}
                            alt=""
                            className="h-14 w-14 rounded-md object-cover border border-gray-3"
                          />
                          <button
                            type="button"
                            aria-label="Remove image"
                            onClick={() => {
                              const next = removeEditableImage(
                                images,
                                image.id
                              );
                              const copy = { ...optionImages };
                              if (next.length === 0) delete copy[value];
                              else copy[value] = next;
                              onOptionImagesChange(copy);
                            }}
                            className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white border border-gray-3 text-xs text-red"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          optionInputRefs.current[value]?.click()
                        }
                        className="inline-flex h-14 items-center justify-center rounded-md border border-dashed border-gray-3 bg-white px-3 text-custom-sm font-medium text-blue hover:border-blue"
                      >
                        + Add
                      </button>
                      <input
                        ref={(el) => {
                          optionInputRefs.current[value] = el;
                        }}
                        type="file"
                        accept={ACCEPTED_IMAGE_TYPES.join(",")}
                        multiple
                        className="sr-only"
                        onChange={(e) => {
                          const files = e.target.files
                            ? Array.from(e.target.files)
                            : [];
                          if (files.length) addOptionFiles(value, files);
                          e.target.value = "";
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
