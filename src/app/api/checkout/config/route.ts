import { NextRequest, NextResponse } from "next/server";
import { getPaidProduct, isPaymentConfigured } from "@/lib/paid-products";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const appId = request.nextUrl.searchParams.get("appId") || "";
  const product = getPaidProduct(appId);

  if (!product) {
    return NextResponse.json({ enabled: false, message: "Pricing is not configured yet." });
  }

  return NextResponse.json({
    enabled: isPaymentConfigured(),
    name: product.name,
    amountPaise: product.amountPaise,
    currency: "INR",
    message: isPaymentConfigured() ? undefined : "Checkout is being prepared.",
  });
}
