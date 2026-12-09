# Portfolio Layered Depth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the ndess portfolio the Selyux store's layered depth — several planes moving at different speeds, one pinned Work scene that scrubs while its info passes — without changing layout structure, copy or interaction semantics.

**Architecture:** Extend the existing single rAF loop in `src/lib/useSpatialMotion.ts` to publish two more per-node custom properties (`--layer-progress`, `--parallax-x`). All visual work stays in `src/app/globals.css` as `transform`/`scale`/`translate` driven by those variables. Work gets one sticky preview per row, enabled only above 900 px and disabled entirely under reduced motion.

**Tech Stack:** Next.js 16 (App Router), React 19, plain CSS custom properties, Node's built-in test runner for static invariant tests, `tsc --noEmit` and `next build` for real verification.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-layered-depth-design.md`

## Global Constraints

- No new dependencies, fonts, images or network calls.
- No edits to copy, project data, section order, navigation, dialog behaviour, or the `projects` array.
- Only `transform`, `scale`, `translate`, `rotate`, `opacity` animate. No animated width/height/top/left/filter/box-shadow.
- Exactly one rAF loop. No new `scroll` listener, no `setInterval`, no scroll hijacking.
- Pointer effects only when `(pointer: fine)`; all motion off under `prefers-reduced-motion: reduce`.
- Sticky preview only above 900 px; `position: static` below 900 px and under reduced motion.
- Every `.project-row` stays a real `<button>` that opens the dialog.
- No horizontal overflow at 390, 768 and 1440 px.

## Review Focus

- **Reduced motion must remove the sticky**, not just its transform. A page that still pins while scrolling is the failure mode that matters most.
- **Sticky needs travel room.** With grid `align-items: stretch` the preview fills the row and cannot move. `align-items: start` plus an explicit preview height is required, and the plan's test asserts both.
- **Mobile must stay native.** Below 900 px the preview must be `static` and the scrub transform must not apply, or a phone gets a janky pinned card.
- **The reveal system and the scrub share a node.** Reveal animates `scale`/`translate`; the scrub must own `transform` only, so they compose instead of overwriting each other.
- **The row must remain clickable** while the preview is pinned and transformed.

---

### Task 1: Extend the motion hook

**Files:**
- Create: `tests/motion.test.mjs`
- Modify: `package.json` (add `"test": "node --test tests/"`)
- Modify: `src/lib/useSpatialMotion.ts`

**Interfaces:**
- Consumes: existing `Layer` records and the `travel` value already computed in `paint()`.
- Produces, written on every `[data-parallax]` node:
  - `--parallax-y` — px, already exists
  - `--parallax-x` — px, new, from `data-parallax-x`
  - `--parallax-rot` — deg, already exists
  - `--parallax-scale` — unitless, already exists
  - `--layer-progress` — unitless `0..1`, new, the same `travel` value

- [ ] **Step 1: Write the failing invariant test**

Create `tests/motion.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const hook = () => read('src/lib/useSpatialMotion.ts');
const css = () => read('src/app/globals.css');
const html = () => read('src/components/ProjectList.tsx');

test('the hook publishes a layer progress value', () => {
    assert.match(hook(), /--layer-progress/);
});

test('the hook supports horizontal parallax', () => {
    assert.match(hook(), /data-parallax-x/);
    assert.match(hook(), /--parallax-x/);
});

test('reduced motion skips parallax writes', () => {
    const source = hook();
    const paint = source.slice(source.indexOf('const paint ='), source.indexOf('const glide ='));
    assert.match(paint, /if \(reduce\.matches\) return;/);
    // Progress is published before that return, so the readout still works.
    assert.ok(paint.indexOf('--scroll-progress') < paint.indexOf('if (reduce.matches) return;'));
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `node --test tests/motion.test.mjs`
Expected: FAIL — `--layer-progress` and `data-parallax-x` are not in the hook yet.

- [ ] **Step 3: Add the two new properties to `useSpatialMotion.ts`**

In the `Layer` type, add `speedX: number`. In `measure()`, extend the mapping with `speedX: Number(node.dataset.parallaxX) || 0`. In `paint()`, inside the per-layer block, after `--parallax-y` is set, also write:

- `--layer-progress` = `travel.toFixed(4)`
- `--parallax-x` = `(t * layer.speedX).toFixed(2) + 'px'` when `speedX` is non-zero

Gate both writes with the same sub-pixel/epsilon threshold the existing writes use, so an idle page still does no style work.

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/motion.test.mjs`
Expected: PASS, 3 tests.

- [ ] **Step 5: Typecheck and commit**

Run: `npm run lint`
Expected: no errors.

```bash
git add tests/motion.test.mjs package.json src/lib/useSpatialMotion.ts
git commit -m "feat: publish layer progress and horizontal parallax"
```

---

### Task 2: Pinned Work preview

**Files:**
- Modify: `src/components/ProjectList.tsx` (preview node attributes)
- Modify: `src/app/globals.css` (Work block near `.project-row`, plus the 900 px and reduced-motion blocks)
- Modify: `tests/motion.test.mjs`

**Interfaces:**
- Consumes: `--layer-progress`, `--parallax-y`, `--parallax-rot` from Task 1.
- Produces: `.project-preview` is the sticky, scrubbed node; `.project-study` keeps its hover transform untouched.

- [ ] **Step 1: Add the failing assertions**

Append to `tests/motion.test.mjs`:

```js
test('the work preview is sticky with room to travel', () => {
    const styles = css();
    assert.match(styles, /\.project-preview\s*\{[^}]*position:\s*sticky/);
    assert.match(styles, /\.project-preview\s*\{[^}]*height:\s*clamp/);
    assert.match(styles, /\.project-row\s*\{[^}]*align-items:\s*start/);
});

test('the preview scrub owns transform only', () => {
    const styles = css();
    const block = styles.slice(styles.indexOf('.project-preview {'), styles.indexOf('.project-info {'));
    assert.match(block, /var\(--layer-progress/);
    assert.ok(!/filter:|box-shadow:/.test(block), 'scrub must not animate paint properties');
    // Reveal animates scale/translate, so the scrub must not also use them.
    assert.ok(!/^\s*(scale|translate):/m.test(block), 'scrub must not set scale/translate');
});

test('mobile and reduced motion unstick the preview', () => {
    const styles = css();
    const mobile = styles.slice(styles.indexOf('@media (max-width: 900px)'));
    assert.match(mobile, /\.project-preview\s*\{[^}]*position:\s*static/);
    const reduced = styles.slice(styles.indexOf('@media (prefers-reduced-motion: reduce)'));
    assert.match(reduced, /\.project-preview\s*\{[^}]*position:\s*static\s*!important/);
});

test('the preview declares its parallax inputs', () => {
    const source = html();
    assert.match(source, /data-parallax="26"/);
    assert.match(source, /data-parallax-scale="0\.045"/);
    assert.match(source, /data-parallax-rot="1\.4"/);
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `node --test tests/motion.test.mjs`
Expected: FAIL on all four new tests.

- [ ] **Step 3: Add the attributes in `ProjectList.tsx`**

On the `div.project-preview` (which already carries `data-reveal="scale"`), add `data-parallax="26" data-parallax-scale="0.045" data-parallax-rot="1.4"`. Leave `.project-study` and the button's magnet handlers untouched.

- [ ] **Step 4: Write the CSS**

In the `.project-row` rule add `align-items: start;` and `min-height: clamp(520px, 74svh, 760px);`.

Extend `.project-preview` with `position: sticky; top: 14svh; height: clamp(220px, 28vw, 380px); will-change: transform;` and a `transform` of:

```
translate3d(0, calc(var(--parallax-y, 0px) + (var(--layer-progress, 0.5) - 0.5) * -18px), 0)
rotate(calc((var(--layer-progress, 0.5) - 0.5) * 2.8deg))
scale(calc(0.96 + var(--layer-progress, 0.5) * 0.06))
```

In the existing `@media (max-width: 900px)` block add `.project-preview { position: static; height: auto; transform: none; }` and `.project-row { min-height: 0; }`.

In the `@media (prefers-reduced-motion: reduce)` block add `.project-preview { position: static !important; transform: none !important; }` and `.project-row { min-height: 0 !important; }`.

- [ ] **Step 5: Run the tests and the build**

Run: `node --test tests/motion.test.mjs`
Expected: PASS, 7 tests.

Run: `npm run lint && npm run build`
Expected: both succeed.

- [ ] **Step 6: Commit**

```bash
git add src/components/ProjectList.tsx src/app/globals.css tests/motion.test.mjs
git commit -m "feat: pin and scrub the work preview"
```

---

### Task 3: Depth across the page

**Files:**
- Modify: `src/components/Portfolio.tsx` (hero sculpture, extra ghost word)
- Modify: `src/components/About.tsx`, `src/components/Experiments.tsx`, `src/components/Contact.tsx` (data attributes only)
- Modify: `src/app/globals.css`
- Modify: `tests/motion.test.mjs`

**Interfaces:**
- Consumes: `--parallax-y`, `--parallax-x`, `--parallax-rot` from Task 1.
- Produces: no new JS API; only markup attributes and CSS rules.

- [ ] **Step 1: Add the failing assertions**

```js
test('the hero sculpture travels further than the old 22px', () => {
    assert.match(portfolio(), /data-parallax="44"/);
    assert.match(portfolio(), /data-parallax-rot="7"/);
});

test('every content section carries an opposing layer', () => {
    for (const source of [about(), experiments(), contact()]) {
        assert.match(source, /data-parallax-x="-\d+"/);
    }
});

test('the fixed atmosphere responds more deeply', () => {
    const styles = css();
    assert.match(styles, /\.glyph[^}]*var\(--smooth-x/);
    assert.match(styles, /\.orbital-system[^}]*var\(--smooth-x/);
});
```

Add the four readers (`portfolio`, `about`, `experiments`, `contact`) next to the existing ones,
reading `src/components/Portfolio.tsx`, `About.tsx`, `Experiments.tsx` and `Contact.tsx`.

- [ ] **Step 2: Run and confirm failure**

Run: `node --test tests/motion.test.mjs`
Expected: FAIL on the three new tests.

- [ ] **Step 3: Update markup**

- `Portfolio.tsx`: hero sculpture becomes `data-parallax="44" data-parallax-rot="7"`; add a second `FloatingText text="WORK"` with `depth={6}` and `duration={31}` just before `<ProjectList />`.
- `About.tsx`: `.about-orbit` gets `data-parallax="26"`; the lead paragraph gets `data-parallax-x="-10"`.
- `Experiments.tsx`: first panel `data-parallax="18"`, second panel `data-parallax="24"`, and the section title gets `data-parallax-x="-12"`.
- `Contact.tsx`: the contact object keeps `data-parallax="18"` and gains `data-parallax-x="-10"`.

Then, in `globals.css`, deepen the fixed atmosphere: `.glyph` and
`.orbital-system` get a slightly larger `--smooth-x`/`--smooth-y` factor
(roughly 1.4× their current values), and `.atmosphere` keeps its existing
scroll drift. Nothing new is animated; these are the same variables at a
larger amplitude.

- [ ] **Step 4: Wire the CSS**

Add `--parallax-x` into the existing transforms where those nodes already read `--parallax-y` (`.hero-sculpture`, `.contact-object`, `.float-text`), and add small rules for `.about-orbit` and the experiment panels using `transform: translate3d(0, var(--parallax-y, 0px), 0)`. Keep each travel under 60 px and never animate `filter` or `box-shadow`.

`.about-orbit` already carries `transform: rotate(-25deg)`; fold that rotation into the new transform rather than dropping it, or the orbit marker loses its tilt.

- [ ] **Step 5: Run tests, lint and build**

Run: `node --test tests/motion.test.mjs && npm run lint && npm run build`
Expected: PASS, 10 tests; no type errors; successful build.

- [ ] **Step 6: Commit**

```bash
git add src/components src/app/globals.css tests/motion.test.mjs
git commit -m "feat: deepen layered parallax across sections"
```

---

### Task 4: Runtime verification

**Files:**
- Modify only if a defect is found.

- [ ] **Step 1: Serve the production build**

Run: `npm run build && npm start` (note the port), then fetch `/` and confirm HTTP 200 and that the rendered HTML contains the hero, work rows and contact section.

- [ ] **Step 2: Static assertions on the served page**

Confirm `/` contains exactly one `data-hero`, four `.project-row` buttons, and that the Work preview markup carries the three parallax attributes.

- [ ] **Step 3: Browser checklist (1440 and 390 px)**

- Three hero planes visibly move at different speeds while scrolling.
- Work previews hold while their info passes, with a gentle scale/rotation, and a row still opens the dialog on click.
- About, Experiments and Contact show foreground/background separation.
- No horizontal scrollbar, no console errors, no layout shift on load.
- With OS Reduce Motion on: no sticky, no parallax, everything readable.
- At 390 px: previews are static, scrolling is native and smooth.

- [ ] **Step 4: Diff hygiene**

Run: `git diff --check` and `git status --short`.

- [ ] **Step 5: Commit any fixes**

Only if files changed, with a message describing the defect fixed.
