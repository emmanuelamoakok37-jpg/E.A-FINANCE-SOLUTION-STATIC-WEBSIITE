# E.A. Finance Solutions

**Slogan:** Trusted Financial Solutions, Built on Compliance.

Production-ready static marketing site for E.A. Finance Solutions, a Ghana-based financial advisory and consulting practice. The build uses the Next.js App Router with TypeScript, CSS Modules, static export, and client-side enhancements for navigation, scroll reveals, counters, testimonials, forms, and consultation booking.

## Prerequisites

- Node.js 20.x or newer (LTS recommended)
- npm 10+ (ships with Node)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:3000`).

## Production build and static export

```bash
npm run build
```

This project sets `output: "export"` in `next.config.ts`. The static site is emitted to the `out/` folder after a successful build. Deploy `out/` to any static host (S3, Azure Static Web Apps, Netlify, GitHub Pages with the correct base path, and similar).

## Lint

```bash
npm run lint
```

## Project structure

- `app/` — App Router routes, global styles, layout, and page-level CSS modules
- `components/` — UI sections (Navbar, Footer, Hero, services blocks, modals, and so on)
- `hooks/` — Shared client hooks (`useScrollReveal`, `useCountUp`, `usePrefersReducedMotion`)
- `public/images/` — Brand logo and photography used on the site

## Configuration notes

- Replace the WhatsApp number in `components/WhatsAppFloat/WhatsAppFloat.tsx` with your live business line (E.164 format in the `wa.me` link).
- Update contact email, phone, and office address in `components/Footer/Footer.tsx` and `app/contact/page.tsx` to match production details.
- Set `metadataBase` in `app/layout.tsx` to your real domain when you know the final URL.

## Credits

- Typography: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Inter](https://fonts.google.com/specimen/Inter) via `next/font/google` (self-hosted at build time).
- Brand imagery: client-supplied logo and photography stored under `public/images/` (`logo.png`, `advisory-professional.png`, `services-desk.png`).
