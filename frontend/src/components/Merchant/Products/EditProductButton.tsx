"use client";

import { useRouter } from "next/navigation";
import { useMerchantProductEditor } from "@/app/context/MerchantProductEditorContext";
import { merchantProductHref } from "@/lib/productPath";
import type {
  MerchantApiProduct,
  MerchantApiProductVariant,
} from "@/types/merchantProduct";

type EditProductButtonProps = {
  product: MerchantApiProduct;
  variants: MerchantApiProductVariant[] | null;
};

export default function EditProductButton({
  product,
  variants,
}: EditProductButtonProps) {
  const router = useRouter();
  const { setProductEditorData } = useMerchantProductEditor();
  const slug =
    typeof product.slug === "string" ? product.slug.trim() : "";

  const handleEdit = () => {
    if (!slug) return;
    setProductEditorData(product, variants);
    router.push(merchantProductHref(product.productId, slug, "/edit"));
  };

  return (
    <button
      type="button"
      onClick={handleEdit}
      disabled={!slug}
      className={`inline-flex items-center justify-center text-custom-sm font-medium text-white py-2 px-4 rounded-md ease-out duration-200 ${
        slug
          ? "bg-blue hover:bg-blue-dark"
          : "bg-gray-4 cursor-not-allowed"
      }`}
    >
      Edit Product
    </button>
  );
}
