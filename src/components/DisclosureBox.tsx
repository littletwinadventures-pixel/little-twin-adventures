import type { ReactNode } from "react";

export function DisclosureBox(props: { title?: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-blush-50 p-5 ring-1 ring-blush-500/15">
      <div className="text-sm font-semibold text-navyink-900">{props.title ?? "Affiliate Disclosure"}</div>
      <div className="mt-2 text-sm leading-relaxed text-navyink-700">{props.children}</div>
    </div>
  );
}

