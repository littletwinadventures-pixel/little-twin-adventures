"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: Wire to form backend (Formspark, Resend, Postmark, etc.)
        setSent(true);
      }}
    >
      <div className="grid gap-1">
        <label className="text-xs font-semibold text-navyink-900" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="h-11 rounded-xl border border-navyink-900/10 bg-cream-50 px-3 text-sm outline-none ring-tealsoft-600 focus:ring-2"
          placeholder="Your name"
          required
        />
      </div>
      <div className="grid gap-1">
        <label className="text-xs font-semibold text-navyink-900" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="h-11 rounded-xl border border-navyink-900/10 bg-cream-50 px-3 text-sm outline-none ring-tealsoft-600 focus:ring-2"
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="grid gap-1">
        <label className="text-xs font-semibold text-navyink-900" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className="min-h-36 resize-y rounded-xl border border-navyink-900/10 bg-cream-50 px-3 py-3 text-sm outline-none ring-tealsoft-600 focus:ring-2"
          placeholder="How can we help?"
          required
        />
      </div>
      <Button type="submit">{sent ? "Thanks — we’ll reply soon" : "Submit"}</Button>
      <p className="text-xs text-navyink-700">
        TODO: Route this form to your inbox. Avoid collecting sensitive details about children.
      </p>
    </form>
  );
}

