import { NextResponse } from "next/server";

export async function POST() {
  // TODO: Create a real Stripe Checkout Session here.
  // - Install `stripe`
  // - Use STRIPE_SECRET_KEY server-side
  // - Create session with line_items and success/cancel URLs
  // - Return session.url
  return NextResponse.json(
    { error: "Stripe Checkout not configured yet.", url: null },
    { status: 501 }
  );
}

