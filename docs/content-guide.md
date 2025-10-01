# Updating Website Content

## Services & Pricing
- Services are defined in `src/data/services.ts`.
  - Update `summary`, `highlights`, and FAQ entries per service.
  - Replace `heroImage` with a new asset in `public/images/services/` (SVG, PNG, or JPG).
- Pricing tiers live in `src/data/pricing.ts`.
  - Adjust `price`, `cadence`, and `features` arrays as plans evolve.

## FAQs
- Edit `src/data/faqs.ts`.
  - Group questions by category (`General`, `Treatments`, `Billing`).
  - The FAQ page renders these automatically.

## Resources / Blog
- Placeholder cards live in `src/app/resources/page.tsx` and individual guides in `src/app/resources/[slug]/page.tsx`.
  - Swap in MDX support or a CMS later without touching routing.

## Metadata & SEO
- Global metadata is defined in `src/app/layout.tsx`.
- Local structured data for the homepage is in `src/app/page.tsx` (JSON-LD script).

## Imagery
- Add web-optimized assets to `public/images/`.
- `next/image` handles optimization for service cards; remote assets require updating `next.config.ts` to allow hostnames.

## Translations & Copy
- All copy is plain TypeScript/JSX. For localization, introduce a dictionary under `src/content` and replace inline strings with lookup helpers.
