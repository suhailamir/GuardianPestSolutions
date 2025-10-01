import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { serviceCatalogue } from "@/data/services";

interface ServicePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return serviceCatalogue.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = serviceCatalogue.find((item) => item.slug === params.slug);
  if (!service) {
    return {
      title: "Service not found",
    };
  }

  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: service.title,
      description: service.summary,
      images: [service.heroImage],
    },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = serviceCatalogue.find((item) => item.slug === params.slug);

  if (!service) {
    notFound();
  }

  const related = serviceCatalogue.filter((item) => item.slug !== service.slug).slice(0, 2);

  return (
    <Container className="py-20">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <article className="space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">{service.category}</span>
            <h1 className="text-4xl font-semibold text-slate-900">{service.title}</h1>
            <p className="text-lg text-slate-600">{service.summary}</p>
          </div>
          <div className="relative h-80 w-full overflow-hidden rounded-[32px] border border-emerald-100 bg-white/70">
            <Image
              src={service.heroImage}
              alt={service.title}
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900">Treatment highlights</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-700">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900">FAQs</h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="rounded-2xl border border-emerald-50 bg-white p-5">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900">
                    <span className="flex items-center justify-between gap-4">
                      {faq.question}
                      <span className="text-emerald-500">+</span>
                    </span>
                  </summary>
                  <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <aside className="space-y-8">
          <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Service snapshot</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><strong>Ideal for:</strong> {service.idealFor}</li>
              <li><strong>Arrival window:</strong> {service.arrivalWindow}</li>
              <li><strong>Follow-up:</strong> {service.followUp}</li>
              <li><strong>Starting at:</strong> {service.startingPrice}</li>
            </ul>
            <Link
              href="/booking"
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Book this service
            </Link>
          </div>
          <div className="space-y-4 rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">You might also need</h3>
            <ul className="space-y-3 text-sm text-emerald-700">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`} className="hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Container>
  );
}
