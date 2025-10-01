import Link from "next/link";
import { Container } from "@/components/ui/container";
import { serviceCatalogue } from "@/data/services";

const categories = ["Insect Control", "Rodent Control", "Seasonal Programs"] as const;

type Category = (typeof categories)[number];

export default function ServicesPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Services</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Precision treatments for every pest challenge</h1>
        <p className="mt-4 text-lg text-slate-600">
          Explore pest programs built to eliminate infestations fast and keep your property protected year-round.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {categories.map((category: Category) => {
          const filtered = serviceCatalogue.filter((service) => service.category === category);
          return (
            <section key={category} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900">{category}</h2>
                <span className="text-sm text-slate-500">{filtered.length} programs</span>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {filtered.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col gap-4 rounded-[28px] border border-emerald-100 bg-white/90 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">{service.category}</span>
                    <h3 className="text-2xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="text-sm text-slate-600">{service.summary}</p>
                    <div className="grid gap-2 text-sm text-slate-500">
                      {service.highlights.slice(0, 3).map((highlight) => (
                        <p key={highlight} className="flex items-start gap-2">
                          <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                            ✓
                          </span>
                          <span>{highlight}</span>
                        </p>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between text-sm font-semibold text-emerald-700">
                      <span>Starting at {service.startingPrice}</span>
                      <span className="inline-flex items-center gap-2">
                        Learn more
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Container>
  );
}
