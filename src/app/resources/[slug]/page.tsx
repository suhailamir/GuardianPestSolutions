import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const guides = {
  "seasonal-pest-checklist": {
    title: "Seasonal Pest Checklist",
    content:
      "Use this placeholder space to publish your seasonal checklist. Swap in the real article or MDX content when ready.",
  },
  "termite-vs-ant-damage": {
    title: "How to Identify Termite Damage vs. Ant Damage",
    content:
      "Break down telltale signs, inspection tips, and when to call Guardian Pest Solutions for a structural assessment.",
  },
  "smart-monitoring-devices": {
    title: "Smart Monitoring Devices Explained",
    content:
      "Explain how connected traps, sensors, and reporting dashboards fit into Guardian Pest Solutions's proactive service plans.",
  },
} as const;

type GuideKey = keyof typeof guides;

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = guides[params.slug as GuideKey];
  return guide
    ? {
        title: guide.title,
        description: "Guardian Pest Solutions pest control resource guide",
      }
    : {
        title: "Guide not found",
      };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = guides[params.slug as GuideKey];

  if (!guide) {
    notFound();
  }

  return (
    <Container className="py-20 text-slate-600">
      <Link href="/resources" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to resources
      </Link>
      <h1 className="mt-6 text-4xl font-semibold text-slate-900">{guide.title}</h1>
      <p className="mt-6 text-base">{guide.content}</p>
      <p className="mt-6 text-sm text-slate-500">
        Replace this with an MDX-based article when you are ready to publish long-form content.
      </p>
    </Container>
  );
}
