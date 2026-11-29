# ndess Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, editorial personal portfolio for `ndess` with accurate project stories, interactive experiments, and a restrained spatial motion system.

**Architecture:** Fresh Next.js App Router with TypeScript. Keep content in typed project/config data and split the page into focused React components for navigation, hero, projects/dialog, about, experiments, contact, and footer. Use authored CSS, browser APIs, and a lightweight canvas/SVG/CSS object field rather than a heavy animation dependency unless a clear dimensional need appears.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS, browser IntersectionObserver/requestAnimationFrame, semantic HTML.

**Spec:** `docs/superpowers/specs/2026-11-29-ndess-portfolio-design.md`

## Global Constraints

- The official wordmark is exactly lowercase `ndess`, with no special characters or alternate spellings.
- Use charcoal, warm off-white, muted gray, and restrained acid lime.
- Do not invent personal achievements, contact URLs, social links, metrics, clients, awards, or employment.
- Present all CSS-built product previews as illustrative interface studies, never as screenshots.
- Mark LYRICFLOW as an archived concept/experiment.
- Respect reduced motion and provide touch/keyboard interaction.
- Keep the page responsive and visually review desktop, tablet, and mobile sizes.

## Review Focus

- Reduced motion enabled: motion effects must stop or become static while all content remains available.
- Touch viewport: no hover dependency, object motion does not obstruct scrolling or controls.
- Missing contact configuration: show clear configurable placeholders without inventing destination URLs.
- Project detail dialog: opens, closes with Escape and close control, and keeps keyboard focus usable.
- Narrow viewport: long project labels and metadata wrap without horizontal overflow.

---

### Task 1: App foundation and global design system

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`
- Read: `../referenced-chatgpt-conversation-this-is-an/aether/node_modules/next/dist/docs/` relevant App Router, metadata, and CSS guides before using APIs

**Interfaces:**
- Produces the Next App Router shell and global tokens used by all components.

- [ ] Inspect the current Next.js package documentation and scaffold matching the installed supported version.
- [ ] Establish metadata, font stacks, color/spacing/type tokens, responsive base, focus states, reduced-motion defaults, and the `ndess` wordmark shell.
- [ ] Run `npm run lint` and `npm run build`; resolve foundation issues.

### Task 2: Navigation and hero composition

**Files:**
- Create: `src/components/Navigation.tsx`, `src/components/Hero.tsx`, `src/components/SpatialField.tsx`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- `Navigation` links to the page section IDs and tracks the visible section.
- `SpatialField` provides non-blocking decorative objects with reduced-motion and touch-aware behavior.

- [ ] Build desktop/mobile navigation with active section indication and touch-sized menu controls.
- [ ] Build the hero with the exact `ndess` wordmark, supplied statement, location and availability placeholders, scroll invitation, and a dimensional but restrained signature sculpture.
- [ ] Add pointer-only contextual cursor behavior, preserving native cursors over controls and native touch behavior.
- [ ] Check keyboard navigation and reduced-motion rendering.

### Task 3: Selected work and project details

**Files:**
- Create: `src/data/projects.ts`, `src/components/ProjectList.tsx`, `src/components/ProjectStudy.tsx`, `src/components/ProjectDialog.tsx`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- `Project` data type carries number, name, category, year, description, technologies, state, and visual-study kind.
- `ProjectDialog` accepts a selected `Project` and close callback.

- [ ] Add four typed project entries using only supplied facts; leave missing year/technology configurable rather than inventing values.
- [ ] Compose the editorial work list and four CSS/SVG illustrative interface studies.
- [ ] Add accessible detail dialogs with Escape/close controls and focus handling.
- [ ] Confirm labels identify generated visuals as illustrative interface studies.

### Task 4: About, experiments, contact, and footer

**Files:**
- Create: `src/components/About.tsx`, `src/components/Experiments.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`, `src/data/site-config.ts`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- `site-config.ts` exports typed availability, email, GitHub, Instagram, and optional social URL placeholders.
- `Experiments` exposes a pointer/touch/keyboard responsive type study and interactive color study.

- [ ] Build biography and technical interests with no unverified claims.
- [ ] Implement at least two lightweight interactive experiments, including touch and keyboard controls.
- [ ] Add configurable contact destinations that render as unconfigured until filled; do not create fake links.
- [ ] Add dynamic year and back-to-top interaction.

### Task 5: Spatial polish, responsive visual review, and release checks

**Files:**
- Modify: `src/components/SpatialField.tsx`, all component CSS in `src/app/globals.css`, affected components.

- [ ] Add selected objects with distinct idle movement and pointer attraction/repulsion; link one or two objects' positions to scroll progress for continuity.
- [ ] Pause nonessential animation when the document is hidden; simplify or disable effects on reduced-motion and small/low-power layouts.
- [ ] Run the development server and inspect desktop, tablet, and mobile renderings; refine typography, spacing, object placement, and overflow.
- [ ] Manually verify nav links, active state, mobile menu, each project dialog, both experiments, CTA, back-to-top, pointer cursor behavior, touch behavior, and reduced motion.
- [ ] Run TypeScript/lint and production build; resolve relevant warnings and errors.
