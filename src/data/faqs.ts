export type FAQ = {
  question: string;
  answer: string;
  category: "General" | "Treatments" | "Billing";
};

export const faqs: FAQ[] = [
  {
    question: "How fast can you schedule a technician?",
    answer: "We reserve emergency slots daily. Most customers receive a same-day or next-day visit depending on location and technician availability.",
    category: "General",
  },
  {
    question: "Are your treatments safe for kids and pets?",
    answer: "Yes. We use targeted applications rated for indoor use and always provide ventilation and re-entry guidance on-site.",
    category: "Treatments",
  },
  {
    question: "Will you notify me before each service?",
    answer: "You receive SMS and email reminders 24 hours prior plus real-time notifications when the technician is en route.",
    category: "General",
  },
  {
    question: "Do you offer maintenance plans for restaurants?",
    answer: "Our Total Defense plan includes weekly monitoring, sanitation reporting, and compliance documentation tailored to commercial kitchens.",
    category: "Treatments",
  },
  {
    question: "How do I pay for my service?",
    answer: "You can pre-pay in the booking form or store a card on file through FieldRoutes for automatic billing after each visit.",
    category: "Billing",
  },
  {
    question: "Can I upload photos of pests before the visit?",
    answer: "Yes. The AI assistant accepts images for identification and shares findings with your technician before arrival.",
    category: "General",
  },
];
