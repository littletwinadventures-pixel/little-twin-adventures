import { Hero } from "@/components/Hero";
import { SocialLinks } from "@/components/SocialLinks";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { EmailSignup } from "@/components/EmailSignup";
import { RecipeCard } from "@/components/cards/RecipeCard";
import { BlogCard } from "@/components/cards/BlogCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { GearCard } from "@/components/cards/GearCard";
import { buildMetadata } from "@/lib/seo";
import { featuredPosts } from "@/lib/content/blog";
import { recipeSummaries } from "@/lib/content/recipes";
import { bookProducts } from "@/lib/content/products";
import { gearItems } from "@/lib/content/gear";

export const metadata = buildMetadata({
  title: "Little Twin Adventures | Twin Life, Family Stories, Children’s Books & Recipes",
  description:
    "Follow Little Twin Adventures for twin life, silly dogs, family recipes, children’s books, baby gear, and warm storybook adventures.",
  path: "/"
});

export default function HomePage() {
  return (
    <div>
      <Hero />
      <SocialLinks />

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            title="Latest Adventures"
            subtitle="New stories, favorite finds, and warm little moments — curated for families."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title="Children’s Books" subtitle="Wholesome, cozy stories made for family storytime." />
          <div className="grid gap-5 md:grid-cols-2">
            {bookProducts.slice(0, 2).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title="Recipes From Our Home" subtitle="Comfort food, simple wins, and cozy kitchen energy." />
          <div className="grid gap-5 md:grid-cols-3">
            {recipeSummaries.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            title="Twin Gear We Love"
            subtitle="Real-life favorites that help busy days feel easier. (Affiliate links will be clearly disclosed.)"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {gearItems["Twin Strollers"].map((item) => (
              <GearCard key={item.id} item={item} />
            ))}
            {gearItems["Diaper Bags"].map((item) => (
              <GearCard key={item.id} item={item} />
            ))}
            {gearItems["Dad Survival Gear"].map((item) => (
              <GearCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading title="Meet Bobo & Churro" subtitle="Our ruby red sidekicks — equal parts love and mischief." />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10">
              <div className="font-display text-xl font-semibold">Bobo</div>
              <p className="mt-2 text-sm leading-relaxed text-navyink-700">
                A ruby red Goldendoodle with big feelings, bigger cuddles, and a talent for photobombing storytime.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10">
              <div className="font-display text-xl font-semibold">Churro</div>
              <p className="mt-2 text-sm leading-relaxed text-navyink-700">
                A ruby red King Charles Cavalier who believes every lap is his and every snack is a shared snack.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            title="Join the Little Twin Adventures email list"
            subtitle="Get free coloring pages, new stories, family updates, and favorite finds."
          />
          <div className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-navyink-900/10 sm:p-8">
            <EmailSignup />
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Start here"
        title="Want the best stuff in one place?"
        description="Browse our books, recipes, and gear guides — and check back as we publish new adventures."
        primaryCta={{ label: "Explore the Blog", href: "/blog" }}
        secondaryCta={{ label: "Twin Gear Guide", href: "/gear" }}
      />
    </div>
  );
}

