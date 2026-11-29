# ndess Portfolio Design

## Purpose
Build a complete, responsive portfolio for ndess that presents the supplied projects, communicates creative technical curiosity, and offers meaningful ways to explore work and experiments. It should feel like an independent digital studio publication, with strong editorial hierarchy and deliberate interaction.

## Direction
Use the exact lowercase spelling `ndess` everywhere as the sole wordmark: minimalist, typographic, and without special characters or alternate spellings. Use a deep charcoal canvas, warm off-white text, restrained gray metadata, thin low-contrast rules, and a single acid-lime accent. Give display text a modern grotesk voice, supporting copy a clean sans, and labels a mono face. Use generous whitespace, asymmetry, oversized type, and narrow technical annotations. Follow the reference's long-form storytelling rhythm, horizontal typographic moments, and product-preview storytelling, but not its visual identity, artwork, or service-page structure.

## Page structure
1. **Lightweight fixed navigation**: ndess mark, INDEX / WORK / ABOUT / EXPERIMENTS / CONTACT links, current-section marker, and a touch-friendly mobile menu.
2. **Hero**: DIGITAL CREATOR / DEVELOPER label; oversized ndess wordmark; the supplied “BUILDING DIGITAL EXPERIENCES. EXPLORING WHAT'S NEXT.” headline; short supporting statement; configurable availability state; Indonesia; scroll prompt; a restrained pointer-reactive typographic/diagram element.
3. **Selected work**: editorial numbered project sequence for SONORA, NOTCHLY, SELYUXSMP, and LYRICFLOW with category, year, concise user-provided descriptions, technology metadata where supplied/configured, and distinct CSS-built illustrative compositions. Label visual compositions as interface studies so they cannot be mistaken for product screenshots. Each row opens an accessible project detail dialog with the same project facts and a larger illustrative view.
4. **About**: supplied biography and philosophy, short developer profile, creative interests, and clearly unverified technologies presented as interests rather than credentials.
5. **Experiments**: a pointer-reactive type study and a small interactive color study, designed to work by touch and keyboard too. Keep any motion cosmetic and lightweight.
6. **Contact and footer**: supplied closing headline, configurable email/social destinations with no invented real contact details, dynamic copyright year, and back-to-top link.

## Living objects and spatial motion
Treat the page as a connected digital exhibition. Build a restrained set of visual objects with distinct motion: distant particles, a slow-turning geometric sculpture in the hero, and a few foreground objects that respond to pointer proximity, hover, click, or scroll. The objects must support the `ndess` wordmark and never obscure text, navigation, selection, or controls. Use multiple visual depth layers and subtle parallax, with one or two signature objects traveling between sections to create continuity. Keep the title readable and dominant. Favor CSS, SVG, or a small canvas for simple forms; add Three.js or React Three Fiber only if a genuinely dimensional sculpture materially improves the result. Keep motion calm, independent, and spring-like rather than uniformly looping. Pause nonessential animation while the page is hidden and simplify effects on small or low-powered devices.

## Interaction and accessibility
Art-direct each section as its own composition within one cohesive visual rhythm. Use semantic sections and anchors, smooth anchor scrolling with reduced-motion fallback, active-section tracking, restrained reveal-on-scroll, and a contextual custom cursor only on pointer devices; preserve native cursors for touch and interactive controls. Add a small magnetic response on the primary contact CTA, pointer attraction/repulsion and hover rotation for selected objects, scroll-controlled object travel, and keyboard-operable project dialogs and experiment controls. Include an initial loading moment only if it improves the experience without delaying access. Optional sound must be muted by default and fully controllable. Honor `prefers-reduced-motion`, maintain visible focus, keep touch targets comfortable, and avoid hover as the only way to discover content. Keep the page usable when JavaScript motion enhancements are unavailable.

## Technical approach
Create a fresh Next.js App Router + React + TypeScript project in the currently empty workspace. Use focused components and data-driven project records. Use authored CSS and lightweight browser primitives for motion; avoid adding an animation dependency unless implementation requires it. Do not add remote images or fabricate project screenshots. Add page metadata, responsive styling, and a short configuration point for availability and contact/social URLs.

## Content and factual boundaries
Use only project names, descriptions, years, technologies, and personal claims supplied by the user or left as configurable fields. Do not invent metrics, client names, awards, employment, or contact URLs. Mark LYRICFLOW as an archived concept/experiment. Mark generated previews as illustrative interface studies, not captured applications. Keep all project years and tech values configurable when the brief does not provide them.

## Visual review
Inspect the rendered experience at desktop, tablet, and mobile sizes. Refine composition, typography, spacing, responsive transitions, and motion based on the actual rendered pages; a successful build alone is not sufficient. Keep mobile layouts intentionally composed, not scaled desktop layouts.

## Success criteria
- A polished, working single-page portfolio with all requested sections, four project detail interactions, and a coherent spatial motion system.
- At least two experiments respond to input on desktop and mobile.
- Navigation, dialogs, and controls work with keyboard and touch.
- Layout adapts intentionally to phone, tablet, and desktop without horizontal overflow, and has been visually reviewed at all three sizes.
- Reduced-motion preferences are respected and project-specific facts remain accurate.
