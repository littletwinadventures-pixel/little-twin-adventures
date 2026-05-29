import Link from "next/link";

export type RecipeSummary = {
  slug: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  rating: string;
};

export function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className="block rounded-2xl bg-white p-5 shadow-soft ring-1 ring-navyink-900/10 transition hover:-translate-y-0.5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold text-navyink-900">{recipe.rating}</div>
        <div className="text-xs text-navyink-700">
          Prep {recipe.prepTime} • Cook {recipe.cookTime}
        </div>
      </div>
      <div className="mt-3 font-display text-lg font-semibold">{recipe.title}</div>
      <div className="mt-2 text-sm leading-relaxed text-navyink-700">{recipe.description}</div>
      <div className="mt-4 text-sm font-semibold text-tealsoft-600">View Recipe →</div>
    </Link>
  );
}

