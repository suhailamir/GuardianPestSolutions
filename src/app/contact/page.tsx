import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Contact Guardian Pest Solutions</h1>
        <p className="mt-4 text-lg text-slate-600">
          Reach us by phone or email, or schedule a booking request and we will send a confirmed appointment window.
        </p>
        <div className="mt-10 grid gap-6 text-left text-slate-600 sm:grid-cols-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Call Us</h2>
            <p className="mt-2 text-base font-semibold text-slate-900">{siteConfig.contact.phone}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Email</h2>
            <p className="mt-2 text-base font-semibold text-slate-900">{siteConfig.contact.email}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Service Areas</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {siteConfig.contact.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
