import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Meet the family behind Little Twin Adventures — twin life, storybook moments, cozy recipes, and warm adventures.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Hi — we’re Little Twin Adventures"
          subtitle="A warm family brand built around twin life, storybook adventures, and everyday moments that feel like home."
        />

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-navyink-700 sm:text-base">
                <p>
                  Little Twin Adventures is our family’s cozy corner of the internet — a place for twin giggles, silly
                  dogs, warm recipes, and storybook-style adventures.
                </p>
                <p>
                  Our family includes Mom Whitney, Dad, twin babies{" "}
                  <span className="font-semibold text-navyink-900">KC (Kensington)</span> and{" "}
                  <span className="font-semibold text-navyink-900">Delaney</span>, and a teenage daughter who keeps us
                  laughing (and honest).
                </p>
                <p>
                  You’ll also meet our ruby red pups:{" "}
                  <span className="font-semibold text-navyink-900">Bobo</span> the Goldendoodle and{" "}
                  <span className="font-semibold text-navyink-900">Churro</span> the King Charles Cavalier. They’re equal
                  parts cuddly and chaotic.
                </p>
                <p>
                  And yes — we have another baby boy on the way. We’re documenting the sweet parts and the messy parts,
                  too… in a way that stays kind, safe, and privacy-conscious for our kids.
                </p>
                <p className="rounded-xl bg-cream-100 px-4 py-3 ring-1 ring-navyink-900/10">
                  Privacy note: We don’t share exact locations, schools, private addresses, or sensitive details about
                  our children.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10">
              <div className="text-sm font-semibold text-navyink-900">What you’ll find here</div>
              <ul className="mt-3 space-y-2 text-sm text-navyink-700">
                <li>• Twin life & parenting moments</li>
                <li>• Cozy recipes for busy days</li>
                <li>• Children’s books & printables</li>
                <li>• Baby and twin gear we truly like</li>
                <li>• Dog life with Bobo & Churro</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-skysoft-50 p-6 ring-1 ring-navyink-900/10">
              <div className="text-sm font-semibold text-navyink-900">Our vibe</div>
              <p className="mt-2 text-sm leading-relaxed text-navyink-700">
                Warm, wholesome, premium, and simple — with plenty of cozy storybook energy.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <CTASection
        eyebrow="Next"
        title="Want the newest adventures first?"
        description="Head to the blog for twin life, dog chaos, book updates, and cozy family rhythms."
        primaryCta={{ label: "Visit the Blog", href: "/blog" }}
        secondaryCta={{ label: "Watch Videos", href: "/watch" }}
      />
    </div>
  );
}

