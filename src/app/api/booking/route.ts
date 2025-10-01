import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validation";
import { sendBookingEmail } from "@/lib/email";
import { syncBookingToFieldRoutes } from "@/lib/fieldroutes";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        issues: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    await sendBookingEmail(parsed.data);
  } catch (error) {
    console.error("SendGrid error", error);
    return NextResponse.json(
      {
        message: "We could not send your booking confirmation email. Please call us to schedule.",
      },
      { status: 500 },
    );
  }

  let fieldRoutesError: Error | null = null;
  try {
    await syncBookingToFieldRoutes(parsed.data);
  } catch (error) {
    fieldRoutesError = error instanceof Error ? error : new Error("Unknown FieldRoutes error");
    console.error("FieldRoutes sync error", fieldRoutesError);
  }

  const response = NextResponse.json({ ok: true, fieldRoutesSynced: !fieldRoutesError });
  if (fieldRoutesError) {
    response.headers.set("X-FieldRoutes-Sync", "failed");
  }
  return response;
}
