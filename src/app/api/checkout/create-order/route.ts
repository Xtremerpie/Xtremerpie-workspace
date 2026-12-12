import { NextRequest, NextResponse } from "next/server";
import { getPaidProduct, isPaymentConfigured } from "@/lib/paid-products";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    if (!isPaymentConfigured()) {
      return NextResponse.json({ error: "Payments are not configured yet." }, { status: 503 });
    }

    const body = (await request.json()) as { appId?: string };
    const appId = String(body.appId || "");
    const product = getPaidProduct(appId);
    if (!product) {
      return NextResponse.json({ error: "This app is not available for purchase." }, { status: 404 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID!;
    const keySecret = process.env.RAZORPAY_KEY_SECRET!;
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const receipt = `xw_${appId.slice(0, 12)}_${Date.now()}`;

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: product.amountPaise,
        currency: "INR",
        receipt,
        notes: { appId: product.id, productName: product.name },
      }),
      cache: "no-store",
    });

    const order = await response.json();
    if (!response.ok || !order.id) {
      console.error("Razorpay order creation failed", order?.error?.code || response.status);
      return NextResponse.json({ error: "Could not start checkout. Please try again." }, { status: 502 });
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
      productName: product.name,
    });
  } catch {
    return NextResponse.json({ error: "Unexpected checkout error." }, { status: 500 });
  }
}
