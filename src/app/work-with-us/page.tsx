import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Work With Us",
  description: "Brand partnerships, sponsored content, UGC videos, book collaborations, recipes, and family lifestyle features.",
  path: "/work-with-us"
});

const offerings = [
  { title: "Brand partnerships", desc: "Warm, family-friendly sponsored integrations (TODO: add rates + examples)." },
  { title: "Sponsored family content", desc: "Story-driven short-form and long-form content with clear disclosures." },
  { title: "Baby and twin gear demos", desc: "Honest use-cases, setup walkthroughs, and real-life routines." },
  { title: "UGC videos", desc: "High-quality UGC for brands that want premium, trustworthy visuals." },
  { title: "Children’s book collaborations", desc: "Storytelling partnerships, bundles, and themed releases." },
  { title: "Recipe and family lifestyle features", desc: "Cozy, clean food and lifestyle content for parents." }
] as const;

export default function WorkWithUsPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Work With Us"
          subtitle="A creator + media kit style page — simple, professional, and ready to expand with a downloadable PDF."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {offerings.map((o) => (
            <div key={o.title} className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10">
              <div className="font-display text-xl font-semibold">{o.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-navyink-700">{o.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-skysoft-50 p-6 ring-1 ring-navyink-900/10">
          <div className="text-sm font-semibold text-navyink-900">Contact</div>
          <p className="mt-2 text-sm leading-relaxed text-navyink-700">
            For partnerships, please use our contact form and include your timeline, deliverables, and budget range.
          </p>
          <Link className="mt-3 inline-block text-sm font-semibold text-tealsoft-600 hover:underline" href="/contact">
            Go to contact →
          </Link>
        </div>
      </Container>
    </div>
  );
}

