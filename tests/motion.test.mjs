import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const hook = () => read('src/lib/useSpatialMotion.ts');
const css = () => read('src/app/globals.css');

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
    // Progress is published before that return, so the scroll readout still works.
    assert.ok(paint.indexOf('--scroll-progress') < paint.indexOf('if (reduce.matches) return;'));
});

const list = () => read('src/components/ProjectList.tsx');



test('mobile and reduced motion unstick the preview', () => {
    const styles = css();
    const mobile = styles.slice(styles.indexOf('@media (max-width: 900px)'));
    assert.match(mobile, /\.project-preview\s*\{[^}]*position:\s*static/);
    const reduced = styles.slice(styles.indexOf('@media (prefers-reduced-motion: reduce)'));
    assert.match(reduced, /\.project-preview\s*\{[^}]*position:\s*static\s*!important/);
});


const portfolio = () => read('src/components/Portfolio.tsx');
const about = () => read('src/components/About.tsx');
const experiments = () => read('src/components/Experiments.tsx');
const contact = () => read('src/components/Contact.tsx');


test('every content section carries an opposing layer', () => {
    for (const source of [about(), experiments(), contact()]) {
        assert.match(source, /data-parallax-x="-\d+"/);
    }
});

test('the fixed atmosphere responds more deeply', () => {
    const styles = css();
    assert.match(styles, /\.glyph-ring[^}]*var\(--smooth-x\) \* 13px/);
    assert.match(styles, /\.orbital-system[^}]*var\(--smooth-x\) \* -11px/);
});

test('the body is not a scroll container, so sticky can work', () => {
    const styles = css();
    const body = (styles.match(/\nbody \{[^}]*\}/) || [''])[0];
    assert.ok(!/overflow-x:\s*hidden/.test(body), 'overflow-x:hidden on body turns it into a scroll container and breaks position:sticky');
    const html = (styles.match(/\nhtml \{[^}]*\}/) || [''])[0];
    assert.match(html, /overflow-x:\s*hidden/, 'the horizontal clip belongs on html so it propagates to the viewport');
});

// ---------------------------------------------------------------------------
// The loop's change gate. A regression here silently stops all motion.
// ---------------------------------------------------------------------------

const math = () => import('../src/lib/motion-math.js');

test('a NaN sentinel always counts as changed, so the first value is written', async () => {
    const { hasChanged } = await math();
    assert.equal(hasChanged(Number.NaN, 0, 0.0004), true);
    assert.equal(hasChanged(Number.NaN, 1, 0.0004), true);
});

test('an unchanged value is not rewritten', async () => {
    const { hasChanged } = await math();
    assert.equal(hasChanged(0, 0, 0.0004), false);
    assert.equal(hasChanged(0.5, 0.50001, 0.0004), false);
});

test('a value past the epsilon is rewritten', async () => {
    const { hasChanged } = await math();
    assert.equal(hasChanged(0, 0.01, 0.0004), true);
    assert.equal(hasChanged(0.5, 0.1, 0.0004), true);
});

test('the hook gates every write through the helper, never with a bare NaN compare', () => {
    const source = hook();
    assert.match(source, /hasChanged/);
    assert.ok(!/Math\.abs\([^)]*-\s*(wrote|layer\.)/.test(source), 'write gates must use hasChanged, not Math.abs against a NaN sentinel');
});




test('every data-parallax-x attribute has a CSS consumer', () => {
    const styles = css();
    assert.match(styles, /\.clip-a \{[^}]*var\(--parallax-x/);
    assert.match(styles, /\.section-title-line p\[data-parallax-x\][^{]*\{[^}]*var\(--parallax-x/);
});

test('the mobile block is bounded and does not rely on the reduced-motion rule', () => {
    const styles = css();
    const start = styles.indexOf('@media (max-width: 900px)');
    const next = styles.indexOf('@media', start + 10);
    const block = styles.slice(start, next === -1 ? undefined : next);
    assert.match(block, /\.project-preview\s*\{[^}]*position:\s*static;/);
    assert.ok(!/position:\s*static\s*!important/.test(block), 'the mobile rule must stand on its own');
});

test('turning reduced motion on resets the horizontal layer too', () => {
    const source = hook();
    const pref = source.slice(source.indexOf('const onPreference'));
    assert.match(pref, /--parallax-x/);
    assert.match(pref, /--layer-progress/);
});

test('no ancestor of the pinned preview clips, or sticky silently stops', () => {
    const styles = css();
    const work = (styles.match(/\n\.work \{[^}]*\}/) || [''])[0];
    assert.ok(work.length > 0, '.work rule missing');
    assert.ok(!/overflow/.test(work), 'overflow on .work makes it the sticky container and disables the pin');
    const main = (styles.match(/\nmain \{[^}]*\}/) || [''])[0];
    assert.ok(!/overflow/.test(main), 'overflow on main would break every sticky scene');
});

test('the sections that hold bleeding decor clip themselves', () => {
    const styles = css();
    const blocks = [...styles.matchAll(/\n\.about,\n\.experiments,\n\.contact \{[^}]*\}/g)].map((m) => m[0]);
    assert.ok(blocks.length > 0, 'the shared section rule is missing');
    assert.ok(blocks.some((b) => /overflow:\s*clip/.test(b)), '.about/.experiments/.contact must clip their decorative bleed');
});

test('the project rail is sticky only with JS, motion allowed and a large screen', () => {
    assert.match(list(), /data-rail/);
    assert.match(hook(), /data-rail/);
    const styles = css();
    assert.match(styles, /@media \(min-width: 901px\) and \(min-height: 640px\) and \(prefers-reduced-motion: no-preference\)/);
    assert.match(styles, /\.reveal-enabled \.rail-view \{[^}]*position: sticky;[^}]*overflow: clip/);
    assert.match(styles, /\.reveal-enabled \.rail-track \{[^}]*var\(--layer-progress/);
});

test('every technology on the logo layer has a logo', () => {
    const logos = read('src/data/tech-logos.ts');
    const flights = [...read('src/components/TechLayer.tsx').matchAll(/\['([a-z0-9]+)', '(?:horizontal|vertical|diagonal|curve)'/g)];
    assert.ok(flights.length >= 10);
    for (const [, id] of flights) assert.ok(logos.includes(`id: '${id}'`), id);
});
