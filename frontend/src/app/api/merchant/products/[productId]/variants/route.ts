import { apiUrl, merchantProductVariants } from "@/lib/api/config";
import { NextRequest, NextResponse } from "next/server";

/**
 * Same-origin proxy: POST JSON create-variant to Go
 * POST /merchant/products/{productId}/variants.
 * Keeps the backend host server-only.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId: productIdParam } = await params;
    const productId = Number(productIdParam);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "Invalid product id" }, { status: 400 });
    }

    const url = apiUrl(merchantProductVariants(productId));
    const cookie = request.headers.get("cookie") ?? undefined;
    const body = await request.text();

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cookie ? { Cookie: cookie } : {}),
      },
      body,
      cache: "no-store",
    });

    const text = await res.text();
    return new NextResponse(text, {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Merchant product variants proxy POST error:", err);
    return NextResponse.json(
      { error: "Variant service unavailable" },
      { status: 503 }
    );
  }
}
