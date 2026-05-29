import type { GearItem } from "@/components/cards/GearCard";

export const gearCategories = [
  "Twin Strollers",
  "Car Seats",
  "Diaper Bags",
  "Sleep Gear",
  "Feeding Gear",
  "Baby Monitors",
  "Dog + Baby Safety",
  "Dad Survival Gear"
] as const;

export const gearItems: Record<(typeof gearCategories)[number], GearItem[]> = {
  "Twin Strollers": [
    {
      id: "stroller-1",
      name: "Everyday Double Stroller (Placeholder)",
      whyWeLikeIt: "Smooth push, easy folds, and happy-kid seating (TODO: add real notes).",
      bestFor: "Daily errands and neighborhood walks",
      href: "#"
    }
  ],
  "Car Seats": [
    {
      id: "carseat-1",
      name: "Convertible Car Seat (Placeholder)",
      whyWeLikeIt: "Comfort + easy cleaning on messy snack days (TODO).",
      bestFor: "Long-term use from baby to big kid",
      href: "#"
    }
  ],
  "Diaper Bags": [
    {
      id: "bag-1",
      name: "Backpack Diaper Bag (Placeholder)",
      whyWeLikeIt: "Hands-free, fits bottles and extra outfits (TODO).",
      bestFor: "Twin outings and travel days",
      href: "#"
    }
  ],
  "Sleep Gear": [
    {
      id: "sleep-1",
      name: "Sound Machine (Placeholder)",
      whyWeLikeIt: "Helps the whole house feel calmer at bedtime (TODO).",
      bestFor: "Naps and bedtime routines",
      href: "#"
    }
  ],
  "Feeding Gear": [
    {
      id: "feed-1",
      name: "High Chair (Placeholder)",
      whyWeLikeIt: "Easy wipe-down and sturdy for wiggly babies (TODO).",
      bestFor: "Daily meals and quick snacks",
      href: "#"
    }
  ],
  "Baby Monitors": [
    {
      id: "monitor-1",
      name: "Video Monitor (Placeholder)",
      whyWeLikeIt: "Clear picture and reliable connection (TODO).",
      bestFor: "Twin nurseries and nap checks",
      href: "#"
    }
  ],
  "Dog + Baby Safety": [
    {
      id: "safety-1",
      name: "Baby Gate (Placeholder)",
      whyWeLikeIt: "Creates a calm boundary for playtime and puppy zoomies (TODO).",
      bestFor: "Safe zones and dog + baby intros",
      href: "#"
    }
  ],
  "Dad Survival Gear": [
    {
      id: "dad-1",
      name: "Coffee Tumbler (Placeholder)",
      whyWeLikeIt: "Because someone warmed up the same cup three times (TODO).",
      bestFor: "On-the-go chaos management",
      href: "#"
    }
  ]
};

