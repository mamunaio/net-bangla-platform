# Net Bangla Ltd – Project Rules (always follow)

## Who this is for
Net Bangla Ltd is an international BPO and technology services company. HQ: Aftabnagar, Dhaka. Offices: Denmark (Odense) and Canada (Montreal).
Services: Contact Center and CX, B2B/B2C Lead Generation, SEO, Digital Marketing, Data Processing and Back Office, Finance and Accounting, AI and Data Intelligence, Software and Cloud.
Contact: info@netbanglaltd.com, +88 01970 711632.
Audience: international enterprise buyers (telecom, banking and fintech, government, healthcare, e-commerce, NGOs, multinationals). The site must feel like a premium global agency or enterprise brand, never like a template.

## Stack (do not add other libraries without a written reason)
- Latest stable Next.js, App Router, React, TypeScript in strict mode, pnpm.
- Tailwind CSS v4 with design tokens as CSS variables in globals.css.
- next/font for Bricolage Grotesque (display, weights 600 and 800) and Figtree (body, 400 to 600).
- Animation: CSS and SVG first. Add `motion` only where CSS cannot do the job.
- lucide-react for small UI icons only. All service visuals are custom inline SVG components.
- No UI kits (no MUI, no shadcn themes that change the look).

## Design tokens (single source of truth)
- Page: --bg #040817, --ink #f1f4ff, --muted #8d9bc6, --line rgba(255,255,255,.10), --chip rgba(120,150,255,.14), --glass rgba(14,22,52,.60), --panel #070d26.
- Brand: blue #4d6bff (button base #2b4bff), teal #2ee6c5, violet #a58bff, amber #ffb54d, rose #ff6f9f.
- Division colours: Contact Center #5b7bff, Lead Generation #2ee6c5, SEO #a58bff, Digital Marketing #ffb54d, Data and Back Office #ff6f9f.
- Gradients: primary button 120deg #2b4bff to #5a3cff. Featured card 135deg #2b4bff, #7b3cff 58%, #12d6b8. Contact panel 120deg #2b4bff, #6a3cff 55%, #12c9b0.
- Type: H1 clamp(44px, 6.4vw, 100px), line-height .95, tracking -0.055em, weight 800. H2 clamp(36px, 5.4vw, 76px), line-height .98, tracking -0.045em, weight 800. Body 15 to 19px.
- Radii: pill 999px, glass card 30px, mega panel 32px, contact panel 40px.
- Layout: container 1240px with 24px gutters. Section top spacing 120px (80px below 980px).
- Motion: easing cubic-bezier(.2,.9,.2,1). Reveal 0.8 to 0.9s with translateY 28px. Hover lift -4px. Marquee 45s linear. Everything respects prefers-reduced-motion.
- Breakpoints: main switch at 980px, mega-menu tweak at 1080px.
- Look: dark cinematic glass, blurred aurora blobs and a faint grid behind everything, one signature animated visual per section.

## Engineering rules (error-free protocol)
1. TypeScript strict, no `any`, no `@ts-ignore`. ESLint must report zero errors and zero warnings.
2. Server Components by default. Add 'use client' only on the smallest component that needs state, effects or browser APIs.
3. Hydration safety: never read window, document, matchMedia, Date.now or Math.random during render. Use effects or lazy state. Anything time-based or random must render the same on server and client first.
4. Every useEffect that adds a listener, observer, interval or animation frame must clean it up.
5. Use next/link for internal links, next/image for images, next/font for fonts. Never plain img or a for internal navigation.
6. Accessibility: semantic landmarks, visible focus ring, aria-expanded and aria-controls on the mega menu, Escape closes menus, keyboard reachable everything, alt text, colour contrast AA, reduced-motion support.
7. Progressive enhancement: content must be visible if JavaScript fails. Reveal animations hide content only after JS has marked the page as ready.
8. No layout shift: reserve space for fonts, visuals and counters.
9. No console errors or warnings in the browser, ever.
10. Never hardcode copy inside components. Copy lives in src/content/*.ts.

## Content integrity
- Use only facts the client supplied (numbers, names, addresses, memberships, testimonials).
- Never invent clients, certifications, awards, statistics, team names or quotes.
- Where content is missing, write short draft copy, tag it with a DRAFT comment in the content file, and list it in CONTENT_TODO.md so the client can replace it.
- Headings in sentence case. Short, specific, plain language. No filler such as cutting-edge, world-class, synergy.

## Definition of done for every task
pnpm typecheck, pnpm lint and pnpm build all pass. Playwright smoke test passes (no console or page errors on every route). Screenshots reviewed at 1440, 1024, 768 and 390 pixels wide. Visual parity with the reference confirmed section by section.