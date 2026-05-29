import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-navyink-900/10">
          <div className="absolute inset-0">
            <Image
              src="/brand/hero.svg"
              alt="Little Twin Adventures hero background"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream-50/95 via-cream-50/70 to-cream-50/20" />
          </div>

          <div className="relative p-7 sm:p-12">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-navyink-900 sm:text-5xl">
                Twin life, silly dogs, storybook adventures, and the beautiful chaos of family.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-navyink-700 sm:text-lg">
                Follow our growing family for real-life twin moments, cozy recipes, children’s books, baby gear we
                actually use, and warm family adventures.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/watch">Watch Our Videos</ButtonLink>
                <ButtonLink href="/books" variant="secondary">
                  Shop Children’s Books
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
