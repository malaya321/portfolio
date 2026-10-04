# Malaya Ranjan Dalabehera — Portfolio

A futuristic, dark-themed personal portfolio for a React Native & Java Spring Boot full-stack developer, built with **Next.js (App Router)** and **Tailwind CSS**. Fully responsive and ready to deploy to Vercel.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

To build for production:

```bash
npm run build
npm run start
```

## Editing your content

Everything you'll want to change lives in **one file**:

```
data/portfolio.ts
```

It controls your name, roles, about text, experience, education, skills, projects, and contact links.

### 1. Contact links

These are already filled in inside the `profile` object in `data/portfolio.ts`. Edit them here if they ever change:

```ts
email: "ranjanmalayatwo000@gmail.com",
phone: "+91 83277 01503",
linkedin: "https://www.linkedin.com/in/malaya-ranjan-dalabehera-b18b9b1b0/",
github: "https://github.com/malaya321",
```

### 2. Project store links

Each project has `playStore` and `appStore` fields set to `"#"` (placeholder). Replace
`"#"` with the real store URLs. Until you do, a `"#"` link renders as a plain platform tag
(Android / iOS / Web) instead of a button, so nothing looks broken in the meantime.

```ts
{
  name: "Book Odisha",
  playStore: "https://play.google.com/store/apps/details?id=...",
  appStore: "https://apps.apple.com/app/id...",
}
```

If a project has no app-store presence (e.g. the web-only "MultiShip"), it uses a `web`
field instead. A project with none of the three fields simply shows no link row.

The first project in the list is the large featured card, and each project's `hue`
(0–360) sets the colour of its glow.

### 3. Resume download

Copy your resume PDF into `public/` and set `resumeUrl: "/Resume.pdf"` in the `profile`
object. A "Résumé" button then appears in the hero.

### 4. Site URL

`siteUrl` in the `profile` object is the canonical address of the deployed site. It feeds the
Open Graph tags, the JSON-LD person schema, `sitemap.xml` and `robots.txt`. Update it if you
move to a custom domain.

## Project structure

```
app/
  layout.tsx           # root layout, fonts, SEO metadata, JSON-LD
  page.tsx             # assembles all sections
  globals.css          # the design system: backdrop, glass panels, motion
  icon.svg             # favicon
  opengraph-image.tsx  # social share card, generated at build time
  sitemap.ts, robots.ts, not-found.tsx
components/
  Navbar, Hero, About, Experience, Skills, Projects, Contact, Footer
  StoreBadge, SectionHeading, icons
  channels        # the one list of contact links (Hero, Contact, Footer)
  PointerFx       # cursor light + card tilt (the only extra client script)
data/
  portfolio.ts    # << edit your content here
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo at https://vercel.com/new.
3. Vercel auto-detects Next.js — just click **Deploy**. No configuration needed.

## Tech

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- TypeScript

All icons are inline SVG and all motion is plain CSS (scroll-driven animations where the
browser supports them), so there are no extra runtime dependencies. Animations switch off
automatically for visitors who prefer reduced motion.
