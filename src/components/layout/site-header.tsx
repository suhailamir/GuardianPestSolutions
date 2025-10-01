"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  const buttonClasses = "inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500";

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100/60 bg-white/85 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white font-semibold tracking-tight">
            GP
          </span>
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-slate-900">{siteConfig.name}</span>
            <span className="text-sm text-slate-500">{siteConfig.tagline}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-emerald-600"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="text-sm font-semibold text-slate-600">{siteConfig.contact.phone}</span>
          <Link href="/booking" className={buttonClasses}>
            Book Now
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-100 text-emerald-700"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-6 w-6"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </Container>

      <div
        className={cn(
          "lg:hidden border-t border-emerald-100 bg-white shadow-sm transition-all",
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none",
        )}
      >
        <Container className="flex flex-col gap-4 py-6">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-base font-medium text-slate-700"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9]/g, "")}`} className="text-base font-semibold text-emerald-700">
              Call {siteConfig.contact.phone}
            </a>
            <Link href="/booking" className={buttonClasses} onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
