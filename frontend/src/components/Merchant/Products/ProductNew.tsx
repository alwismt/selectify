"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  majorPriceInvalidMessage,
  parseMajorAmountToMinor,
} from "@/lib/format";
import { revokeNewImageUrls } from "@/lib/editableImage";
import { stripHtmlToText } from "@/lib/sanitizeHtml";
import type { ApiCategory } from "@/types/category";
import type { SiteCurrency } from "@/types/siteConfig";
import AddProductStepper from "./AddProduct/AddProductStepper";
import ProductInfoStep from "./AddProduct/ProductInfoStep";
import ProductOptionsStep from "./AddProduct/ProductOptionsStep";
import ProductVariantsStep from "./AddProduct/ProductVariantsStep";
import ProductMediaStep from "./AddProduct/ProductMediaStep";
import ProductReviewStep from "./AddProduct/ProductReviewStep";
import ProductSuccessView from "./AddProduct/ProductSuccessView";
import {
  createInitialWizardState,
  outlineButtonClassName,
  primaryButtonClassName,
  secondaryButtonClassName,
  type ProductInfoState,
  type ProductOption,
  type SingleInventory,
  type WizardState,
  type WizardStep,
  type WizardVariant,
} from "./AddProduct/types";
import {
  buildSingleVariant,
  buildVariantsFromOptions,
  combinationCount,
  fingerprintValues,
  generateVariantSku,
} from "./AddProduct/variantMath";
import { submitMerchantProductWizard } from "@/lib/api/submitMerchantProductWizard";

type ProductNewProps = {
  currency: SiteCurrency | null;
  categories: ApiCategory[];
};

const LARGE_COMBO_THRESHOLD = 200;

export default function ProductNew({ currency, categories }: ProductNewProps) {
  const router = useRouter();
  const [state, setState] = useState<WizardState>(() =>
    createInitialWizardState()
  );
  const stateRef = useRef(state);
  stateRef.current = state;

  const minorUnit = currency?.minorUnit ?? 2;
  const currencyLabel = currency
    ? `${currency.code} (${currency.name})`
    : "Site default";
  const priceHelper = currency
    ? `Enter amount in ${currency.code} (e.g. 1299.99).`
    : "Enter amount in major units (e.g. 1299.99).";

  useEffect(() => {
    return () => {
      const current = stateRef.current;
      revokeNewImageUrls(current.productImages);
      for (const images of Object.values(current.optionImages)) {
        revokeNewImageUrls(images);
      }
    };
  }, []);

  const isDirty = () => {
    const s = stateRef.current;
    return (
      s.info.name.trim() !== "" ||
      stripHtmlToText(s.info.description).trim() !== "" ||
      s.info.sku.trim() !== "" ||
      s.info.price.trim() !== "" ||
      s.categoryIds.length > 0 ||
      s.productImages.length > 0 ||
      s.variants.length > 0 ||
      s.options.some((o) => o.values.length > 0 || o.name.trim() !== "")
    );
  };

  const handleLeave = () => {
    if (
      isDirty() &&
      !window.confirm("You have unsaved changes. Discard them and leave?")
    ) {
      return;
    }
    router.push("/merchant/products");
  };

  const clearErrors = () => {
    setState((prev) => ({ ...prev, fieldErrors: {}, formError: null }));
  };

  const patchInfo = (patch: Partial<ProductInfoState>) => {
    setState((prev) => ({
      ...prev,
      info: { ...prev.info, ...patch },
      fieldErrors: Object.fromEntries(
        Object.entries(prev.fieldErrors).filter(
          ([key]) => !(key in patch) && key !== "categoryIds"
        )
      ),
    }));
  };

  const validateStep1 = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (!state.info.name.trim()) errors.name = "This field is required";
    if (stripHtmlToText(state.info.description).trim() === "")
      errors.description = "This field is required";
    if (!state.info.sku.trim()) errors.sku = "This field is required";

    const priceMinor = parseMajorAmountToMinor(state.info.price, minorUnit);
    if (!state.info.price.trim()) {
      errors.price = "This field is required";
    } else if (priceMinor == null) {
      errors.price = majorPriceInvalidMessage(minorUnit);
    }

    if (state.categoryIds.length === 0) {
      errors.categoryIds = "This field is required";
    }
    return errors;
  };

  const validateStep2 = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (state.hasOptions) {
      const usable = state.options.filter(
        (o) => o.name.trim() && o.values.length > 0
      );
      if (usable.length === 0) {
        errors.options =
          "Add at least one option with a name and one or more values.";
      } else if (state.options.some((o) => o.name.trim() && o.values.length === 0)) {
        errors.options = "Each named option needs at least one value.";
      } else if (state.options.some((o) => !o.name.trim() && o.values.length > 0)) {
        errors.options = "Give each option a name.";
      }
    } else {
      if (!state.singleInventory.sku.trim()) {
        errors.singleSku = "This field is required";
      }
      const priceMinor = parseMajorAmountToMinor(
        state.singleInventory.price,
        minorUnit
      );
      if (!state.singleInventory.price.trim()) {
        errors.singlePrice = "This field is required";
      } else if (priceMinor == null) {
        errors.singlePrice = majorPriceInvalidMessage(minorUnit);
      }
      if (!state.singleInventory.stock.trim()) {
        errors.singleStock = "This field is required";
      } else if (
        !/^\d+$/.test(state.singleInventory.stock.trim()) ||
        Number(state.singleInventory.stock) < 0
      ) {
        errors.singleStock = "Enter a valid stock quantity.";
      }
    }
    return errors;
  };

  const maybeRegenerateVariants = (
    nextHasOptions: boolean,
    nextOptions: ProductOption[],
    nextInventory: SingleInventory,
    existing: WizardVariant[],
    info: ProductInfoState
  ): WizardVariant[] | null => {
    let nextVariants: WizardVariant[];
    if (nextHasOptions) {
      const total = combinationCount(nextOptions);
      if (total === 0) return [];
      if (total >= LARGE_COMBO_THRESHOLD) {
        const ok = window.confirm(
          `This will create ${total} variants. Continue?`
        );
        if (!ok) return null;
      }
      nextVariants = buildVariantsFromOptions(nextOptions, existing, {
        sku: info.sku,
        price: info.price,
        stock: "0",
      });
    } else {
      nextVariants = buildSingleVariant(nextInventory, existing);
    }

    if (existing.length > 0) {
      const nextKeys = new Set(
        nextVariants.map((v) => fingerprintValues(v.values))
      );
      const lostEdited = existing.some(
        (v) =>
          !nextKeys.has(fingerprintValues(v.values)) &&
          (v.sku !== generateVariantSku(info.sku, v.values) ||
            v.price !== info.price ||
            !v.enabled)
      );
      if (lostEdited) {
        const ok = window.confirm(
          "Changing options will remove some existing variant combinations. Continue?"
        );
        if (!ok) return null;
      }
    }

    return nextVariants;
  };

  const validateStep3 = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (state.variants.length === 0) {
      errors.variants = "No variants to continue with.";
      return errors;
    }
    const enabled = state.variants.filter((v) => v.enabled);
    if (enabled.length === 0) {
      errors.variants = "Keep at least one variant (don’t exclude all).";
      return errors;
    }
    for (const v of enabled) {
      if (!v.sku.trim()) {
        errors.variants = "Every included variant needs a SKU.";
        break;
      }
      if (!v.price.trim() || parseMajorAmountToMinor(v.price, minorUnit) == null) {
        errors.variants = "Every included variant needs a valid price.";
        break;
      }
      if (!/^\d+$/.test(v.stock.trim())) {
        errors.variants = "Every included variant needs a valid stock quantity.";
        break;
      }
    }
    return errors;
  };

  const validateStep4 = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (state.productImages.length === 0) {
      errors.images = "Add at least one product image.";
    }
    return errors;
  };

  const goToStep = (step: Exclude<WizardStep, "success">) => {
    setState((prev) => ({
      ...prev,
      step,
      fieldErrors: {},
      formError: null,
    }));
  };

  const handleContinue = async () => {
    clearErrors();

    if (state.step === 1) {
      const errors = validateStep1();
      if (Object.keys(errors).length > 0) {
        setState((prev) => ({ ...prev, fieldErrors: errors }));
        return;
      }
      // Prefill single inventory from product info when switching paths later
      setState((prev) => ({
        ...prev,
        step: 2,
        singleInventory: {
          sku: prev.singleInventory.sku || prev.info.sku,
          price: prev.singleInventory.price || prev.info.price,
          stock: prev.singleInventory.stock || "0",
        },
      }));
      return;
    }

    if (state.step === 2) {
      const errors = validateStep2();
      if (Object.keys(errors).length > 0) {
        setState((prev) => ({ ...prev, fieldErrors: errors }));
        return;
      }
      const generated = maybeRegenerateVariants(
        state.hasOptions,
        state.options,
        state.singleInventory,
        state.variants,
        state.info
      );
      if (generated == null) return;
      setState((prev) => ({
        ...prev,
        step: 3,
        variants: generated,
        fieldErrors: {},
      }));
      return;
    }

    if (state.step === 3) {
      const errors = validateStep3();
      if (Object.keys(errors).length > 0) {
        setState((prev) => ({ ...prev, fieldErrors: errors }));
        return;
      }
      goToStep(4);
      return;
    }

    if (state.step === 4) {
      const errors = validateStep4();
      if (Object.keys(errors).length > 0) {
        setState((prev) => ({ ...prev, fieldErrors: errors }));
        return;
      }
      goToStep(5);
      return;
    }

    if (state.step === 5) {
      const step1 = validateStep1();
      const step4 = validateStep4();
      const step3 = validateStep3();
      if (Object.keys(step1).length > 0) {
        setState((prev) => ({
          ...prev,
          step: 1,
          fieldErrors: step1,
          formError: "Please fix product info before creating.",
        }));
        return;
      }
      if (Object.keys(step4).length > 0) {
        setState((prev) => ({
          ...prev,
          step: 4,
          fieldErrors: step4,
          formError: "Please add product images before creating.",
        }));
        return;
      }
      if (Object.keys(step3).length > 0) {
        setState((prev) => ({
          ...prev,
          step: 3,
          fieldErrors: step3,
          formError: "Please fix variants before creating.",
        }));
        return;
      }

      if (state.isSubmitting) return;

      setState((prev) => ({
        ...prev,
        isSubmitting: true,
        formError: null,
        failedStage: null,
      }));

      const current = stateRef.current;
      const result = await submitMerchantProductWizard({
        info: current.info,
        categoryIds: current.categoryIds,
        hasOptions: current.hasOptions,
        options: current.options,
        singleInventory: current.singleInventory,
        variants: current.variants,
        productImages: current.productImages,
        minorUnit,
        createdProductId: current.createdProductId,
        createdVariantSkus: current.createdVariantSkus,
      });

      if (result.ok === false) {
        const stageLabel =
          result.stage === "product"
            ? "product"
            : result.stage === "options"
              ? "options"
              : "variants";
        const failedProductId = result.productId;
        const failedSkus = result.createdVariantSkus;
        const failedStage = result.stage;
        const failedError = result.error;
        setState((prev) => ({
          ...prev,
          isSubmitting: false,
          createdProductId: failedProductId ?? prev.createdProductId,
          createdVariantSkus: failedSkus,
          failedStage,
          formError: `Failed at ${stageLabel} stage: ${failedError}${
            failedProductId
              ? " The product was saved — retry will continue without recreating it."
              : ""
          }`,
        }));
        return;
      }

      const successProductId = result.productId;
      setState((prev) => ({
        ...prev,
        isSubmitting: false,
        createdProductId: successProductId,
        failedStage: null,
        formError: null,
        step: "success",
      }));
    }
  };

  const handleBack = () => {
    if (typeof state.step !== "number" || state.step <= 1) return;
    goToStep((state.step - 1) as 1 | 2 | 3 | 4 | 5);
  };

  const handleAddAnother = () => {
    const current = stateRef.current;
    revokeNewImageUrls(current.productImages);
    for (const images of Object.values(current.optionImages)) {
      revokeNewImageUrls(images);
    }
    setState(createInitialWizardState());
  };

  const handleOptionsChange = (options: ProductOption[]) => {
    setState((prev) => ({
      ...prev,
      options,
      fieldErrors: Object.fromEntries(
        Object.entries(prev.fieldErrors).filter(([k]) => k !== "options")
      ),
    }));
  };

  const handleHasOptionsChange = (hasOptions: boolean) => {
    setState((prev) => ({
      ...prev,
      hasOptions,
      singleInventory: {
        sku: prev.singleInventory.sku || prev.info.sku,
        price: prev.singleInventory.price || prev.info.price,
        stock: prev.singleInventory.stock || "0",
      },
      fieldErrors: {},
    }));
  };

  if (state.step === "success") {
    return (
      <div className="w-full min-w-0 bg-white rounded-xl shadow-1 py-9.5 px-4 sm:px-7.5 xl:px-10">
        <ProductSuccessView onAddAnother={handleAddAnother} />
      </div>
    );
  }

  const stepNumber = state.step;

  return (
    <div className="w-full min-w-0 bg-white rounded-xl shadow-1 py-9.5 px-4 sm:px-7.5 xl:px-10">
      <button
        type="button"
        onClick={handleLeave}
        className="inline-flex text-custom-sm font-medium text-dark-4 hover:text-blue mb-5"
      >
        ← Back to Products
      </button>

      <h2 className="font-medium text-xl sm:text-2xl text-dark mb-7.5">
        Add Product
      </h2>

      <AddProductStepper currentStep={stepNumber} />

      {state.formError ? (
        <p className="mb-4 text-custom-sm text-red">{state.formError}</p>
      ) : null}

      {stepNumber === 1 ? (
        <ProductInfoStep
          info={state.info}
          categoryIds={state.categoryIds}
          categories={categories}
          currencyLabel={currencyLabel}
          priceHelper={priceHelper}
          fieldErrors={state.fieldErrors}
          onInfoChange={patchInfo}
          onCategoriesChange={(ids) =>
            setState((prev) => ({
              ...prev,
              categoryIds: ids,
              fieldErrors: Object.fromEntries(
                Object.entries(prev.fieldErrors).filter(
                  ([k]) => k !== "categoryIds"
                )
              ),
            }))
          }
        />
      ) : null}

      {stepNumber === 2 ? (
        <ProductOptionsStep
          hasOptions={state.hasOptions}
          options={state.options}
          singleInventory={state.singleInventory}
          fieldErrors={state.fieldErrors}
          onHasOptionsChange={handleHasOptionsChange}
          onOptionsChange={handleOptionsChange}
          onSingleInventoryChange={(patch) =>
            setState((prev) => ({
              ...prev,
              singleInventory: { ...prev.singleInventory, ...patch },
            }))
          }
        />
      ) : null}

      {stepNumber === 3 ? (
        <ProductVariantsStep
          variants={state.variants}
          productSku={state.info.sku}
          fieldErrors={state.fieldErrors}
          onVariantsChange={(variants) =>
            setState((prev) => ({ ...prev, variants }))
          }
        />
      ) : null}

      {stepNumber === 4 ? (
        <ProductMediaStep
          productImages={state.productImages}
          options={state.options}
          hasOptions={state.hasOptions}
          mediaOptionId={state.mediaOptionId}
          optionImages={state.optionImages}
          fieldErrors={state.fieldErrors}
          onProductImagesChange={(productImages) =>
            setState((prev) => ({
              ...prev,
              productImages,
              fieldErrors: Object.fromEntries(
                Object.entries(prev.fieldErrors).filter(([k]) => k !== "images")
              ),
            }))
          }
          onMediaOptionIdChange={(mediaOptionId) =>
            setState((prev) => ({ ...prev, mediaOptionId }))
          }
          onOptionImagesChange={(optionImages) =>
            setState((prev) => ({ ...prev, optionImages }))
          }
        />
      ) : null}

      {stepNumber === 5 ? (
        <ProductReviewStep
          info={state.info}
          categoryIds={state.categoryIds}
          categories={categories}
          currencyLabel={currencyLabel}
          hasOptions={state.hasOptions}
          options={state.options}
          variants={state.variants}
          productImages={state.productImages}
          optionImages={state.optionImages}
          onEditStep={goToStep}
        />
      ) : null}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          {stepNumber === 1 ? (
            <button
              type="button"
              onClick={handleLeave}
              className={secondaryButtonClassName}
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              onClick={handleBack}
              className={outlineButtonClassName}
            >
              ← Back
            </button>
          )}
        </div>
        <div>
          <button
            type="button"
            onClick={handleContinue}
            disabled={state.isSubmitting}
            className={primaryButtonClassName}
          >
            {state.isSubmitting
              ? "Creating…"
              : stepNumber === 5
                ? state.createdProductId
                  ? "Retry Create"
                  : "Create Product"
                : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}
