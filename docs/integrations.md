# Guardian Pest Solutions Web Integrations

## Environment Variables
Create a `.env.local` in the project root with the variables below. Use `.env.example` as a template.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain used for metadata, sitemap, robots |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID |
| `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` | Facebook Pixel identifier |
| `NEXT_PUBLIC_SEMRUSH_VERIFICATION` | Semrush verification token |
| `NEXT_PUBLIC_HOTJAR_ID` / `NEXT_PUBLIC_HOTJAR_VERSION` | Hotjar site ID and script version (default 6) |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID |
| `OPENAI_API_KEY` | API key for GPT-4o/GPT-4.1 vision via `openai` SDK |
| `OPENAI_ASSISTANT_MODEL` | Optional override (defaults to `gpt-4.1-mini`) |
| `SENDGRID_API_KEY` | SendGrid REST API key for booking confirmations |
| `BOOKING_FROM_EMAIL` | From email address used in confirmation emails |
| `BOOKING_NOTIFICATIONS_EMAIL` | Internal email that receives booking submissions |
| `FIELDROUTES_BASE_URL` | FieldRoutes API base URL (e.g. `https://api.fieldroutes.com`) |
| `FIELDROUTES_API_KEY` | FieldRoutes REST API token (preferable) |
| `FIELDROUTES_USERNAME` / `FIELDROUTES_PASSWORD` | Legacy Basic Auth fallback |

## Booking Flow
1. Client submits the booking form (`src/components/forms/booking-form.tsx`).
2. Data is validated via Zod (`src/lib/validation.ts`) and sent to `/api/booking`.
3. Server actions:
   - SendGrid email (`src/lib/email.ts`).
   - FieldRoutes lead sync (`src/lib/fieldroutes.ts`).
4. API responds with `{ ok: true }` even if FieldRoutes fails (failure flagged with `X-FieldRoutes-Sync: failed`).

### Testing
- Use `npm run dev` and submit the form. Without credentials, the API logs warnings instead of throwing.
- Provide `SENDGRID_API_KEY` + `BOOKING_*` to test live emails.
- Provide FieldRoutes sandbox credentials to watch CRM entries appear.

## AI Assistant
- UI lives in `src/components/assistant/assistant-widget.tsx` and renders globally in `SiteLayout`.
- `/api/assistant` composes a Guardian Pest Solutions-specific system prompt with services/pricing data and forwards requests to OpenAI Vision.
- Image uploads stay client-side (base64). Replace with Vercel Blob/S3 for production scale.
- When `OPENAI_API_KEY` is missing, assistant responds with a graceful fallback message.

## Analytics & Tracking
- `AnalyticsScripts` now supports Google Analytics, Google Tag Manager, Facebook Pixel, Semrush, Hotjar, and Microsoft Clarity based on env vars.
- Enable GTM by setting `NEXT_PUBLIC_GTM_ID`; the `<noscript>` iframe helper is rendered in `SiteLayout`.
- Choose Hotjar (`NEXT_PUBLIC_HOTJAR_ID`) or Microsoft Clarity (`NEXT_PUBLIC_CLARITY_ID`) — both can run together if needed.
- Update `next.config.ts` CSP if you introduce new third-party origins.

## SEO & Search Everywhere
- Structured data on the homepage via JSON-LD (`src/app/page.tsx`).
- Sitemap (`src/app/sitemap.ts`) + robots (`src/app/robots.ts`).
- Metadata managed with the Next Metadata API (`src/app/layout.tsx`).

## Deployment Checklist
1. Set all env vars in Vercel project settings.
2. Run `npm run build` locally.
3. Configure Vercel deployment target for `web/` directory.
4. Enable Preview deploys for QA + Lighthouse checks.
5. Add Vercel environment overrides for production secrets (OpenAI, SendGrid, FieldRoutes).
6. After go-live, validate analytics and Pixel events via browser dev tools.
