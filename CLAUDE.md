@AGENTS.md

# SHRI Portfolio — Cinematic Photographer Website

A premium cinematic photographer portfolio website built with Next.js 16 App Router. Dark, editorial, brutalist aesthetic inspired by high-fashion photography publications.

## Tech Stack

- **Next.js 16** — App Router, SSG for all pages
- **TypeScript** — Full type safety
- **Tailwind CSS v4** — Utility-first styling with custom design tokens
- **GSAP** — ScrollTrigger, timeline animations, entrance sequences
- **Lenis** — Buttery smooth scroll with GSAP ScrollTrigger sync
- **SplitType** — Text animation utilities
- **Three.js** — Ambient particle canvas in contact section
- **Lucide Icons** — Icon system

## Development

```bash
npm run dev    # Start dev server on http://localhost:3000
npm run build  # Production build
npm run lint   # ESLint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Home page (all sections)
│   ├── globals.css         # Design tokens + global CSS
│   ├── sitemap.ts          # SEO sitemap
│   ├── robots.ts           # robots.txt
│   └── work/[id]/page.tsx  # Individual project pages (SSG)
├── components/
│   ├── ClientShell.tsx     # Client wrapper: Lenis + GSAP + Cursor + Nav
│   ├── Cursor.tsx          # Custom magnetic cursor
│   ├── Loader.tsx          # Cinematic loading screen
│   ├── Nav.tsx             # Fixed navigation
│   ├── ScrollRail.tsx      # Section indicator dots (right side)
│   ├── Hero.tsx            # Fullscreen hero with SVG distortion on SHRI
│   ├── Marquee.tsx         # Scrolling typographic marquee
│   ├── About.tsx           # About section: typography + portrait + bio
│   ├── Work.tsx            # Filterable project grid (12-col)
│   ├── Services.tsx        # Brutalist ticket-style service rows
│   ├── Testimonials.tsx    # Dark editorial testimonial cards
│   ├── Gear.tsx            # Camera gear + 5-step process strip
│   ├── Contact.tsx         # Fullscreen contact + magnetic CTA
│   ├── Footer.tsx          # Multi-timezone footer
│   ├── ProjectDetail.tsx   # Full-page project showcase with masonry gallery
│   └── AmbientCanvas.tsx   # Three.js particle field (lazy loaded)
├── hooks/
│   ├── useReveal.ts        # Intersection Observer reveal system
│   ├── useLenis.ts         # Lenis init + GSAP ScrollTrigger sync
│   └── useGsapReveal.ts    # Advanced GSAP reveal utilities
└── lib/
    ├── data.ts             # All content data (projects, services, gear...)
    └── utils.ts            # cn() merge utility
```

## Design Tokens

```css
--bg: #050505        /* Near-black */
--fg: #efece6        /* Warm off-white */
--fg-dim: #8a8780    /* Dimmed text */
--accent: #ff2d2d    /* Red accent */
--line: #1a1a1a      /* Hairline borders */
```

Typography: Archivo Black (display/brutal) · Bricolage Grotesque (headings) · Inter Tight (body) · JetBrains Mono (metadata)

## Content Updates

All content lives in `src/lib/data.ts`. Replace picsum.photos placeholder images with real photography URLs, then add the image domain to `next.config.ts` under `images.remotePatterns`.
