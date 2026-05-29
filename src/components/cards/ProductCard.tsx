"use client";

import Image from "next/image";
import { Button } from "@/components/Button";
import { startCheckout } from "@/lib/stripe/checkout";

export type Product = {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl?: string;
  stripePriceId?: string; // TODO: Replace with real Stripe Price IDs
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10">
      <div className="overflow-hidden rounded-xl bg-cream-100 ring-1 ring-navyink-900/10">
        <Image
          src={product.imageUrl ?? "https://placehold.co/1200x800/png?text=Book+Cover"}
          alt={`${product.title} cover`}
          width={1200}
          height={800}
          className="h-44 w-full object-cover transition group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <div className="font-display text-lg font-semibold">{product.title}</div>
          <div className="mt-1 text-sm leading-relaxed text-navyink-700">{product.description}</div>
        </div>
        <div className="shrink-0 rounded-xl bg-skysoft-50 px-3 py-1 text-sm font-semibold text-navyink-900 ring-1 ring-navyink-900/10">
          {product.price}
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={() =>
            startCheckout({
              mode: "payment",
              lineItems: [{ priceId: product.stripePriceId ?? "price_TODO", quantity: 1 }],
              successPath: "/shop?status=success",
              cancelPath: "/books?status=canceled"
            })
          }
        >
          Buy Now
        </Button>
        <Button variant="secondary" onClick={() => alert("TODO: Add product details page")}>
          Learn More
        </Button>
      </div>
      <p className="mt-3 text-xs text-navyink-700">
        TODO: Replace `price_TODO` with a real Stripe Price ID and implement Checkout session creation.
      </p>
    </div>
  );
}

