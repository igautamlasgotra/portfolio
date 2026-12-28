# Gautam Lasgotra — Portfolio

> Full stack developer with Flutter as the primary stack — Node.js & Firebase behind it, and Next.js & React on the web.

My portfolio, set inside a live 3D Kyoto temple at night. The camera moves through the scene as you scroll from section to section.

**Live:** [igautamlasgotra.dev](https://igautamlasgotra.dev)

## Tech Stack

- **React 19 + Vite**
- **Three.js** WebGL scene, with a static fallback when WebGL is unavailable
- **Web Audio API** for the optional night ambience (no audio files)
- **Onest** and **Noto Sans JP** typefaces, self-hosted

## Sections

- **Hero** — positioning and quick links
- **About** — background, stats and resume
- **Internship Work** — LEAD Sangam (LEAD) and [Market Bell](https://play.google.com/store/apps/details?id=com.billionit.market_bell), live on Google Play (Yenew Technologies)
- **Personal Projects** — Shramik (Flutter app) and FoundIt (full-stack web app)
- **Craft & Toolkit** — the stack I build with
- **Experience** — LEAD, Yenew Technologies and IIT Jammu internships
- **Education & Certification** — SMVDU B.Tech, ServiceNow micro-certification
- **Contact** — email or WhatsApp

## Local Development

```bash
npm install
npm run dev      # dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Project Structure

```
├── index.html
├── public/
│   ├── Resume_Gautam.pdf
│   ├── assets/          # photo, logos, favicons
│   ├── work/            # project previews
│   └── scene/           # three.js, fonts, foreground cut-outs
└── src/
    ├── content.js       # all copy, projects, skills and experience
    ├── components/
    ├── scene/           # WebGL engine and its stylesheet
    ├── ambience.js
    └── site.css
```

To update the site's content, edit `src/content.js`.

## Deployment

Every push to `main` triggers a Vercel build and deploys to igautamlasgotra.dev.

## Credits

The 3D scene is adapted from **Kage** by Meng To / [ThreeUI Community](https://github.com/MengTo/threeui), MIT License. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
