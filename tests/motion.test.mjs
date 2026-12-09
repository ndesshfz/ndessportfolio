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

test('the work preview is sticky with room to travel', () => {
    const styles = css();
    assert.match(styles, /\.project-preview\s*\{[^}]*position:\s*sticky/);
    assert.match(styles, /\.project-preview\s*\{[^}]*height:\s*clamp/);
    assert.match(styles, /\.project-row\s*\{[^}]*align-items:\s*start/);
});

test('the preview scrub owns transform only', () => {
    const styles = css();
    // The standalone rule, not `.project-row:nth-child(even) .project-preview`.
    const block = (styles.match(/\n\.project-preview \{[^}]*\}/) || [''])[0];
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
    const source = list();
    assert.match(source, /data-parallax="26"/);
    assert.match(source, /data-parallax-scale="0\.045"/);
    assert.match(source, /data-parallax-rot="1\.4"/);
});

const portfolio = () => read('src/components/Portfolio.tsx');
const about = () => read('src/components/About.tsx');
const experiments = () => read('src/components/Experiments.tsx');
const contact = () => read('src/components/Contact.tsx');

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
