import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const names = ['Sonora', 'Notchly', 'LyricFlow'];
const preview = (name) => read(`src/components/previews/${name}Preview.tsx`);

test('each project has its own preview, wired into the study', () => {
    const study = read('src/components/ProjectStudy.tsx');
    for (const name of names) assert.match(study, new RegExp(`<${name}Preview />`));
    assert.match(study, /INTERFACE STUDY \/ NOT A SCREENSHOT/);
});

test('preview controls are decorative', () => {
    for (const name of names) {
        assert.match(preview(name), /aria-hidden="true"/);
        assert.ok(!/<(button|a|input)\b|onClick/.test(preview(name)), name);
    }
});

test('the LyricFlow preview carries its archived status', () => {
    assert.match(preview('LyricFlow'), /Archived/);
    assert.match(read('src/data/projects.ts'), /name: 'LyricFlow'[^\n]*status: 'ARCHIVED'/);
});

test('preview styles never target SelyuxSMP and respect reduced motion', () => {
    const styles = read('src/components/previews/previews.css');
    assert.ok(!/selyux|server-|pixel-mark/i.test(styles));
    assert.match(styles, /prefers-reduced-motion: reduce/);
});
