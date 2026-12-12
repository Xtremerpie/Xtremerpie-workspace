import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getPaidProduct, isPaymentConfigured } from "@/lib/paid-products";

export const runtime = "nodejs";

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: NextRequest) {
  try {
    if (!isPaymentConfigured()) {
      return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
    }

    const body = (await request.json()) as {
      appId?: string;
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
    };
    const appId = String(body.appId || "");
    const orderId = String(body.razorpay_order_id || "");
    const paymentId = String(body.razorpay_payment_id || "");
    const signature = String(body.razorpay_signature || "");
    const product = getPaidProduct(appId);

    if (!product || !orderId || !paymentId || !signature) {
      return NextResponse.json({ error: "Invalid payment confirmation." }, { status: 400 });
    }

    const expected = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (!safeEqual(expected, signature)) {
      return NextResponse.json({ error: "Payment signature could not be verified." }, { status: 400 });
    }

    const auth = Buffer.from(
      `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`,
    ).toString("base64");

    const [orderResponse, paymentResponse] = await Promise.all([
      fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`, {
        headers: { Authorization: `Basic ${auth}` },
        cache: "no-store",
      }),
      fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
        headers: { Authorization: `Basic ${auth}` },
        cache: "no-store",
      }),
    ]);

    if (!orderResponse.ok || !paymentResponse.ok) {
      return NextResponse.json({ error: "Could not confirm payment status. Contact support if money was deducted." }, { status: 502 });
    }

    const [order, payment] = await Promise.all([orderResponse.json(), paymentResponse.json()]);
    const valid =
      order.id === orderId &&
      order.status === "paid" &&
      order.amount === product.amountPaise &&
      order.currency === "INR" &&
      order.notes?.appId === product.id &&
      payment.order_id === orderId &&
      payment.status === "captured" &&
      payment.amount === product.amountPaise &&
      payment.currency === "INR";

    if (!valid) {
      return NextResponse.json({ error: "Payment is not captured or does not match this product yet." }, { status: 402 });
    }

    const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
    const bucket = process.env.SUPABASE_STORAGE_BUCKET!;
    const storagePath = product.storagePath.split("/").map(encodeURIComponent).join("/");
    const signedResponse = await fetch(
      `${baseUrl}/storage/v1/object/sign/${encodeURIComponent(bucket)}/${storagePath}`,
      {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY!}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ expiresIn: 300 }),
        cache: "no-store",
      },
    );

    const signed = await signedResponse.json();
    if (!signedResponse.ok || !signed.signedURL) {
      console.error("Private storage signing failed", signed.statusCode || signedResponse.status);
      return NextResponse.json({ error: "Payment confirmed, but the download link could not be created. Contact support with your payment ID." }, { status: 502 });
    }

    const downloadUrl = signed.signedURL.startsWith("http")
      ? signed.signedURL
      : `${baseUrl}/storage/v1${signed.signedURL.startsWith("/") ? "" : "/"}${signed.signedURL}`;

    return NextResponse.json({ verified: true, downloadUrl, expiresInSeconds: 300 });
  } catch {
    return NextResponse.json({ error: "Payment verification failed unexpectedly." }, { status: 500 });
  }
}
