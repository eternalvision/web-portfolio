# Alexander Priadchenko — Personal Engineering Brand

A premium, dark, liquid-glass personal site for **Alexander Priadchenko**, a hands-on
technical lead and senior frontend / platform engineer. Built as an engineering identity
page — not a generic CV — inspired by the spatial discipline of Resend and Vercel, with a
cold techno / fintech atmosphere.

All content is sourced from the résumé (`/public/resume.pdf`). Nothing is invented.

---

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` tokens) + hand-rolled liquid-glass CSS
- **Motion** (`motion/react`) for reveals, the timeline progress rail, tilt and micro-interactions
- **Resend** for the contact form, **Zod** + **react-hook-form** for validation
- `next/font` (Geist Sans, Geist Mono, Instrument Serif)

---

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in values (see below)
pnpm dev                     # http://localhost:3000
```

Build / run production:

```bash
pnpm build
pnpm start
```

> Requires Node.js 20.9+ (Next.js 16 minimum).

---

## Environment variables

| Variable               | Required | Description                                                                                                                                                     |
| ---------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | for mail | Resend API key. Without it the contact form returns a friendly "not configured" message; the rest of the site works. Server-only — never exposed to the client. |
| `CONTACT_TO_EMAIL`     | no       | Where submissions are delivered. Defaults to `al.priadchenko@gmail.com`.                                                                                        |
| `CONTACT_FROM_EMAIL`   | no       | Verified sender. Defaults to `Portfolio <onboarding@resend.dev>` (Resend test mode, no domain needed).                                                          |
| `NEXT_PUBLIC_SITE_URL` | no       | Absolute site URL for SEO metadata / canonical / OG.                                                                                                            |

### Setting up Resend

1. Create an account at [resend.com](https://resend.com) and generate an API key.
2. Put it in `.env.local` as `RESEND_API_KEY=...`.
3. For test mode, the default `onboarding@resend.dev` sender works but can **only deliver to
   the Resend account owner's email**. To send to anyone, verify a domain in the Resend
   dashboard and set `CONTACT_FROM_EMAIL` to an address on that domain.

---

## Project structure

```
app/
  layout.tsx            fonts, SEO metadata, background mount
  page.tsx              section composition + Person JSON-LD
  globals.css           design tokens + liquid-glass system + keyframes
  icon.svg              branded favicon (AP monogram)
  opengraph-image.tsx   generated 1200×630 social card
  api/contact/route.ts  Resend send endpoint (zod-validated, honeypot)

components/
  background.tsx          layered grid / glow / noise (CSS only)
  cursor-glow.tsx         pointer-tracking radial light
  nav.tsx                 sticky glass nav + scroll-spy + mobile sheet
  hero.tsx                hero with staggered reveal + metadata
  photo-card.tsx          cinematic cold-duotone portrait, tilt + shimmer ring
  marquee.tsx             tech ticker
  value-props.tsx         four signature value cards
  experience-timeline.tsx interactive timeline w/ scroll-progress rail + toggle
  case-studies.tsx        three narrative case studies
  skill-constellation.tsx grouped "systems map" of skills
  how-i-work.tsx          temperament + principles + education/langs/certs
  contact.tsx             contact section (direct links + form)
  contact-form.tsx        react-hook-form + zod, loading/success/error states
  glass-card.tsx          reusable glass surface w/ pointer spotlight
  section-heading.tsx     reusable eyebrow + display heading
  reveal.tsx              scroll reveal + staggered group primitives
  icons.tsx               inline GitHub / LinkedIn / monogram marks

lib/
  resume-data.ts        structured résumé data (source of truth) + derived copy
  validations.ts        zod contact schema (shared client/server)
  resend.ts             Resend client + dark HTML email template
  utils.ts              cn() class joiner
```

---

## Design notes

- **Palette** — semantic `--color-bg*` and `--color-ink*` scales with one cold
  `--color-accent`, plus rare iris/mint micro-accents. Restraint over rainbow gradients.
- **Type** — large clean Geist display ↔ small Geist Mono technical metadata, with Instrument
  Serif italic for editorial accent words.
- **Motion** — one orchestrated hero load, scroll reveals, a timeline rail that fills with
  scroll, glass spotlight tracking. Everything degrades under `prefers-reduced-motion`.
- **Accessibility** — semantic landmarks, focus-visible rings, labelled fields, honeypot spam
  protection, `color-scheme: dark`.

---

## Deploy

Optimised for [Vercel](https://vercel.com): import the repo, add the env vars above, deploy.
Any Node 20.9+ host works (`pnpm build` → `pnpm start`).

---

## Updating content

Everything textual lives in [`lib/resume-data.ts`](lib/resume-data.ts) — roles, skills,
education, certifications, languages, links and the derived narrative copy. Edit there; no
strings are scattered through components.
