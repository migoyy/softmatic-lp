# SoftMatic — Landing Page

Modern, production-ready dark-themed landing page for SoftMatic, an IT solutions company.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Framer Motion** for animations
- **Lucide React** for icons

## Design notes

Single dark theme — no toggle, no light mode. The aesthetic is deep navy + bright brand blue, paired with the characterful Fraunces serif (display) and Plus Jakarta Sans (body). The hero features a custom orbit illustration with the SoftMatic brand mark at its core.

## Structure

```
app/
  globals.css       # Tailwind layers + base styles
  layout.tsx        # Root layout, font loading
  page.tsx          # Composes all sections

components/
  Container.tsx           # Layout primitive (default / narrow / wide)
  Logo.tsx                # Brand mark + wordmark lockup
  Navbar.tsx              # Sticky, scroll-aware, mobile menu
  Hero.tsx                # Headline + custom orbit illustration
  ServiceCard.tsx         # Reusable card
  ServicesSection.tsx     # 6 services in a 3-col grid
  WhyChooseUs.tsx         # Glassmorphic benefits panel
  FeatureHighlights.tsx   # 4 outcome pillars
  CTASection.tsx          # Final converting banner with contact info
  Footer.tsx              # Contact info + link columns

lib/
  cn.ts             # className merge helper

public/
  softmatic-logo.png   # Brand mark (transparent PNG)
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

- **Colors** — edit the `ink` and `brand` palettes in `tailwind.config.ts`.
- **Copy** — all section text lives inside its component file.
- **Services** — edit the `SERVICES` array in `components/ServicesSection.tsx`.
- **Logo** — replace `public/softmatic-logo.png` with your own transparent PNG.
