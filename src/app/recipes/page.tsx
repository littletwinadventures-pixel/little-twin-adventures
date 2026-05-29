import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { RecipeCard } from "@/components/cards/RecipeCard";
import { CTASection } from "@/components/CTASection";
import { buildMetadata } from "@/lib/seo";
import { recipeCategories, recipeSummaries } from "@/lib/content/recipes";

export const metadata = buildMetadata({
  title: "Recipes",
  description: "Cozy family recipes: quick dinners, kid-friendly meals, busy breakfasts, sweet treats, and comfort food.",
  path: "/recipes"
});

export default function RecipesPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="Recipes From Our Home"
          subtitle="Warm, simple recipes designed for real life — busy mornings, snacky toddlers, and cozy dinner wins."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recipeCategories.map((c) => (
            <div key={c} className="rounded-2xl bg-cream-100 px-4 py-3 text-sm font-semibold text-navyink-900 ring-1 ring-navyink-900/10">
              {c}
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {recipeSummaries.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      </Container>

      <CTASection
        eyebrow="Printable"
        title="Want recipes that feel easy?"
        description="Save your favorites, print a simple recipe card (placeholder), and keep weeknights cozy."
        primaryCta={{ label: "View a Sample Recipe", href: "/recipes/cozy-chicken-rice-bowls" }}
        secondaryCta={{ label: "Browse the Blog", href: "/blog" }}
      />
    </div>
  );
}

