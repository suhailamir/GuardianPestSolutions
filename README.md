# Guardian Pest Solutions – Marketing Site

Next.js 14 App Router project delivering the marketing, booking, and AI-assistant experience for Guardian Pest Solutions.

## Tech Stack
- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS 4** utilities with bespoke UI components
- **React Hook Form + Zod** for validated booking submissions
- **OpenAI Vision** integration powering the AI support widget
- **SendGrid + FieldRoutes** back office integrations for bookings
- **Google Tag Manager**, Google Analytics, Facebook Pixel, Semrush, Hotjar, and Microsoft Clarity hooks driven by env vars

## Getting Started
```bash
cd GuardianPestSolutions
npm install
npm run dev
```
Visit `http://localhost:3000` to view the site.

### Environment Variables
Copy `.env.example` to `.env.local` and populate credentials:
- `NEXT_PUBLIC_SITE_URL` – canonical domain
- `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_FACEBOOK_PIXEL_ID`
- `NEXT_PUBLIC_HOTJAR_ID` / `NEXT_PUBLIC_HOTJAR_VERSION`, `NEXT_PUBLIC_CLARITY_ID`
- `OPENAI_API_KEY`, `SENDGRID_API_KEY`
- FieldRoutes credentials (`FIELDROUTES_*`) for CRM sync

## Key Scripts
- `npm run dev` – start local dev server
- `npm run lint` – lint codebase
- `npm run build` – production build

## Deployment
Deploy to Vercel (or preferred host), pointing the project root to `GuardianPestSolutions/`. Configure env vars in the hosting platform before promoting to production.
