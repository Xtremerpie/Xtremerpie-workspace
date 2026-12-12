"use client";

import { useEffect, useState } from "react";
import { Download, Loader2, ShieldCheck } from "lucide-react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

type CheckoutConfig = {
  enabled: boolean;
  name?: string;
  amountPaise?: number;
  message?: string;
};

export default function PaidDownloadButton({
  appId,
  appName,
  className = "",
  variant = "primary",
}: {
  appId: string;
  appName: string;
  className?: string;
  variant?: "primary" | "secondary" | "card";
}) {
  const [config, setConfig] = useState<CheckoutConfig | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`/api/checkout/config?appId=${encodeURIComponent(appId)}`)
      .then((response) => response.json())
      .then((data) => { if (active) setConfig(data); })
      .catch(() => { if (active) setConfig({ enabled: false, message: "Checkout is temporarily unavailable." }); });
    return () => { active = false; };
  }, [appId]);

  const startCheckout = async () => {
    setBusy(true);
    setMessage("");
    try {
      const scriptUrl = "https://checkout.razorpay.com/v1/checkout.js";
      if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = scriptUrl;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Could not load secure checkout."));
          document.body.appendChild(script);
        });
      }

      const orderResponse = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appId }),
      });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Could not create payment order.");
      if (!window.Razorpay) throw new Error("Payment checkout did not load.");

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Xtremerpie App Hub",
        description: `${order.productName} — digital download`,
        order_id: order.orderId,
        theme: { color: "#d4af37" },
        handler: async (response: Record<string, string>) => {
          try {
            const verifyResponse = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ appId, ...response }),
            });
            const result = await verifyResponse.json();
            if (!verifyResponse.ok || !result.verified) {
              setMessage(result.error || "Payment is not verified yet. Please contact support if money was deducted.");
              return;
            }
            window.location.assign(result.downloadUrl);
          } catch {
            setMessage("Payment confirmation could not be checked. Please contact support with your payment ID.");
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      checkout.open();
      setBusy(false);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Checkout failed.");
      setBusy(false);
    }
  };

  const price = config?.amountPaise
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(config.amountPaise / 100)
    : null;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <button
        type="button"
        onClick={startCheckout}
        disabled={!config?.enabled || busy}
        className={variant === "card" ? "group flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide text-zinc-950 bg-gradient-to-r from-gold-400 to-gold-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all" : "group flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm tracking-wide text-zinc-950 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_25px_rgba(212,175,55,0.25)] transition-all"}
      >
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>{config?.enabled ? (variant === "card" ? `Buy · ${price}` : `Buy & Download · ${price}`) : (variant === "card" ? "Paid" : "Paid Download Setup Pending")}</span>
      </button>
      <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500">
        <ShieldCheck className="w-3 h-3 text-emerald-400" />
        <span>Secure checkout · Download unlocks after server verification</span>
      </div>
      {(message || (config && !config.enabled && config.message)) && (
        <p role="status" className="text-xs text-amber-300 text-center">
          {message || config?.message}
        </p>
      )}
    </div>
  );
}
