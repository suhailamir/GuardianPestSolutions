import { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/components/forms/booking-form";
import { serviceCatalogue } from "@/data/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Book a Service",
  description:
    "Lock in a Guardian Pest Solutions pest control appointment. Choose your service, preferred date, and time window in under two minutes.",
};

export default function BookingPage() {
  return (
    <Container className="py-20">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Book now</span>
            <h1 className="text-4xl font-semibold text-slate-900">Check availability and confirm your visit</h1>
            <p className="text-lg text-slate-600">
              Once submitted, our dispatcher syncs your request to FieldRoutes, emails you a calendar invite, and follows up by SMS within minutes.
            </p>
          </div>
          <div className="grid gap-6 rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">What to expect</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>• Immediate confirmation email with appointment summary</li>
              <li>• Technician arrival window reminders 24 hours and 60 minutes before service</li>
              <li>• Digital service report and photos delivered to your inbox</li>
            </ul>
            <div className="rounded-2xl bg-emerald-50/70 p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Popular services</p>
              <ul className="mt-3 space-y-2 text-sm text-emerald-700">
                {serviceCatalogue.slice(0, 3).map((service) => (
                  <li key={service.slug}>{service.title}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Need help first?</h2>
            <p className="mt-2 text-sm text-slate-600">
              Call {siteConfig.contact.phone} or email {siteConfig.contact.email}. You can also chat with our AI assistant to identify pests before
              you book.
            </p>
          </div>
        </div>
        <BookingForm />
      </div>
    </Container>
  );
}
