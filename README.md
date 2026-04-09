# Conduit

Catalog operations for distributors. Landing page built with Next.js 14, Tailwind CSS, and deployed to Vercel.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

The fastest path:

```bash
npm install -g vercel
vercel
```

Follow the prompts. Or push to GitHub and connect the repo in the Vercel dashboard — it'll detect Next.js automatically and build on every push.

### Environment variables

Optional. Set in the Vercel dashboard under **Settings → Environment Variables**:

- `CONDUIT_INQUIRY_WEBHOOK` — a webhook URL (Zapier, Make, Formspree, n8n) that receives form submissions as JSON. If unset, submissions are logged to Vercel function logs only.

### Domain

1. In Vercel dashboard → **Settings → Domains**, add your domain (e.g. `useconduit.com`).
2. Update the DNS as Vercel instructs.
3. Update the canonical URL in `app/layout.tsx` (the `SITE.url` constant) and `app/sitemap.ts` / `app/robots.ts` to match.

## File Structure

```
├── app/
│   ├── api/inquiry/route.ts    # Form submission handler
│   ├── globals.css             # Typography, grain, animations
│   ├── layout.tsx              # SEO metadata, JSON-LD
│   ├── page.tsx                # The landing page
│   ├── robots.ts               # /robots.txt
│   └── sitemap.ts              # /sitemap.xml
├── components/
│   ├── Nav.tsx                 # Sticky nav with scroll state
│   ├── Hero.tsx                # Editorial headline section
│   ├── Problem.tsx             # Pain-point diagnosis
│   ├── Process.tsx             # 3-step process (light)
│   ├── Proof.tsx               # Case study + metrics + before/after
│   ├── Deliverables.tsx        # Manifest of deliverables (light)
│   ├── Pricing.tsx             # $3,500 flat fee card
│   ├── FAQ.tsx                 # Accordion
│   ├── Inquiry.tsx             # Contact form (light)
│   ├── Footer.tsx
│   ├── Reveal.tsx              # Scroll-triggered reveal wrapper
│   └── CountUp.tsx             # Animated number counter
└── public/
    ├── favicon.svg
    └── og.svg                  # Open Graph image
```

## Design System

- **Fonts**: Fraunces (display serif, with italic variant), IBM Plex Sans (body), IBM Plex Mono (labels, data, pricing). All loaded from Google Fonts.
- **Colors**: `#0F0F0E` (ink), `#F5F1EA` (paper), `#FF4B1F` (rust accent). No gradients. No blue.
- **Layout pattern**: Dark sections alternate with a handful of "paper" (light) sections — Process, Deliverables, Inquiry — to pace the scroll and signal section shifts.
- **Motion**: Scroll-triggered reveals (IntersectionObserver), count-up metrics, subtle grain overlay.

## Customization

### Swap the case study

Open `components/Proof.tsx`. The metrics (`1685`, `1551`, `12`, `14`), the intro copy, and the blockquote at the bottom are all inline — edit them directly. The before/after visual is also inline.

### Swap pricing

Open `components/Pricing.tsx`. The `$3,500` price and the included-items list are inline. The FAQ JSON-LD schema in `app/layout.tsx` also contains a pricing mention — update it to match for SEO consistency.

### Change the brand name

Global find-and-replace `Conduit` → your brand. Update:
- `app/layout.tsx` — `SITE` constant
- `components/Nav.tsx` — wordmark
- `components/Footer.tsx` — wordmark
- `package.json` — `name` field

### Connect the form to a real endpoint

The `/api/inquiry` route currently logs to `console.log`. For production, either:
1. Set `CONDUIT_INQUIRY_WEBHOOK` to forward submissions to Zapier/Make/Formspree/n8n, or
2. Edit `app/api/inquiry/route.ts` directly to call Resend, SendGrid, or your CRM's API.

### OG image

Metadata in `app/layout.tsx` points at `public/og.svg` (1200×630). For maximum social crawler compatibility, you can export a PNG at 1200×630, save as `public/og.png`, and set `openGraph.images` / `twitter.images` in `app/layout.tsx` to `/og.png`.

## SEO Checklist

Already in place:
- Semantic HTML with one `h1` and logical heading hierarchy
- Meta title, description, keywords
- Open Graph + Twitter Card tags
- JSON-LD for Organization, Service, and FAQPage schemas
- Canonical URL
- `robots.txt` and `sitemap.xml` auto-generated

Do after launch:
- Submit sitemap to Google Search Console
- Add Vercel Analytics or Plausible for traffic
- Write 3-5 blog posts targeting long-tail keywords ("shopify catalog migration for plumbing distributors", "quickbooks to shopify product import", etc.) to feed the funnel

## License

Proprietary.
