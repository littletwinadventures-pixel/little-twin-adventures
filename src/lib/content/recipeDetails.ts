import { recipeSummaries } from "@/lib/content/recipes";

export function getRecipeBySlug(slug: string) {
  const summary = recipeSummaries.find((r) => r.slug === slug);

  if (!summary) return null;

  if (slug === "cozy-chicken-rice-bowls") {
    return {
      ...summary,
      heroImageUrl: "https://placehold.co/1600x900/png?text=Recipe+Hero",
      ingredients: [
        "2 cups cooked rice (or microwave rice for speed)",
        "2 cups cooked chicken (rotisserie works great)",
        "1 cup steamed veggies (broccoli or mixed veg)",
        "1/2 cup shredded cheese (optional)",
        "1/4 cup yogurt or sour cream (optional)",
        "Salt + pepper to taste"
      ],
      instructions: [
        "Warm rice and chicken.",
        "Steam veggies until tender-crisp.",
        "Assemble bowls: rice → chicken → veggies → toppings.",
        "Season to taste and serve warm."
      ],
      notes: [
        "Make it kid-friendly by serving toppings on the side.",
        "Swap chicken for beans or tofu for a simple vegetarian option."
      ],
      storage: [
        "Store components separately for best texture.",
        "Refrigerate up to 3 days. Reheat gently with a splash of water."
      ],
      related: ["five-minute-yogurt-parfaits", "storybook-banana-muffins"]
    };
  }

  return {
    ...summary,
    heroImageUrl: "https://placehold.co/1600x900/png?text=Recipe+Hero",
    ingredients: ["TODO: Add ingredients"],
    instructions: ["TODO: Add instructions"],
    notes: ["TODO: Add notes"],
    storage: ["TODO: Add storage tips"],
    related: ["cozy-chicken-rice-bowls"]
  };
}

