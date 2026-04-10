# Mobile review (390×844)

Reviewed the Conduit landing at a common phone viewport. Changes in this PR focus on navigation, touch ergonomics, and viewport metadata.

## What we improved

- **Mobile navigation:** Hamburger control with animated icon, slide-down panel for Process / Proof / Pricing / FAQ, Escape to close, body scroll lock while open, 44–48px touch targets, safe-area padding on the bar.
- **Viewport:** Explicit `viewport` export in `app/layout.tsx` (`themeColor`, `device-width`).
- **Touch:** `touch-action: manipulation` and minimum heights on primary/secondary buttons in `app/globals.css`.
- **FAQ:** Section title uses `md:sticky` only so small screens do not get a sticky heading over accordion content.

## Screenshots

Captured with Playwright (`npm run screenshots:mobile` while `npx next dev -p 3333` is running). Files live in [`docs/mobile-review/`](mobile-review/).

| File | Section |
|------|---------|
| `01-hero.png` | Hero + nav |
| `02-nav-open.png` | Mobile menu expanded |
| `03-pricing.png` | Pricing |
| `04-faq.png` | FAQ |
| `05-inquiry.png` | Inquiry form |

## Demo

- **Production:** [conduit-service.vercel.app](https://conduit-service.vercel.app) (updates after merge + deploy).
- **Local:** `npm run dev` — resize the browser or use device emulation in DevTools.
