# 🌐 Portfolio Project Summary — Gautam Lasgotra

A high-performance, premium developer portfolio website co-authored with advanced generative AI. This document serves as the official technical architecture, deployment, and contribution record for **[igautamlasgotra.dev](https://igautamlasgotra.dev)**.

---

## 🛠️ How It Was Built (Technical Architecture)

A React single-page site built with Vite, set inside a live WebGL night scene.

* **Scene:** a Three.js Kyoto temple (moon, torii gate, lanterns, falling maple leaves) whose camera moves with the scroll. Adapted from **Kage** by Meng To / ThreeUI Community under the MIT License (see `THIRD_PARTY_NOTICES.md`).
* **Content:** all copy, projects, skills and experience live in `src/content.js`, so updates never touch the layout.
* **Projects:** internship work and personal projects in separate groups, with cards rendered as cloth, a full archive, and a detail view with tech and links for each project.
* **Contact:** a dialog that opens the visitor's mail app or WhatsApp with the message filled in.
* **Sound:** an optional ambience toggle, synthesised in the browser with the Web Audio API. Off until clicked.
* **Fallbacks:** a static backdrop when WebGL is unavailable, lighter effects on touch devices, and reduced-motion support.

---

## 🚀 How It Was Deployed

The website uses a modern **git-based GitOps / Continuous Deployment (CD)** pipeline.

```
Local Code (💻) ➔ Push to GitHub (🐙) ➔ Webhook Trigger ➔ Vercel Edge Build (▲) ➔ Live on igautamlasgotra.dev (🌐)
```

### 📦 Step-by-Step Pipeline
1. **Version Control:** Hosted in the private/public GitHub repository: `github.com/igautamlasgotra/portfolio`.
2. **Edge Hosting & CD:** Connected directly to **Vercel's global CDN network**. Every code change pushed to the `main` branch automatically triggers a Vite build and deployment.
3. **Optimized Assets:** The updated CV (`Resume_Gautam.pdf`) and brand favicons are versioned directly in the Git tree, ensuring zero asset drift.

---

## 🌐 Custom Domain & Security

The domain was officially registered and configured directly via Vercel.

* **Domain Name:** `igautamlasgotra.dev`
* **TLD Authority:** `.dev` (Google-owned premium registry, which strictly mandates HTTPS).
* **DNS Setup:** Managed natively by Vercel nameservers. This completely removes manual DNS zone files, A records, and TXT record management.
* **Security & SSL:** Zero-configuration Automatic SSL certificate provisioning and automatic renewals managed by Let's Encrypt through Vercel.

---

## 🤖 AI Collaboration & Co-Authoring Declaration

This portfolio website is officially co-authored under a **Human-AI Developer Partnership**.

### 🤝 Contribution Breakdown

| Task Area | Gautam Lasgotra (Human Developer) | Antigravity (AI Coding Assistant) |
|---|---|---|
| **Design Direction** | Chose the overall look and feel, profile positioning, and colour theme. | Implemented custom CSS, transitions, animations, and typography tokens. |
| **Logic & Interactive Flows** | Supervised animations, identified Safari layout glitches, and requested custom cursor functionality. | Programmed magnetic cursor physics, staggered transitions, and animated mobile overlays. |
| **Favicon Design** | Articulated the requirement for high legibility, contrast, and branding preferences. | Rendered custom 3D glass-and-chrome mockups using diffusion models and compiled multi-scale assets. |
| **Operations & Infrastructure** | Set up GitHub repositories, authenticated Vercel, and purchased the custom `.dev` domain. | Scripted deployment pipelines, managed Windows execution policies via CMD, and synchronized Git/Vercel. |

> [!NOTE]
> This site stands as a benchmark of modern **Advanced Agentic Coding**, proving that collaborative engineering between a focused human developer and a sophisticated AI system can produce state-of-the-art digital products in a fraction of traditional development timelines.
