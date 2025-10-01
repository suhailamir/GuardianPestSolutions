"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingFormValues } from "@/lib/validation";
import { serviceCatalogue } from "@/data/services";
import { format } from "date-fns";

const timeWindows = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
];

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema) as Resolver<BookingFormValues>,
    defaultValues: {
      serviceSlug: serviceCatalogue[0]?.slug ?? "ants",
      preferredDate: format(new Date(), "yyyy-MM-dd"),
      preferredWindow: timeWindows[0],
      allowSms: true,
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    try {
      setStatus("submitting");
      setMessage("");

      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({ message: "Unable to submit booking." }));
        throw new Error(data.message ?? "Unable to submit booking.");
      }

      setStatus("success");
      setMessage("Thanks! Our scheduling team will confirm your appointment shortly.");
      form.reset({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zip: "",
        serviceSlug: serviceCatalogue[0]?.slug ?? "ants",
        preferredDate: format(new Date(), "yyyy-MM-dd"),
        preferredWindow: timeWindows[0],
        additionalNotes: "",
        allowSms: true,
      });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 rounded-[32px] border border-emerald-100 bg-white/90 p-8 shadow-xl"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-slate-900">Secure your service window</h2>
        <p className="text-sm text-slate-600">
          We route your information to FieldRoutes and send a calendar invite and confirmation email immediately.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" error={form.formState.errors.fullName?.message}>
          <input
            type="text"
            {...form.register("fullName")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Email" error={form.formState.errors.email?.message}>
          <input
            type="email"
            {...form.register("email")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}>
          <input
            type="tel"
            {...form.register("phone")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="(555) 123-4567"
          />
        </Field>
        <Field label="Preferred service" error={form.formState.errors.serviceSlug?.message}>
          <select
            {...form.register("serviceSlug")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
          >
            {serviceCatalogue.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Service address" error={form.formState.errors.address?.message}>
          <input
            type="text"
            {...form.register("address")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="2450 Greenway Blvd"
          />
        </Field>
        <Field label="City" error={form.formState.errors.city?.message}>
          <input
            type="text"
            {...form.register("city")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="Austin"
          />
        </Field>
        <Field label="ZIP" error={form.formState.errors.zip?.message}>
          <input
            type="text"
            {...form.register("zip")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            placeholder="78701"
          />
        </Field>
        <Field label="Preferred date" error={form.formState.errors.preferredDate?.message}>
          <input
            type="date"
            {...form.register("preferredDate")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
            min={format(new Date(), "yyyy-MM-dd")}
          />
        </Field>
        <Field label="Preferred time window" error={form.formState.errors.preferredWindow?.message}>
          <select
            {...form.register("preferredWindow")}
            className="h-12 w-full rounded-2xl border border-emerald-100 bg-white px-4 text-sm text-slate-700 outline-none focus:border-emerald-400"
          >
            {timeWindows.map((window) => (
              <option key={window} value={window}>
                {window}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Tell us more" error={form.formState.errors.additionalNotes?.message}>
        <textarea
          rows={4}
          {...form.register("additionalNotes")}
          className="w-full rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-emerald-400"
          placeholder="Share notes about the pest issue, access instructions, or pets on-site."
        />
      </Field>

      <label className="flex items-center gap-3 text-sm text-slate-600">
        <input type="checkbox" {...form.register("allowSms")} className="h-4 w-4 rounded border-emerald-200" />
        I agree to receive SMS updates about my appointment.
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-8 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting..." : "Request booking"}
        </button>
        <p className="text-xs text-slate-500">By submitting, you agree to our Privacy Policy and Terms.</p>
      </div>

      {message ? (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${
            status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {message}
        </div>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm text-slate-600">
      <span className="font-semibold text-slate-900">{label}</span>
      {children}
      {error ? <span className="text-xs font-semibold text-rose-600">{error}</span> : null}
    </label>
  );
}
