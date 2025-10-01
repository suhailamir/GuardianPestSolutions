import sgMail from "@sendgrid/mail";
import { BookingFormValues } from "@/lib/validation";

let sendgridInitialized = false;

function ensureSendgridConfigured() {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.warn("SENDGRID_API_KEY not configured. Booking emails will not be sent.");
    return false;
  }
  if (!sendgridInitialized) {
    sgMail.setApiKey(apiKey);
    sendgridInitialized = true;
  }
  return true;
}

export async function sendBookingEmail(payload: BookingFormValues) {
  if (!ensureSendgridConfigured()) {
    return;
  }

  const recipient = process.env.BOOKING_NOTIFICATIONS_EMAIL ?? payload.email;
  const html = `
    <h2>New Guardian Pest Solutions Booking Request</h2>
    <p><strong>Name:</strong> ${payload.fullName}</p>
    <p><strong>Email:</strong> ${payload.email}</p>
    <p><strong>Phone:</strong> ${payload.phone}</p>
    <p><strong>Address:</strong> ${payload.address}, ${payload.city}, ${payload.zip}</p>
    <p><strong>Service:</strong> ${payload.serviceSlug}</p>
    <p><strong>Preferred date:</strong> ${payload.preferredDate}</p>
    <p><strong>Preferred window:</strong> ${payload.preferredWindow}</p>
    <p><strong>SMS opt-in:</strong> ${payload.allowSms ? "Yes" : "No"}</p>
    <p><strong>Notes:</strong> ${payload.additionalNotes ?? "(none)"}</p>
  `;

  await sgMail.send({
    to: recipient,
    from: process.env.BOOKING_FROM_EMAIL ?? "no-reply@guardianpestsolutions.com",
    subject: "New Guardian Pest Solutions booking request",
    html,
  });
}
