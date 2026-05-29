import type { RecipeSummary } from "@/components/cards/RecipeCard";

export const recipeCategories = [
  "Easy Family Dinners",
  "Kid-Friendly Meals",
  "Busy Parent Breakfasts",
  "Sweet Treats",
  "Comfort Food",
  "Holiday Favorites"
] as const;

export const recipeSummaries: RecipeSummary[] = [
  {
    slug: "cozy-chicken-rice-bowls",
    title: "Cozy Chicken & Rice Bowls",
    description: "A simple, warm dinner that feels like a hug — weeknight friendly and kid-approved.",
    prepTime: "10 min",
    cookTime: "25 min",
    rating: "Family rating: ★★★★☆ (placeholder)"
  },
  {
    slug: "five-minute-yogurt-parfaits",
    title: "5-Minute Yogurt Parfaits",
    description: "Breakfast that looks fancy, takes almost no time, and makes mornings smoother.",
    prepTime: "5 min",
    cookTime: "0 min",
    rating: "Family rating: ★★★★★ (placeholder)"
  },
  {
    slug: "storybook-banana-muffins",
    title: "Storybook Banana Muffins",
    description: "Soft, cozy muffins for snack plates, lunchboxes, and after-playtime treats.",
    prepTime: "12 min",
    cookTime: "18 min",
    rating: "Family rating: ★★★★☆ (placeholder)"
  }
];

