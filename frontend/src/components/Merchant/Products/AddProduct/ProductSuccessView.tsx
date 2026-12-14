"use client";

import Link from "next/link";
import {
  outlineButtonClassName,
  primaryButtonClassName,
} from "./types";

type ProductSuccessViewProps = {
  onAddAnother: () => void;
};

export default function ProductSuccessView({
  onAddAnother,
}: ProductSuccessViewProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green text-white"
        aria-hidden="true"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 12.5L10 17.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h2 className="font-medium text-xl sm:text-2xl text-dark mb-2">
        Product created successfully!
      </h2>
      <p className="text-custom-sm text-dark-4 mb-8 max-w-md">
        Your product has been added to your store.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/merchant/products" className={primaryButtonClassName}>
          View Product
        </Link>
        <button
          type="button"
          onClick={onAddAnother}
          className={outlineButtonClassName}
        >
          Add Another Product
        </button>
      </div>
    </div>
  );
}
