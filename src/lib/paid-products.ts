import "server-only";

export interface PaidProduct {
  id: string;
  name: string;
  amountPaise: number;
  storagePath: string;
}

function readProducts(): Record<string, PaidProduct> {
  const raw = process.env.PAYMENT_PRODUCTS_JSON;
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, Omit<PaidProduct, "id">>;
    return Object.fromEntries(
      Object.entries(parsed).map(([id, product]) => [
        id,
        {
          id,
          name: String(product.name || id),
          amountPaise: Number(product.amountPaise),
          storagePath: String(product.storagePath || ""),
        },
      ]),
    );
  } catch {
    return {};
  }
}

export function getPaidProduct(id: string): PaidProduct | null {
  const product = readProducts()[id];
  if (
    !product ||
    !Number.isSafeInteger(product.amountPaise) ||
    product.amountPaise <= 0 ||
    !product.storagePath ||
    product.storagePath.startsWith("/") ||
    product.storagePath.includes("..")
  ) {
    return null;
  }
  return product;
}

export function isPaymentConfigured(): boolean {
  return Boolean(
    process.env.RAZORPAY_KEY_ID &&
    process.env.RAZORPAY_KEY_SECRET &&
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    process.env.SUPABASE_STORAGE_BUCKET,
  );
}
