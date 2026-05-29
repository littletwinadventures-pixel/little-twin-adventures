import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shop",
  description: "Shop Little Twin Adventures: books, printables, activity packs, and future merch (coming soon).",
  path: "/shop"
});

const categories = [
  { title: "Children’s Books", desc: "Storybooks for cozy family nights.", href: "/books" },
  { title: "Printable Coloring Pages", desc: "Easy calm-time activities.", href: "/books" },
  { title: "Family Activity Packs", desc: "Screen-free fun for busy days.", href: "/books" },
  { title: "Seasonal Story Bundles", desc: "Limited-time cozy sets (future).", href: "/books" },
  { title: "Future Merch", desc: "Soft, premium merch ideas (future).", href: "/work-with-us" }
] as const;

export default function ShopPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Shop"
          subtitle="A clean storefront that can grow over time. Categories are live now; products can be added gradually."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 transition hover:-translate-y-0.5"
            >
              <div className="font-display text-xl font-semibold">{c.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-navyink-700">{c.desc}</p>
              <div className="mt-4 text-sm font-semibold text-tealsoft-600">Explore →</div>
            </a>
          ))}
        </div>
      </Container>

      <CTASection
        eyebrow="Popular"
        title="Start with books + printables"
        description="Set up Stripe price IDs later — the structure is ready when you are."
        primaryCta={{ label: "Shop Books", href: "/books" }}
        secondaryCta={{ label: "Gear We Love", href: "/gear" }}
      />
    </div>
  );
}

