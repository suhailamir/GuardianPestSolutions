import { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { pricingTiers } from "@/data/pricing";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pest control pricing across one-time resets, seasonal protection, and total defense plans with rodent coverage.",
};

export default function PricingPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Pricing</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Flexible plans for every property</h1>
        <p className="mt-4 text-lg text-slate-600">
          No hidden fees. Every plan includes digital service reports, smart monitoring integration, and access to the Guardian Pest Solutions AI assistant.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <div
            key={tier.name}
            className="relative flex flex-col gap-6 rounded-[32px] border border-emerald-100 bg-white/90 p-10 shadow-lg shadow-emerald-200/15"
          >
            {tier.highlight ? (
              <span className="absolute right-6 top-6 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {tier.highlight}
              </span>
            ) : null}
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">{tier.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{tier.description}</p>
            </div>
            <div>
              <span className="text-4xl font-semibold text-slate-900">{tier.price}</span>
              <span className="ml-2 text-sm text-slate-500">{tier.cadence}</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                    ✓
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              href="/booking"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Book this plan
            </a>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-8 rounded-[32px] border border-emerald-100 bg-emerald-50/70 p-12 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Add-ons & Upgrades</h2>
          <p className="mt-3 text-sm text-slate-600">
            Customize your plan with seasonal mosquito control, termite coverage, crawl space remediation, or smart device integration. Bundle add-ons to
            unlock multi-property discounts.
          </p>
        </div>
        <ul className="space-y-3 text-sm text-slate-600">
          <li><strong>Mosquito & Tick Program:</strong> $79 per visit (April-October)</li>
          <li><strong>Termite Monitoring:</strong> $349 annual subscription</li>
          <li><strong>Attic Sanitation:</strong> Starting at $599 (includes HEPA vacuum and borate treatment)</li>
          <li><strong>Commercial Compliance Reporting:</strong> $49 per month per location</li>
        </ul>
      </div>

      <div className="mt-16 text-center text-sm text-slate-500">
        <p>
          Need a custom quote for a multi-property portfolio? Email {siteConfig.contact.email} and our commercial team will craft a composite plan within one
          business day.
        </p>
      </div>
    </Container>
  );
}
