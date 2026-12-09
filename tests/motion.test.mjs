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
