export type PricingTier = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlight?: string;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "One-Time Reset",
    price: "$249",
    cadence: "per visit",
    description: "Single-visit treatment for a specific pest issue with 30-day retreat guarantee.",
    features: [
      "Full property inspection",
      "Targeted treatment for one pest",
      "Entry point sealing (up to 6 points)",
      "Detailed service report with photos",
    ],
  },
  {
    name: "Season Shield",
    price: "$69",
    cadence: "per month",
    description: "Quarterly protection covering insects and spiders with exterior and interior treatments.",
    highlight: "Most Popular",
    features: [
      "Quarterly exterior treatments",
      "Interior service on request",
      "Mosquito add-on discounts",
      "Smart monitoring traps included",
    ],
  },
  {
    name: "Total Defense",
    price: "$119",
    cadence: "per month",
    description: "Comprehensive insect and rodent program with 24/7 monitoring and emergency response.",
    features: [
      "Bi-monthly proactive visits",
      "Rodent exclusion and attic sanitation",
      "Emergency response within 4 hours",
      "Dedicated account specialist",
    ],
  },
];
