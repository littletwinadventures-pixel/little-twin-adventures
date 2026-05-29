import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { DisclosureBox } from "@/components/DisclosureBox";
import { GearCard } from "@/components/cards/GearCard";
import { buildMetadata } from "@/lib/seo";
import { gearCategories, gearItems } from "@/lib/content/gear";

export const metadata = buildMetadata({
  title: "Twin Gear We Love",
  description:
    "Affiliate gear guide: twin strollers, car seats, diaper bags, sleep gear, feeding gear, monitors, and more.",
  path: "/gear"
});

export default function GearPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Twin Gear We Love"
          subtitle="A tidy affiliate-ready guide with clear disclosure and room for real product notes."
        />

        <DisclosureBox>
          Some links may be affiliate links, which means we may earn a small commission at no extra cost to you. We only
          share products we genuinely like, use, or believe may help families.
        </DisclosureBox>

        <div className="mt-10 space-y-12">
          {gearCategories.map((category) => (
            <section key={category}>
              <h2 className="font-display text-xl font-semibold sm:text-2xl">{category}</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {gearItems[category].map((item) => (
                  <GearCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}

