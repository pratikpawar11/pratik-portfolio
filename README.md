# Pratik Pawar — Secure Portfolio

A premium, SOC-dashboard-inspired portfolio for a Computer Engineering student, built with React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, and tsParticles.

## Stack

- **React 19 + TypeScript** — component architecture
- **Vite** — dev server & build tool
- **Tailwind CSS** — design system (colors, type scale, utilities defined in `tailwind.config.ts`)
- **Framer Motion** — scroll reveals, page transitions, micro-interactions
- **tsParticles** — animated network-node particle background
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev
```

The dev server opens at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — Vercel will auto-detect everything else.

## Project Structure

```
src/
  assets/images/   Profile photo and other bundled images
  components/      Reusable UI primitives (Navbar, Loader, GlowCard, NetworkMap,
                    ComingSoonBadge, EmptyState, etc.)
  layouts/         Page-level layout wrapper (MainLayout)
  pages/           Home.tsx composes all sections
  sections/        One file per portfolio section (Hero, About, Skills, ...)
  hooks/           useTypingEffect, useScrollProgress, useMousePosition, useCountUp
  constants/       data.ts — ALL editable content lives here
  styles/          index.css — Tailwind layers + custom utility classes
```

## Customization Guide

**This is the only file you need to edit for content:** `src/constants/data.ts`

- `PROFILE` — name, role, contact details, CGPA, location, current status
- `PROFILE.github` / `PROFILE.linkedin` / `PROFILE.resume` — each is
  `{ url, available }`. Set `available: true` and fill in `url` once the
  real link exists; the site automatically swaps the "Coming Soon" badge
  for a live link everywhere it's used (navbar, footer, hero, contact).
- `TYPING_ROLES` — phrases cycled in the hero's typing animation
- `IDENTITY_SCAN` / `ABOUT_PARAGRAPHS` — About section
- `SKILLS` — categories and proficiency levels (0–100)
- `PROJECTS` — set `featured: true` on the project you want highlighted.
  Each project's `github` / `demo` also use the `{ url, available }` pattern.
- `EDUCATION` — timeline entries, oldest first. Mark the current one with
  `current: true` to show the "In Progress" badge.
- `CERTIFICATES` — starts empty; the Certificates section shows an honest
  empty state until you add real credentials here.
- `EXPERIENCE` — starts empty; the Experience section shows an honest
  empty state until you add a real role here.
- `FOCUS_AREAS` — "Currently Building & Learning" section; update as your
  focus shifts.

### Profile Photo

Replace `src/assets/images/profile.jpg` with your own photo (same filename,
or update the import in `src/sections/Hero.tsx`). Keep it reasonably
compressed (under ~200KB) to protect the Lighthouse performance score.

### Resume

Once you have a real resume, add `public/resume.pdf` and set
`PROFILE.resume = { url: "/resume.pdf", available: true }` in `data.ts`.
The Hero and Contact sections will automatically switch from the "Coming
Soon" badge to a working download button.

### Colors & Fonts

Defined once in `tailwind.config.ts` under `theme.extend.colors` / `fontFamily`. Change a value there and it updates everywhere.

| Token | Hex |
|---|---|
| Background | `#050816` |
| Card | `#0B1120` |
| Primary | `#00E5FF` |
| Secondary | `#00FF99` |
| Accent | `#7C3AED` |
| Danger | `#FF4D4F` |
| Muted text | `#94A3B8` |

Fonts: **Orbitron** (headings), **Inter** (body), **JetBrains Mono** (terminal/mono elements) — loaded via Google Fonts in `index.html`.

### Contact Form

The form in `src/sections/Contact.tsx` currently simulates a successful submission on the client. To make it functional, wire the `handleSubmit` function to a service such as [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or your own API route.

## Accessibility & Performance

- Semantic landmarks (`header`, `main`, `footer`, `nav`) and labeled interactive elements
- Visible focus states (`:focus-visible`)
- `prefers-reduced-motion` respected globally
- Profile photo is compressed and served at a fixed size to minimize layout shift
- Particle/animation-heavy components are isolated so they can be lazily loaded if needed
- SEO meta tags, Open Graph, and Twitter Card tags in `index.html`

## License

Personal portfolio template — free to use and modify for your own portfolio.
