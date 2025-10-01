export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  category: "Insect Control" | "Rodent Control" | "Seasonal Programs";
  heroImage: string;
  highlights: string[];
  idealFor: string;
  arrivalWindow: string;
  followUp: string;
  faqs: ServiceFaq[];
  startingPrice: string;
};

export const serviceCatalogue: Service[] = [
  {
    slug: "ants",
    title: "Ant & Carpenter Ant Treatment",
    summary:
      "Pinpoint colony elimination using non-repellent micro-injections, precision baits, and moisture control to lock pests out for good.",
    category: "Insect Control",
    heroImage: "/images/services/ants.svg",
    highlights: [
      "Full property inspection mapping all colonies and satellite nests",
      "Dry foam and gel baits that target queens and larvae",
      "Perimeter micro-encapsulated barrier that remains effective for 90 days",
      "Entry-point sealing with low-VOC materials",
    ],
    idealFor: "Homes seeing high ant trails, kitchens, and damp crawl spaces",
    arrivalWindow: "Same-day or next-day (Mon-Sat)",
    followUp: "30-day follow-up visit included",
    faqs: [
      {
        question: "How quickly will the ants disappear?",
        answer: "You should see activity drop within 24 hours and complete elimination in 7-10 days as the bait cycles through the colony.",
      },
      {
        question: "Is it safe for kids and pets?",
        answer: "Yes. We use targeted bait placements and low-impact materials that are pet and family friendly when applied as directed.",
      },
    ],
    startingPrice: "$189",
  },
  {
    slug: "termites",
    title: "Termite Defense & Monitoring",
    summary:
      "Protect structural wood with subterranean baiting, in-ground monitoring, and localized foam treatments backed by a repair warranty.",
    category: "Insect Control",
    heroImage: "/images/services/termites.svg",
    highlights: [
      "Infrared inspection and moisture mapping",
      "Sentricon-style baiting stations with quarterly service",
      "Localized wall void foaming for active termites",
      "Annual renewal with bonded damage warranty",
    ],
    idealFor: "Properties with soil contact, crawl spaces, or prior termite history",
    arrivalWindow: "Schedule within 48 hours",
    followUp: "Quarterly monitoring and annual renewal",
    faqs: [
      {
        question: "Do you offer termite letters?",
        answer: "Yes, we provide WDI reports for real estate transactions within 24 hours of inspection.",
      },
      {
        question: "What is the warranty coverage?",
        answer: "Our plan includes an annual bonded warranty that covers retreatment and qualifying repairs if termites return.",
      },
    ],
    startingPrice: "$799",
  },
  {
    slug: "mosquitoes",
    title: "Mosquito & Tick Suppression",
    summary:
      "Pulse treatments every 21 days that target adult populations and breeding grounds for a bite-free outdoor season.",
    category: "Seasonal Programs",
    heroImage: "/images/services/mosquitoes.svg",
    highlights: [
      "Backpack misting with botanical actives",
      "Larvicide briquettes for standing water",
      "Smart traps with app-based activity logging",
      "Optional special event one-time treatments",
    ],
    idealFor: "Homes with outdoor living spaces, pools, or wooded lots",
    arrivalWindow: "Service routes twice weekly April-October",
    followUp: "Return visits every 21 days",
    faqs: [
      {
        question: "Will rain wash treatments away?",
        answer: "Treatments bond to foliage within 30 minutes and hold through average rainfall. We retreat if a storm hits within 24 hours.",
      },
      {
        question: "Do you service HOAs?",
        answer: "Yes, we provide HOA and commercial outdoor programs with shared pricing tiers.",
      },
    ],
    startingPrice: "$79 / visit",
  },
  {
    slug: "rodents",
    title: "Rodent Proofing & Sanitation",
    summary:
      "Seal entry points, remove contaminated insulation, and deploy smart monitoring to keep rodents out permanently.",
    category: "Rodent Control",
    heroImage: "/images/services/rodents.svg",
    highlights: [
      "Thermal fogging and HEPA vacuum cleanouts",
      "Exclusion sealing with steel mesh and weatherproof compounds",
      "Remote monitoring traps with instant alerts",
      "Insulation replacement with borate-treated cellulose",
    ],
    idealFor: "Attics, crawl spaces, and food storage areas",
    arrivalWindow: "After-hours emergency options available",
    followUp: "30-day monitoring with bait station service",
    faqs: [
      {
        question: "Do you remove dead rodents?",
        answer: "Yes, our team removes droppings and carcasses, sanitises the area, and deodorises to eliminate odors.",
      },
      {
        question: "Can you repair chewed entry points?",
        answer: "We repair most soffit, fascia, and vent openings on-site. Structural repairs can be coordinated with our partner contractors.",
      },
    ],
    startingPrice: "$349",
  },
];
