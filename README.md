# Little Twin Adventures

Production-ready Next.js (App Router) website starter for **Little Twin Adventures**.

## Getting started

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Build for production: `npm run build`

## Environment variables

Create `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://littletwinadventures.com
# Stripe (placeholders — do not use live secrets in the browser)
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

## TODOs

- Wire email signup to your provider (Klaviyo/Mailchimp/etc.)
- Replace placeholder product/recipe/blog data
- Add real images (book covers, family photos, recipes)
- Replace Stripe price IDs and implement real Checkout session creation
- Replace affiliate links with real URLs + tracking

# little-twin-adventures
