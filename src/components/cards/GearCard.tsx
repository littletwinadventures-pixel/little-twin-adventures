import { ButtonLink } from "@/components/Button";

export type GearItem = {
  id: string;
  name: string;
  whyWeLikeIt: string;
  bestFor: string;
  href: string; // TODO: Replace with real affiliate links
};

export function GearCard({ item }: { item: GearItem }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10">
      <div className="font-display text-lg font-semibold">{item.name}</div>
      <div className="mt-2 text-sm leading-relaxed text-navyink-700">{item.whyWeLikeIt}</div>
      <div className="mt-3 rounded-xl bg-cream-100 px-3 py-2 text-sm text-navyink-900 ring-1 ring-navyink-900/10">
        <span className="font-semibold">Best for:</span> {item.bestFor}
      </div>
      <div className="mt-4">
        <ButtonLink href={item.href} variant="secondary">
          View Product
        </ButtonLink>
      </div>
      <p className="mt-3 text-xs text-navyink-700">TODO: Replace with real affiliate link.</p>
    </div>
  );
}

