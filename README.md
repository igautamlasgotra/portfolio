# Gautam Lasgotra — Portfolio

> Full stack developer with Flutter as the primary stack — Node.js & Firebase behind it, and Next.js & React on the web.

A premium, Apple-inspired developer portfolio built as a single static page. Glassmorphism UI, brand-logo tech grid, custom cursor, and scroll-triggered motion — engineered to lead with full stack range, Flutter first.

**Live:** [igautamlasgotra.dev](https://igautamlasgotra.dev)

## Tech Stack

Pure **HTML5 + CSS3 + Vanilla JavaScript** — zero dependencies, zero frameworks, no build step. All icons are inlined SVGs, so nothing is fetched from an icon CDN or font. Typography is **Inter** (free/open) with a native system-font fallback stack — no licensed Apple fonts.

## Features

- **Glassmorphism UI** — frosted navbar, cards, and full-screen overlay menu via `backdrop-filter`, with hairline borders and a graceful `@supports` fallback where blur is unsupported.
- **Apple-style typography** — Inter with tight tracking and heavy headings against regular-weight, generously-led body text.
- **Hero type-in** — the lead tagline types itself in on load (no flash of static text), then a dimmer supporting line fades in; both appear instantly under reduced motion.
- **Brand-logo tech grid** — a **Mobile** group leads (Flutter as a prominent anchor tile), followed by Languages / Web / Databases & Backend / AI & Integrations / Developer Tools. Logos sit neutral and animate to their brand colour on hover; the primary stack (Flutter, Google Play, Dart, Firebase, Android Studio) is marked with an accent dot.
- **Flagship project tile** — LEAD Sangam (Flutter + Firebase + Cloud Functions) leads as the visual hero with its real app logo; project cards link out to live sites and, where public, GitHub repos.
- **Custom glowing cursor** — dual-ring magnetic cursor, enabled on any device with a real pointer (`any-pointer: fine`, so it works on touchscreen laptops too) and disabled on pure-touch devices.
- **Scroll-triggered reveals**, **3D tilt cards**, **hero parallax**, and **animated stat counters**.
- **Apple-style mobile menu** — glass icon button animating three lines → X, with a staggered overlay.
- **Fully responsive & accessible** — audited at phone widths with ≈44px tap targets; the Experience/Education timeline drops its rail for clean full-width stacked cards on mobile; heavy effects are reduced on touch devices and `prefers-reduced-motion` is fully respected.

## Project Structure

```
Portfolio/
├── index.html          # Single-page site (all sections)
├── style.css           # All styles, design tokens, responsive + reduced-motion
├── script.js           # Interactions (capability-gated, zero-dep)
├── Resume_Gautam.pdf    # Resume
└── assets/
    ├── profile.png         # Profile photo
    ├── lead.png            # LEAD Sangam logo
    ├── shramik_mark.svg    # Shramik app brand mark
    ├── foundit.png         # FoundIt logo
    └── favicon-*.png       # Favicon suite
```

## Deployment

Git-based continuous deployment on **Vercel**:

```
Local → push to main → Vercel build → live on igautamlasgotra.dev
```

Every push to `main` triggers an automatic build and deploy. The custom `.dev` domain is managed by Vercel with automatic, zero-config HTTPS.

## Sections

- **Hero** — full stack developer positioning with particle/parallax background
- **About** — Flutter-first full stack narrative, profile, and animated stats
- **Skills** — brand-logo toolkit spanning Flutter, Firebase, Next.js, React, TypeScript, Node.js, Gemini API and more, with the primary stack accent-marked
- **Projects** — LEAD Sangam (flagship full-stack platform), Shramik (Flutter app) and [FoundIt](https://foundit-phi.vercel.app/) (React, Node.js, Express & MongoDB web app with Gemini matching)
- **Experience, Education & Certification** — LEAD, Yenew Technologies & IIT Jammu internships, SMVDU B.Tech, ServiceNow micro-certification
- **Contact** — GitHub, LinkedIn, WhatsApp, email, and resume download

---

*Designed & built by Gautam Lasgotra — coded from scratch, no frameworks, no templates.*
