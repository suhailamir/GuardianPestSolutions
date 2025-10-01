import { BookingFormValues } from "@/lib/validation";

function getFieldRoutesConfig() {
  const baseUrl = process.env.FIELDROUTES_BASE_URL;
  const apiKey = process.env.FIELDROUTES_API_KEY;
  const username = process.env.FIELDROUTES_USERNAME;
  const password = process.env.FIELDROUTES_PASSWORD;

  if (!baseUrl || (!apiKey && !(username && password))) {
    console.warn("FieldRoutes credentials missing. Skipping CRM sync.");
    return null;
  }

  return { baseUrl, apiKey, username, password };
}

export async function syncBookingToFieldRoutes(payload: BookingFormValues) {
  const config = getFieldRoutesConfig();
  if (!config) {
    return { skipped: true } as const;
  }

  const url = `${config.baseUrl.replace(/\/$/, "")}/api/v1/leads`;

  const body = {
    firstName: payload.fullName.split(" ").slice(0, -1).join(" ") || payload.fullName,
    lastName: payload.fullName.split(" ").slice(-1).join(" ") || payload.fullName,
    email: payload.email,
    phone: payload.phone,
    addressLine1: payload.address,
    city: payload.city,
    postalCode: payload.zip,
    customFields: [
      { name: "PreferredDate", value: payload.preferredDate },
      { name: "PreferredWindow", value: payload.preferredWindow },
      { name: "ServiceSlug", value: payload.serviceSlug },
      { name: "AllowSms", value: payload.allowSms ? "true" : "false" },
    ],
    notes: payload.additionalNotes,
    leadSource: "Website",
  };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
  } else if (config.username && config.password) {
    const credentials = Buffer.from(`${config.username}:${config.password}`).toString("base64");
    headers.Authorization = `Basic ${credentials}`;
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`FieldRoutes responded with ${response.status}: ${errorText}`);
  }

  return { skipped: false } as const;
}
