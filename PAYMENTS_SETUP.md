# Automatic payments and paid downloads

This repository now contains a Razorpay Standard Checkout integration scaffold. It is intentionally **fail-closed**: no paid checkout works until the merchant account, product prices, private files, and server secrets are configured.

## Important account setup

The project owner is under 18. A parent/legal guardian must own and manage the merchant/payment-provider account, complete provider onboarding and verification, review business/tax/refund obligations, and approve live payments. Do not enter a false age or use someone else's account without their explicit involvement. FamApp personal UPI receiving is not a substitute for a verified merchant gateway.

## Architecture

1. The browser asks the server to create a Razorpay order.
2. The server selects the product and amount from server-only `PAYMENT_PRODUCTS_JSON`.
3. Razorpay Checkout collects payment details; this app never handles card/UPI PIN credentials.
4. The server validates the checkout HMAC, fetches the order and payment from Razorpay, and requires a matching paid order plus a captured payment.
5. Only then does the server mint a five-minute signed URL for the file in a **private** Supabase Storage bucket.

The browser success callback alone is never treated as proof of payment. The existing public Google Drive links must not be used for paid products because anyone holding those URLs can bypass checkout.

## Required environment variables (Vercel server-side only)

- `RAZORPAY_KEY_ID` — Razorpay key ID (public identifier, but keep server-side here).
- `RAZORPAY_KEY_SECRET` — Razorpay secret. Never prefix with `NEXT_PUBLIC_`.
- `SUPABASE_URL` — Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY` — service-role key. Never expose to the browser.
- `SUPABASE_STORAGE_BUCKET` — use `app-downloads`.

Example `PAYMENT_PRODUCTS_JSON` (replace prices and paths; amounts are paise):

```json
{
  "xtreme-ai-browser": {
    "name": "Xtreme AI Browser",
    "amountPaise": 19900,
    "storagePath": "xtreme-ai-browser/Xtreme-AI-Browser-Setup.exe"
  },
  "awaken": {
    "name": "Awaken",
    "amountPaise": 9900,
    "storagePath": "awaken/Awaken-Setup.exe"
  }
}
```

Set this JSON as a Vercel Environment Variable named `PAYMENT_PRODUCTS_JSON` for Preview first. Do not copy this example pricing without deciding the actual prices.

## Supabase storage

1. Create/use the Supabase project under the responsible adult's oversight.
2. Run `supabase/paid-downloads.sql` in the SQL editor.
3. Upload the actual release binaries to the private `app-downloads` bucket using the exact paths configured above.
4. Confirm the bucket is private. Do not create public read policies.

## Razorpay setup and test

1. The guardian completes merchant onboarding and registers the deployed App Hub website with the provider.
2. Add Razorpay **Test Mode** keys to Vercel Preview environment variables.
3. Add the Supabase variables and a valid product JSON with test files.
4. Test successful, failed, cancelled, repeated, and wrong-product payment attempts.
5. Only after provider approval, policy review, and guardian sign-off should Live Mode credentials be configured.

The provider may require additional account/product approvals before UPI or other methods are available. Follow the provider's current dashboard and official documentation.

## Launch blockers

- Confirm the merchant account is approved for this website and software-download business.
- Set real product prices.
- Upload the actual EXE/ZIP files into private storage.
- Add all required Vercel environment variables to the correct environments.
- Add clear seller identity, support contact, licence terms, refund/cancellation policy, privacy policy, and terms before accepting public payments.
- Deploy and run end-to-end tests in Preview/Test Mode first.

Do not launch live checkout while any item above is incomplete.
