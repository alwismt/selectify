import { apiUrl, merchantProductOptions } from "@/lib/api/config";
import { NextRequest, NextResponse } from "next/server";

/**
 * Same-origin proxy: GET/POST product options to Go
 * /merchant/products/{productId}/options.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId: productIdParam } = await params;
    const productId = Number(productIdParam);
    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json({ error: "Invalid product id" }, { status: 400 });
    }

    const url = apiUrl(merchantProductOptions(productId));
    const cookie = request.headers.get("cookie") ?? undefined;

    const res = await fetch(url, {
      method: "GET",
      headers: cookie ? { Cookie: cookie } : undefined,
      cache: "no-store",
    });

    const text = await res.text();
    return new NextResponse(text, {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Merchant product options proxy GET error:", err);
    return NextResponse.json(
      { error: "Options service unavailable" },
      { status: 503 }
    );
  }
}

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

    const url = apiUrl(merchantProductOptions(productId));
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
    console.error("Merchant product options proxy POST error:", err);
    return NextResponse.json(
      { error: "Options service unavailable" },
      { status: 503 }
    );
  }
}
