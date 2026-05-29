import type { BlogPost } from "@/components/cards/BlogCard";

export const blogCategories = [
  "Twin Life",
  "Dad Life",
  "Family Adventures",
  "Baby Gear",
  "Dog Life",
  "Behind the Books",
  "Recipes",
  "Holidays"
] as const;

export const featuredPosts: BlogPost[] = [
  {
    slug: "our-family-rhythm",
    title: "Our Family Rhythm: Twin Life in Real Time",
    excerpt:
      "A gentle peek into what a normal day looks like with twins, dogs, a teen, and the sweetest kind of chaos.",
    category: "Twin Life",
    dateLabel: "Coming soon"
  },
  {
    slug: "cozy-kitchen-staples",
    title: "Cozy Kitchen Staples We Reach For Weekly",
    excerpt: "Simple pantry wins and warm recipes that keep busy nights feeling calm and cared for.",
    category: "Recipes",
    dateLabel: "Coming soon"
  },
  {
    slug: "book-making-magic",
    title: "Behind the Books: Making Storytime Feel Like Home",
    excerpt: "How we think about gentle stories, big feelings, and families who love each other loudly.",
    category: "Behind the Books",
    dateLabel: "Coming soon"
  }
];

