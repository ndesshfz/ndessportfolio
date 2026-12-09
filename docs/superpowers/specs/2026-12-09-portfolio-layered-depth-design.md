# Portfolio layered depth + pinned Work scene

Status: proposed (awaiting approval)
Scope: presentation/motion only. No content, copy, layout system, data or
interaction semantics change.

## Intent

Make the portfolio feel like the Selyux store's depth language: several planes
moving at different speeds, one section that pins briefly while its content
scrubs, and foreground elements that respond to the pointer. The reference is
the *feel* (layered parallax, sticky scrub), not Selyux's layout or branding.

Why now: the current spatial pass is technically present but too quiet
(hero sculpture travels ~22 px, ambient layers are fixed, Work rows are static
once revealed), so the page reads as unchanged.

## What exists today

- `useSpatialMotion` publishes `--scroll-progress`, `--hero-exit`,
  `--pointer-x/y`, `--smooth-x/y`, and per-layer `--parallax-y`,
  `--parallax-rot`, `--parallax-scale` from `[data-parallax]`.
- Hero has a shader field, a sculpture layer and `--hero-exit` transforms.
- `FloatingText` ghost words already drift and answer the pointer.
- `SpatialField` is a fixed atmosphere: glow, grid, dust, glyphs, orbits.
- Reveals, project-row magnet, and Contact CTA tilt already work.

## Approaches considered

- **A — depth pass only.** Stronger multi-layer parallax in every section, no
  pinning. Lowest risk, but no signature moment.
- **B — depth pass + pinned Work scene (chosen).** Same layout, but each Work
  row gets a sticky preview that scales/rotates while the info panel travels at
  a different speed. Adds one unmistakable "Selyux" moment without rebuilding
  the page.
- **C — full pinned scenes for hero, work and about.** Most dramatic, but
  changes the reading rhythm, is fragile on mobile, and turns the portfolio
  into a Selyux clone. Rejected.

## The build

### 1. Extend the existing motion hook

Keep one rAF loop in `useSpatialMotion`; no new dependency or listener.

- Publish `--layer-progress` (0 → 1 travel) on every `[data-parallax]` node,
  alongside the existing offsets. CSS uses it for scrub effects.
- Support `data-parallax-x` (px) in addition to `data-parallax` (y).
- Keep cached measurements; add re-measure on `load` and `resize` only. No
  layout reads inside the frame loop.
- Threshold writes so an idle page does no style work.
- Under `prefers-reduced-motion`, write only `--scroll-progress` and leave
  every layer at rest.

### 2. Work: sticky preview + scroll scrub (desktop only)

- `.project-row` becomes `min-height: clamp(520px, 74svh, 760px)` and centres
  its content.
- `.project-preview` gets `position: sticky; top: 14svh` inside its row, so it
  holds for roughly one screen-third while `.project-info` keeps scrolling.
- The preview wrapper (not `.project-study`, which owns the click-active
  transform) receives:
  `data-parallax="26" data-parallax-scale="0.045" data-parallax-rot="1.4"`.
  CSS maps `--layer-progress` to a 0.96 → 1.02 scale and ±1.4° rotation, on top
  of the existing pointer magnet.
- Info blocks get a small opposing offset (`data-parallax="-14"`).
- A second ghost word (`WORK`) sits behind the list and drifts slower than the
  existing `DEVELOP`.
- Below 900 px: preview returns to `position: static`, row height auto, scrub
  values clamp to no rotation and ≤1.01 scale, so mobile scroll stays native.

### 3. Layer depth across the page

Amplitudes are deliberately larger than today but still readable:

| Section | Background | Midground | Foreground |
| --- | --- | --- | --- |
| Hero | shader field (existing slow drift) | sculpture: 44 px, 7° | grid/index: 18/26 px opposing |
| Work | ghost `DEVELOP`/`WORK` | preview scrub (above) | info panels: 14 px opposing |
| About | ghost `DESIGN` | `.about-orbit` 26 px | heading/copy exit 10 px |
| Experiments | ghost `EXPERIMENT` | panels 16/22 px (alternating) | control captions 8 px |
| Contact | ghost `CREATE` | contact object 18 px | CTA keeps its tilt, +8 px drift |

- Hero sculpture travel goes from 22 px to ~44 px, rotation 4° → 7°.
- Pointer depth stays damped and only on `(pointer: fine)`.
- No element moves more than ~60 px against the page; no filter/blur animation.
- All offsets are transforms; no layout properties animate.

### 4. Layered atmosphere

Bump the fixed field's response modestly: atmosphere and grid keep their
scroll drift, glyphs and orbits gain a slightly deeper pointer factor, and dust
keeps its own loop. Keep the layer behind content (`pointer-events: none`).

## Builder-check resolutions

Settled while writing the plan, so the builder does not have to guess:

- **Sticky needs room to travel.** `.project-row` is a grid and defaults to
  `align-items: stretch`, which would stretch the preview to the full row
  height and leave zero sticky travel. Fix: `align-items: start` on the row,
  and an explicit `height: clamp(220px, 28vw, 380px)` on `.project-preview`
  (same as `.project-study`). `top: 14svh`.
- **Reveal and parallax do not collide.** Reveal animates the `scale` and
  `translate` properties, not `transform`, so the scrub can own `transform` on
  the same `.project-preview` node. No extra wrapper element is needed, and the
  pointer magnet on the row is unaffected.
- **Reduced motion means no sticky.** `position: static` under
  `prefers-reduced-motion: reduce`, not just neutralised transforms: the point
  is a plain document, not a page that holds while scrolling.
- **`--layer-progress` is defined as the existing travel value**: `0` when the
  element enters from below, `1` when it leaves above, computed from the cached
  `top` and `span` already in `useSpatialMotion`. No new measurement model.
- **`data-parallax-x` publishes `--parallax-x`** and composes with the existing
  `--parallax-y`; a node may set both.
- **Breakpoint is `max-width: 900px`** for the static preview and clamped scrub.

## Constraints

- Next.js + React + existing CSS variables only; no new packages, fonts or
  images.
- No scroll hijacking; native scroll, anchors and the project dialog unchanged.
- Transform/opacity only; sticky positioning where specified.
- `prefers-reduced-motion`: no parallax, no scrub, no pointer depth; content
  visible immediately, sticky elements stay in normal flow.
- Touch: pointer effects off; Work preview is static on narrow screens.
- No horizontal overflow at 390/768/1440.
- Keep every project row a real button that still opens the dialog.

## Acceptance

1. Scrolling the hero shows at least three planes at visibly different speeds.
2. In Work (desktop), each preview holds briefly while its info passes, with a
   gentle scale/rotation scrub; the row remains clickable.
3. About, Experiments and Contact each show foreground and background layers
   moving apart.
4. `npm run lint` and `npm run build` pass.
5. No console errors, no layout shift, no horizontal scrollbar at 1440/390.
6. OS Reduce Motion on: page is static and fully readable; no sticky jank.

## Out of scope

- Copy, project data, section order, navigation, dialog behaviour.
- Horizontal rail / scroll-jacking like the Selyux rank strip.
- A full redesign of Work or the hero.
