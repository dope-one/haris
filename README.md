# Tokenwise

Marketing site for **Tokenwise** — an AI cost-engineering studio that cuts LLM
token spend with semantic caching, RAG context pipelines, and n8n orchestration.

Built with **Vite + React + TypeScript + Tailwind CSS + Framer Motion**. Dark,
minimal aesthetic with glassmorphism, scroll-driven motion, and an animated
spend dashboard.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Structure

```
src/
  App.tsx                 # page composition
  index.css               # design tokens, glass + noise utilities
  lib/                    # motion variants, helpers
  components/
    Ambient.tsx           # fixed gradient/grid backdrop + scroll progress
    Cursor.tsx            # custom magnetic cursor
    Navbar.tsx, Logo.tsx
    primitives/           # Reveal, Magnetic, Counter, Marquee, Icons, SectionHeading
    sections/             # Hero, TrustBar, Problem, Services, Statement,
                          # Method, Results, Testimonials, Faq, Contact, Footer
```

## Design notes

- **Palette:** near-black ink, bone off-white, single lime accent.
- **Type:** Clash Display (headings), General Sans (body), Instrument Serif
  (editorial accents), JetBrains Mono (labels) — loaded via Fontshare/Google.
- **Motion:** Framer Motion reveals, scroll-linked progress, animated counters,
  marquees, and floating glass chips.

The contact form is currently front-end only (shows a success state on submit).
Wire it to a real endpoint before launch.
