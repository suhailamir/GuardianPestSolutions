import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { serviceCatalogue } from "@/data/services";

const heroStats = [
  { label: "Same-day responses", value: "95%" },
  { label: "Return visits covered", value: "30 days" },
  { label: "5-star reviews", value: "1.2k" },
];

const processSteps = [
  {
    title: "Assess & Identify",
    description:
      "Certified technicians inspect attics, crawl spaces, and structural hotspots while capturing thermal imagery and pest samples for precise ID.",
  },
  {
    title: "Treat & Protect",
    description:
      "We deploy targeted, low-impact treatments tailored to the pest species and property layout, backed by exclusion sealing and smart monitoring.",
  },
  {
    title: "Monitor & Report",
    description:
      "Every visit generates a digital service report with media, product usage, and follow-up recommendations synced directly to your FieldRoutes portal.",
  },
];

const testimonials = [
  {
    quote:
      "Guardian Pest Solutions had a technician on-site within two hours and sealed every rodent entry. The AI assistant even identified the droppings we found.",
    name: "Lena K.",
    role: "Homeowner, Cedar Park",
  },
  {
    quote:
      "Our restaurant can't risk downtime. Guardian Pest Solutions monitoring monitoring traps alert us instantly, and bookings are confirmed without a phone call.",
    name: "Marcus H.",
    role: "GM, Hilltop Bistro",
  },
];

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.guardianpestsolutions.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PestControl",
  name: siteConfig.name,
  url: siteUrl,
  image: `${siteUrl}/images/services/rodents.svg`,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  sameAs: Object.values(siteConfig.social).filter(Boolean),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.address,
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78701",
    addressCountry: "US",
  },
  areaServed: siteConfig.contact.serviceAreas.map((area) => ({
    "@type": "City",
    name: area,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Guardian Pest Solutions Services",
    itemListElement: serviceCatalogue.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
      },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "USD",
        price: service.startingPrice.replace(/[^0-9.]/g, ""),
      },
    })),
  },
};

export default function HomePage() {
  return (
    <>
      <Script id="guardianpestsolutions-ld" type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </Script>
      <div className="space-y-28 pb-28">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_60%)]" />
          <Container className="grid gap-16 pb-24 pt-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div className="space-y-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
                Total pest clarity in one visit
              </span>
              <h1 className="text-balance text-5xl font-semibold text-slate-900 sm:text-6xl">
                AI-powered pest control that keeps homes and businesses spotless.
              </h1>
              <p className="text-lg text-slate-600">
                Guardian Pest Solutions combines expert technicians with smart monitoring and instant AI support so you can diagnose, book, and resolve pest problems without the guesswork.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-600/10 transition hover:bg-emerald-500"
                >
                  Check availability
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-200 px-8 py-3 text-base font-semibold text-emerald-700 hover:border-emerald-300"
                >
                  Explore services
                </Link>
              </div>
              <dl className="grid gap-6 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-emerald-100 bg-white p-6 text-center shadow-sm">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-600">{stat.label}</dt>
                    <dd className="mt-2 text-2xl font-semibold text-slate-900">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-tr from-emerald-100 via-white to-cyan-50" />
              <div className="rounded-[32px] border border-white/60 bg-white/80 p-6 shadow-xl backdrop-blur">
                <div className="rounded-[24px] border border-emerald-100 bg-emerald-50/60 p-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Live booking snapshot</p>
                  <div className="mt-4 space-y-4">
                    <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Today</p>
                        <p className="text-sm text-slate-500">4 slots remaining</p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-700">Same-day</span>
                    </div>
                    <div className="rounded-2xl bg-slate-900 p-5 text-white">
                      <p className="text-sm uppercase tracking-wide text-emerald-200">AI assistant highlight</p>
                      <p className="mt-3 text-sm text-slate-100">
                        &ldquo;Upload the photo you captured and I&rsquo;ll match the pest with the right treatment plan in seconds.&rdquo;
                      </p>
                    </div>
                    <div className="grid gap-3 text-sm text-slate-600">
                      <div className="flex items-center justify-between rounded-xl bg-white p-3">
                        <span>Termite Inspection</span>
                        <span className="font-semibold text-slate-900">Tomorrow 9-11a</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white p-3">
                        <span>Mosquito Barrier</span>
                        <span className="font-semibold text-slate-900">Fri 1-3p</span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-white p-3">
                        <span>Rodent Exclusion</span>
                        <span className="font-semibold text-slate-900">Sat 8-10a</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="services">
          <Container className="space-y-12">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Targeted programs</span>
              <h2 className="mt-4 text-4xl font-semibold text-slate-900">Treatments that tackle the root cause</h2>
              <p className="mt-3 text-lg text-slate-600">
                Choose from specialized programs for insects and rodents or bundle full-property protection into one plan.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {serviceCatalogue.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group grid gap-6 rounded-[28px] border border-emerald-100 bg-white/90 p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-xl lg:grid-cols-[auto,1fr]"
                >
                  <div className="relative h-40 w-40 overflow-hidden rounded-[24px] border border-white/60 bg-emerald-100">
                    <Image
                      src={service.heroImage}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1024px) 320px, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">{service.category}</span>
                    <h3 className="mt-3 text-2xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="mt-3 text-sm text-slate-600">{service.summary}</p>
                    <div className="mt-5 flex items-center justify-between text-sm font-semibold text-emerald-700">
                      <span>Starting at {service.startingPrice}</span>
                      <span className="inline-flex items-center gap-2 text-emerald-600">
                        View details
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="h-4 w-4"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <section>
          <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">How it works</span>
              <h2 className="text-4xl font-semibold text-slate-900">A proven, data-backed treatment workflow</h2>
              <p className="text-lg text-slate-600">
                From the first AI-powered assessment to the final follow-up report, Guardian Pest Solutions connects every touchpoint so you stay informed and in control.
              </p>
              <div className="space-y-5">
                {processSteps.map((step, index) => (
                  <div key={step.title} className="rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-sm">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-base font-semibold text-white">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                        <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Smart monitoring</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">Real-time reporting synced to FieldRoutes</h3>
              <p className="mt-3 text-sm text-slate-600">
                Service reports, technician notes, captured imagery, and invoices flow directly into your FieldRoutes CRM. Future-ready architecture lets us connect HubSpot or Salesforce without refactoring the booking pipeline.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>• Secure API integration with token refresh support</li>
                <li>• Automated email confirmations with calendar invites</li>
                <li>• Event webhooks for marketing and retention campaigns</li>
              </ul>
            </div>
          </Container>
        </section>

        <section>
          <Container className="rounded-[36px] border border-emerald-100 bg-white/90 p-12 shadow-xl">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div className="space-y-4">
                <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Testimonials</span>
                <h2 className="text-4xl font-semibold text-slate-900">Trusted by property managers and homeowners alike</h2>
                <p className="text-lg text-slate-600">
                  Our 1,200+ 5-star reviews come from rapid response times, meticulous exclusion work, and crystal-clear communication throughout every treatment.
                </p>
              </div>
              <div className="grid gap-6">
                {testimonials.map((testimonial) => (
                  <blockquote key={testimonial.name} className="rounded-[28px] border border-emerald-50 bg-emerald-50/60 p-8 text-slate-700">
                    <p className="text-lg italic">“{testimonial.quote}”</p>
                    <footer className="mt-4 text-sm font-semibold text-slate-900">
                      {testimonial.name}
                      <span className="ml-2 font-normal text-slate-500">{testimonial.role}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section>
          <Container className="grid gap-10 rounded-[36px] border border-emerald-200 bg-emerald-600 p-12 text-white lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold">Ready for a pest-free property?</h2>
              <p className="mt-3 text-lg text-emerald-100">
                Upload pest photos, receive treatment recommendations, and lock in your preferred time slot in under two minutes.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-emerald-100">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-emerald-700 shadow-lg shadow-black/10 transition hover:bg-emerald-50"
              >
                Start booking
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-3 text-base font-semibold text-white hover:border-white"
              >
                Browse FAQs
              </Link>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
