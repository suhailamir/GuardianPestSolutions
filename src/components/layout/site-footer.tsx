import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-emerald-50 bg-slate-950 text-slate-100">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-base font-semibold text-white">
            GP
          </span>
          <p className="max-w-xs text-sm text-slate-300">
            {siteConfig.description}
          </p>
          <div className="space-y-1 text-sm text-slate-400">
            <p>{siteConfig.contact.address}</p>
            <p>{siteConfig.contact.phone}</p>
            <p>{siteConfig.contact.email}</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>Insect Treatments</li>
            <li>Rodent Removal</li>
            <li>Smart Monitoring</li>
            <li>Seasonal Prevention</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {siteConfig.nav.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="transition hover:text-emerald-400">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Service Areas</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {siteConfig.contact.serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {siteConfig.legal.map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-emerald-400">
                {item.name}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
