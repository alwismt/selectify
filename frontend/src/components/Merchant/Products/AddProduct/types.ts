import type { EditableImage } from "@/lib/editableImage";

export type WizardStep = 1 | 2 | 3 | 4 | 5 | "success";

export type ProductInfoState = {
  name: string;
  description: string;
  sku: string;
  price: string;
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type SingleInventory = {
  sku: string;
  price: string;
  stock: string;
};

export type WizardVariant = {
  id: string;
  values: string[];
  sku: string;
  price: string;
  stock: string;
  enabled: boolean;
};

export type WizardState = {
  step: WizardStep;
  info: ProductInfoState;
  categoryIds: number[];
  hasOptions: boolean;
  options: ProductOption[];
  singleInventory: SingleInventory;
  variants: WizardVariant[];
  productImages: EditableImage[];
  mediaOptionId: string | null;
  optionImages: Record<string, EditableImage[]>;
  fieldErrors: Record<string, string>;
  formError: string | null;
  /** Retained after successful product create for multi-request recovery. */
  createdProductId: number | null;
  /** Which submit stage last failed (for recovery messaging). */
  failedStage: "product" | "options" | "variants" | null;
  /** SKUs already created successfully (skip on retry). */
  createdVariantSkus: string[];
  isSubmitting: boolean;
};

export {
  merchantInputClassName as inputClassName,
  merchantCompactInputClassName as compactInputClassName,
  merchantSelectClassName as selectClassName,
  withInputError,
} from "../formStyles";

export const primaryButtonClassName =
  "inline-flex font-medium text-white bg-blue py-3 px-7 rounded-md ease-out duration-200 hover:bg-blue-dark disabled:bg-gray-4 disabled:cursor-not-allowed";

export const secondaryButtonClassName =
  "inline-flex font-medium text-dark bg-gray-2 py-3 px-7 rounded-md ease-out duration-200 hover:bg-gray-3 disabled:opacity-50";

export const outlineButtonClassName =
  "inline-flex font-medium text-dark border border-gray-3 bg-white py-3 px-7 rounded-md ease-out duration-200 hover:border-blue hover:text-blue disabled:opacity-50";

export function createInitialWizardState(): WizardState {
  return {
    step: 1,
    info: {
      name: "",
      description: "",
      sku: "",
      price: "",
    },
    categoryIds: [],
    hasOptions: true,
    options: [
      {
        id: crypto.randomUUID(),
        name: "",
        values: [],
      },
    ],
    singleInventory: {
      sku: "",
      price: "",
      stock: "",
    },
    variants: [],
    productImages: [],
    mediaOptionId: null,
    optionImages: {},
    fieldErrors: {},
    formError: null,
    createdProductId: null,
    failedStage: null,
    createdVariantSkus: [],
    isSubmitting: false,
  };
}
