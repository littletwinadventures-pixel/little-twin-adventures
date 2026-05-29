"use client";

type CheckoutMode = "payment" | "subscription";

export async function startCheckout(input: {
  mode: CheckoutMode;
  lineItems: Array<{ priceId: string; quantity: number }>;
  successPath: string;
  cancelPath: string;
}) {
  // TODO: Implement real Stripe Checkout.
  // Recommended approach (App Router):
  // 1) Create a POST /api/checkout route that creates a Stripe Checkout session
  // 2) Return { url } and redirect the browser to that URL
  // 3) Store price IDs in product data (never hardcode secret keys in client)
  //
  // Server-side required env vars:
  // - STRIPE_SECRET_KEY
  // - NEXT_PUBLIC_SITE_URL

  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input)
    });

    if (!res.ok) {
      const text = await res.text();
      // eslint-disable-next-line no-console
      console.warn("Checkout placeholder error:", text);
      alert("Checkout is not configured yet. TODO: Wire Stripe Checkout.");
      return;
    }

    const data = (await res.json()) as { url?: string };
    if (data.url) window.location.href = data.url;
    else alert("Checkout is not configured yet. TODO: Return session URL.");
  } catch {
    alert("Checkout is not configured yet. TODO: Wire Stripe Checkout.");
  }
}

