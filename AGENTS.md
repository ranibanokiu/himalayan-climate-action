# HIMALAYAN CLIMATE ACTION — Agent Configuration (`AGENTS.md`)

## 1. Project Overview & Objectives

**Himalayan Climate Action** is a cinematic, scientifically grounded, responsive climate-change awareness landing page highlighting the climate crisis in **Gilgit-Baltistan, Pakistan**, and its global environmental significance.

### Core Objectives

- **Educate visitors** with verified, peer-reviewed and institutional climate data (every statistic cites a credible source and publication year).
- **Create emotional awareness** through immersive Himalayan/Karakoram visual storytelling centered on Gilgit-Baltistan's glaciers, glacial lakes, and mountain communities.
- **Communicate scientific clarity**, including glacier retreat, Glacial Lake Outburst Floods (GLOFs), greenhouse gases ($\text{CO}_2$ and $\text{CH}_4$), and the distinction between ozone-depleting CFCs (Montreal Protocol) and climate-warming GHGs.
- **Inspire practical climate action** across individual, community, and policy-resilience levels.

---

## 2. Technology Stack & Architecture

- **Framework:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with custom brand tokens (`#A8DADC`, `#164B60`, `#071D2B`, `#F7FAFC`, `#315C45`, `#E89B43`) and an 8px spacing scale
- **Typography:** Playfair Display (editorial serif headings) + Inter (clean sans-serif body)
- **3D & WebGL:** Three.js + React Three Fiber (`@react-three/fiber`) for interactive 3D floating ice particles, atmospheric glacier fog, and crystalline terrain ambience
- **Motion & Scroll Storytelling:** GSAP + ScrollTrigger (scroll-scrubbed parallax, section reveals, animated counters) + Framer Motion (interactive cards, modals/accordions, micro-interactions)
- **Icons:** `lucide-react`
- **Code Quality:** ESLint (flat config with TypeScript & React Hooks rules) + Prettier
- **Scope:** Frontend-only static landing page (no unnecessary backend, auth, admin dashboard, or database). Email signup clearly discloses that it is a frontend preview awaiting backend newsletter integration.

---

## 3. Commands

| Action                   | Command                |
| :----------------------- | :--------------------- |
| Install dependencies     | `npm install`          |
| Start local dev server   | `npm run dev`          |
| Type-check               | `npm run typecheck`    |
| Lint codebase            | `npm run lint`         |
| Format with Prettier     | `npm run format`       |
| Check formatting         | `npm run format:check` |
| Production build         | `npm run build`        |
| Preview production build | `npm run preview`      |

---

## 4. Coding Standards & Conventions

1. **TypeScript Strictness:** No `any`, no suppressed type errors (`@ts-ignore`), explicit interfaces for all domain data (statistics, glaciers, impacts, solutions, FAQs, illustrative community voices).
2. **Data Integrity:** Zero fabricated statistics, zero invented real-person identities. Every climate statistic includes `source`, `year`, and `url`. Community testimonials are explicitly labeled as _Illustrative Community Perspectives_ until verified, permission-based interviews are collected.
3. **Accessibility (WCAG 2.1 AA):**
   - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, logical heading hierarchy.
   - Skip-to-content link and visible keyboard focus rings.
   - All motion respects `prefers-reduced-motion` (disabling GSAP parallax, Framer Motion spring travel, and 3D particle motion when requested).
   - Descriptive `alt` attributes on all imagery; decorative elements marked `aria-hidden="true"`.
4. **Performance:** Lazy-loaded below-the-fold images, lightweight Three.js particle geometry with automatic pause/degradation on reduced motion, and clean GSAP `ScrollTrigger` cleanup via `gsap.context()`.
5. **Security:** Never commit `.env`, `.env.*`, API keys, or credentials. Protected by PreToolUse hook.

---

## 5. File Structure

```text
.
├── AGENTS.md                         # Project overview, architecture, standards, DoD
├── BRAND_GUIDELINES.md               # Visual identity, palette, typography, voice
├── .agents/
│   ├── mcp_config.json               # Secure MCP server config (Figma, Context7, Firecrawl)
│   ├── hooks.json                    # Antigravity native lifecycle hooks
│   ├── setting.json                  # Project hook settings mirror
│   ├── hooks/
│   │   ├── pre-tool-protect.cjs      # Blocks edits to .env, secrets, lock files
│   │   ├── post-tool-prettier.cjs    # Auto-formats edited files with Prettier
│   │   └── stop-verify.cjs           # Runs ESLint + production build on Stop
│   ├── agents/
│   │   ├── ui-ux-design-agent.md
│   │   ├── frontend-development-agent.md
│   │   ├── motion-design-agent.md
│   │   ├── climate-research-agent.md
│   │   └── quality-assurance-agent.md
│   └── skills/
│       ├── climate-research/SKILL.md
│       ├── cinematic-web-design/SKILL.md
│       └── motion-experience/SKILL.md
├── public/
│   └── images/                       # Optimized Himalayan & Gilgit-Baltistan visuals
├── src/
│   ├── components/
│   │   ├── layout/                   # Navbar, Footer, SkipLink
│   │   ├── motion/                   # MotionPrimitives, ScrollProgress, AnimatedCounter
│   │   ├── three/                    # GlacierHeroCanvas (Three.js / R3F)
│   │   └── sections/                 # Hero, ClimateCrisis, GilgitBaltistan,
│   │                                 # HumanImpacts, Solutions, HowItWorks,
│   │                                 # CommunityVoices, ImpactCTA, EmailCTA, FAQ
│   ├── data/                         # Verified climate data, GB map points, FAQs
│   ├── hooks/                        # useReducedMotion, useScrollPosition
│   ├── styles/                       # Global CSS & Tailwind theme tokens
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── eslint.config.js
├── .prettierrc
└── vite.config.ts
```

---

## 6. Multi-Agent Team

| Agent                          | Role & Deliverables                                                           | Restricted Tools                                           |
| :----------------------------- | :---------------------------------------------------------------------------- | :--------------------------------------------------------- |
| **UI/UX Design Agent**         | Layout, visual hierarchy, typography, palette, responsive breakpoints         | Figma MCP, `read_file`                                     |
| **Frontend Development Agent** | React + TypeScript components, Tailwind styling, responsive layout            | `read_file`, `write_file`, `edit_file`, `run_command`      |
| **Motion Design Agent**        | Three.js 3D glacier canvas, GSAP ScrollTrigger, Framer Motion, reduced-motion | `read_file`, `write_file`, `edit_file` (motion/3D modules) |
| **Climate Research Agent**     | Verified Gilgit-Baltistan glacier data, GLOF stats, CFC/GHG science           | Context7 MCP, Firecrawl MCP, `read_file`                   |
| **Quality Assurance Agent**    | WCAG AA accessibility, responsiveness, ESLint, typecheck, build verification  | Browser testing, `run_command`, `read_file`                |

---

## 7. Definition of Done

- [ ] All 12 landing page sections (A–L) implemented, responsive across mobile, tablet, and desktop.
- [ ] Every scientific figure cites a verified, credible source and publication year.
- [ ] Community testimonials are transparently labeled as illustrative samples; email CTA transparently discloses frontend-only preview state.
- [ ] Three.js 3D glacier ambience, GSAP ScrollTrigger, and Framer Motion operate smoothly and honor `prefers-reduced-motion`.
- [ ] Zero broken anchor links, placeholder buttons, or console/runtime errors.
- [ ] `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run build` all pass cleanly with exit code 0.
