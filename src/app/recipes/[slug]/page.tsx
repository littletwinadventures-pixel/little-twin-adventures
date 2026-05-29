import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { buildMetadata } from "@/lib/seo";
import { getRecipeBySlug } from "@/lib/content/recipeDetails";
import { recipeSummaries } from "@/lib/content/recipes";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  const title = recipe ? `${recipe.title}` : "Recipe";
  const description = recipe ? recipe.description : "A cozy family recipe from Little Twin Adventures.";
  return buildMetadata({ title, description, path: `/recipes/${slug}` });
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    return (
      <div className="py-12 sm:py-16">
        <Container>
          <SectionHeading title="Recipe not found" subtitle="This recipe is coming soon. Check back for new uploads." />
          <Link className="text-sm font-semibold text-tealsoft-600 hover:underline" href="/recipes">
            Back to recipes
          </Link>
        </Container>
      </div>
    );
  }

  const related = recipe.related
    .map((relatedSlug) => recipeSummaries.find((r) => r.slug === relatedSlug))
    .filter(Boolean) as Array<(typeof recipeSummaries)[number]>;

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-navyink-900/10">
          <Image
            src={recipe.heroImageUrl}
            alt={`${recipe.title} hero image`}
            width={1600}
            height={900}
            className="h-56 w-full object-cover sm:h-80"
          />
          <div className="p-6 sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-tealsoft-600">Recipe</div>
                <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{recipe.title}</h1>
                <p className="mt-3 text-sm leading-relaxed text-navyink-700 sm:text-base">{recipe.description}</p>
              </div>
              <div className="mt-4 rounded-2xl bg-cream-100 px-4 py-3 text-sm text-navyink-900 ring-1 ring-navyink-900/10 sm:mt-0">
                <div className="font-semibold">{recipe.rating}</div>
                <div className="text-navyink-700">
                  Prep {recipe.prepTime} • Cook {recipe.cookTime}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <div className="rounded-2xl bg-skysoft-50 p-5 ring-1 ring-navyink-900/10">
                  <div className="text-sm font-semibold text-navyink-900">Printable recipe</div>
                  <p className="mt-2 text-sm leading-relaxed text-navyink-700">
                    TODO: Generate a printable PDF or print-friendly view.
                  </p>
                  <Button className="mt-4 w-full" variant="secondary" onClick={() => window.print()}>
                    Print (Placeholder)
                  </Button>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-2">
                <section className="rounded-2xl bg-white p-6 ring-1 ring-navyink-900/10">
                  <h2 className="font-display text-xl font-semibold">Ingredients</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-navyink-700 sm:text-base">
                    {recipe.ingredients.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-white p-6 ring-1 ring-navyink-900/10">
                  <h2 className="font-display text-xl font-semibold">Instructions</h2>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-navyink-700 sm:text-base">
                    {recipe.instructions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </section>

                <section className="rounded-2xl bg-white p-6 ring-1 ring-navyink-900/10">
                  <h2 className="font-display text-xl font-semibold">Notes</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-navyink-700 sm:text-base">
                    {recipe.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-white p-6 ring-1 ring-navyink-900/10">
                  <h2 className="font-display text-xl font-semibold">Storage tips</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-navyink-700 sm:text-base">
                    {recipe.storage.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <section className="mt-10">
              <h2 className="font-display text-xl font-semibold sm:text-2xl">Related recipes</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/recipes/${r.slug}`}
                    className="rounded-2xl bg-cream-100 px-5 py-4 text-sm font-semibold text-navyink-900 ring-1 ring-navyink-900/10 hover:bg-cream-200"
                  >
                    {r.title} →
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
