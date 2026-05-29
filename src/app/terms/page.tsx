import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms",
  description: "Terms placeholder for Little Twin Adventures.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading title="Terms" subtitle="Placeholder terms — replace with your finalized legal copy." />
        <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-10">
          <div className="space-y-4 text-sm leading-relaxed text-navyink-700 sm:text-base">
            <p>
              TODO: Add your official terms of use. Include disclaimers for affiliate content, recipes, and digital
              products once live.
            </p>
            <p>
              Recommended sections: intellectual property, acceptable use, purchases/refunds (if applicable), and
              limitation of liability.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

