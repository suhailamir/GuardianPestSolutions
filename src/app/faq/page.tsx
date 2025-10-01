import { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Guardian Pest Solutions pest control treatments, safety, pricing, and scheduling.",
};

const categories = ["General", "Treatments", "Billing"] as const;

type Category = (typeof categories)[number];

export default function FaqPage() {
  return (
    <Container className="py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-emerald-600">Support</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg text-slate-600">
          Everything you need to know about preparation, treatment safety, scheduling, and payments when booking Guardian Pest Solutions services.
        </p>
      </div>

      <div className="mt-16 grid items-start gap-8 lg:grid-cols-[260px_1fr]">
        <nav className="space-y-2 rounded-3xl border border-emerald-100 bg-white/80 p-6 text-sm text-slate-600">
          {categories.map((category) => (
            <a key={category} href={`#${category.toLowerCase()}`} className="block rounded-full px-4 py-2 hover:bg-emerald-50">
              {category}
            </a>
          ))}
        </nav>

        <div className="space-y-10">
          {categories.map((category: Category) => (
            <section key={category} id={category.toLowerCase()} className="space-y-5 rounded-[28px] border border-emerald-100 bg-white/90 p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">{category}</h2>
              <div className="space-y-4">
                {faqs
                  .filter((faq) => faq.category === category)
                  .map((faq) => (
                    <details key={faq.question} className="group rounded-2xl border border-emerald-50 bg-white p-4">
                      <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900">
                        <span className="flex items-center justify-between gap-6">
                          {faq.question}
                          <span className="text-emerald-500 transition group-open:rotate-45">+</span>
                        </span>
                      </summary>
                      <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
                    </details>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
