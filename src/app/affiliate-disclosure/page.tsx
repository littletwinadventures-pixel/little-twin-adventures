import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { DisclosureBox } from "@/components/DisclosureBox";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description: "Affiliate disclosure for Little Twin Adventures.",
  path: "/affiliate-disclosure"
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading title="Affiliate Disclosure" subtitle="Clear, simple, and family-friendly." />
        <DisclosureBox>
          Some links may be affiliate links, which means we may earn a small commission at no extra cost to you. We only
          share products we genuinely like, use, or believe may help families.
        </DisclosureBox>
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <div className="space-y-4 text-sm leading-relaxed text-navyink-700 sm:text-base">
            <p>
              When we link to products, we may earn a commission if you purchase through those links. This helps support
              our work and keep Little Twin Adventures growing.
            </p>
            <p>
              We only recommend items we genuinely like, use, or believe could help families — and we aim to be honest
              about pros, cons, and who something is best for.
            </p>
            <p className="rounded-xl bg-cream-100 px-4 py-3 ring-1 ring-navyink-900/10">
              TODO: Add details for specific affiliate programs (Amazon Associates, etc.) once enrolled.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

