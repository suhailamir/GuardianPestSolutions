import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const guides = [
  {
    title: "Seasonal Pest Checklist",
    slug: "seasonal-pest-checklist",
    description: "Quarter-by-quarter actions to keep insects and rodents from re-establishing inside your property.",
    readTime: "6 min read",
  },
  {
    title: "How to Identify Termite Damage vs. Ant Damage",
    slug: "termite-vs-ant-damage",
    description: "Spot the difference between carpenter ant frass and subterranean termite tubes before costly repairs.",
    readTime: "8 min read",
  },
  {
    title: "Smart Monitoring Devices Explained",
    slug: "smart-monitoring-devices",
    description: "Understand how Guardian Pest Solutions&apos;s connected traps deliver instant notifications and data-rich reports.",
    readTime: "5 min read",
  },
];

export const metadata: Metadata = {
  title: "Resources & Guides",
  description: "Educational content from Guardian Pest Solutions experts to help you identify pests, prepare for treatments, and protect your home year-round.",
};

export default function ResourcesPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Knowledge base</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Resources & Guides</h1>
        <p className="mt-4 text-lg text-slate-600">
          Field-tested best practices, preparation checklists, and technology spotlights from Guardian Pest Solutions&apos;s entomologists and service directors.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col gap-4 rounded-[28px] border border-emerald-100 bg-white/90 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">{guide.readTime}</span>
            <h2 className="text-xl font-semibold text-slate-900">{guide.title}</h2>
            <p className="text-sm text-slate-600">{guide.description}</p>
            <Link href={`/resources/${guide.slug}`} className="mt-auto text-sm font-semibold text-emerald-700 hover:underline">
              View guide
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-16 grid gap-10 rounded-[32px] border border-emerald-100 bg-white/90 p-10 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-slate-900">Get Guardian Pest Solutions intel before anyone else</h2>
          <p className="text-sm text-slate-600">
            Join the monthly bulletin for service promotions, pest pressure alerts, and AI assistant updates. Zero spam—only helpful insights delivered to your inbox.
          </p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="you@example.com"
            className="h-12 flex-1 rounded-full border border-emerald-100 px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
          />
          <button className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-500">
            Subscribe
          </button>
        </form>
      </div>
    </Container>
  );
}
