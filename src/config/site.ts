export const siteConfig = {
  name: "Guardian Pest Solutions",
  tagline: "Integrated pest defense for homes and businesses",
  description:
    "Licensed pest professionals delivering rapid response treatments, exclusion, and smart monitoring for insects and rodents.",
  contact: {
    phone: "(800) 555-2473",
    email: "hello@guardianpestsolutions.com",
    address: "410 Waverly Plaza, Suite 200, Austin, TX",
    serviceAreas: ["Austin", "Round Rock", "Georgetown", "Cedar Park", "San Marcos"],
  },
  social: {
    facebook: "https://facebook.com/guardianpestsolutions",
    instagram: "https://instagram.com/guardianpestsolutions",
  },
  nav: [
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Resources", href: "/resources" },
    { name: "Booking", href: "/booking" },
  ],
  legal: [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
};

export type NavLink = (typeof siteConfig.nav)[number];
