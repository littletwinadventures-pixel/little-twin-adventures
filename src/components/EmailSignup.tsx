"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function EmailSignup() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  return (
    <form
      className="grid gap-3 sm:grid-cols-3"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: Wire to your email provider (Klaviyo/Mailchimp/ConvertKit/etc.)
        setStatus("submitted");
      }}
    >
      <label className="grid gap-1">
        <span className="text-xs font-semibold text-navyink-900">First name</span>
        <input
          name="firstName"
          autoComplete="given-name"
          className="h-11 rounded-xl border border-navyink-900/10 bg-cream-50 px-3 text-sm outline-none ring-tealsoft-600 focus:ring-2"
          placeholder="Whitney"
        />
      </label>
      <label className="grid gap-1 sm:col-span-1">
        <span className="text-xs font-semibold text-navyink-900">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-11 rounded-xl border border-navyink-900/10 bg-cream-50 px-3 text-sm outline-none ring-tealsoft-600 focus:ring-2"
          placeholder="you@example.com"
        />
      </label>
      <div className="grid gap-1">
        <span className="text-xs font-semibold text-transparent">Submit</span>
        <Button type="submit" className="h-11">
          {status === "submitted" ? "Thanks — you're in!" : "Get Updates"}
        </Button>
      </div>
      <p className="text-xs text-navyink-700 sm:col-span-3">
        By subscribing you agree to receive emails from Little Twin Adventures. Unsubscribe anytime.
      </p>
    </form>
  );
}

