# Press Gang Ealing — Landing Page

Premium dry cleaning & laundry service landing page. Built with **Next.js 15 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 + inline styles |
| Animation | Framer Motion 11 |
| Icons | Lucide React |
| Typography | Cormorant Garamond + DM Sans (Google Fonts via `next/font`) |
| Deployment | Vercel (recommended) |

---

## Project Structure

```
pressgang-ealing/
├── app/
│   ├── layout.tsx          # Root layout — metadata, viewport, html/body
│   ├── page.tsx            # Full landing page (single "use client" component)
│   └── globals.css         # Tailwind directives + global resets
│
├── components/             # Ready for extracted sub-components
│
├── lib/
│   ├── constants.ts        # All data (nav, services, testimonials, etc.)
│   └── animations.ts       # Reusable Framer Motion variants
│
├── types/
│   └── index.ts            # Shared TypeScript interfaces
│
├── public/
│   └── preview.html        # Standalone HTML preview (no build needed)
│
├── .env.example            # Environment variable template
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Quick Start

### Prerequisites

- Node.js ≥ 18.17
- npm, yarn, or pnpm

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

---

## Preview (no build needed)

Open `public/preview.html` directly in any browser for an instant visual preview — no Node.js required. Identical design, vanilla JS animations.

---

## Design System

| Token | Value |
|---|---|
| Navy (primary) | `#0A1628` |
| Navy mid | `#1E3A5F` |
| Gold (accent) | `#C8A96E` |
| Gold dark (hover) | `#b89357` |
| Off-white (bg) | `#F9F7F4` |
| Display font | Cormorant Garamond |
| Body font | DM Sans |

---

## Sections

1. **Promo Ticker** — Animated marquee with current offers
2. **Navbar** — Transparent → solid on scroll, mobile hamburger menu
3. **Hero** — Full-height dark navy, floating UI cards, social proof
4. **Stats Bar** — 4 key stats with scroll-triggered animation
5. **How It Works** — 3-step process with dotted connector
6. **Services Grid** — 6 service cards with hover lift and accent bar
7. **Pricing Callout** — Bundle pricing table + inclusions
8. **Trust Banner** — 5 trust cards + new customer offer strip
9. **Testimonials** — 3 review cards + referral programme banner
10. **Footer** — 4-column grid, contact details, legal links

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments on every push.

---

## Customisation

### Update contact details
Edit `lib/constants.ts` → `CONTACT` object.

### Add/edit services
Edit `lib/constants.ts` → `SERVICES` array.

### Change colours
Edit `tailwind.config.ts` → `theme.extend.colors`.

### Replace testimonials
Edit `lib/constants.ts` → `TESTIMONIALS` array.

---

## Contact

**Press Gang Ealing**  
📞 020 8997 1234  
✉️ hello@pressgangealing.co.uk  
📍 Ealing, London, W5  
🌐 [pressgangealing.co.uk](https://pressgangealing.co.uk)
