import test from 'node:test';
import assert from 'node:assert/strict';
import { MARGIN, position } from '../src/lib/tech-paths.js';

const kinds = ['horizontal', 'vertical', 'diagonal', 'curve'];
const spec = (kind, dir = 1) => ({ seed: 3, kind, period: 50, phase: 0, dir, spin: 0.1 });
const offscreen = ({ x, y }) => x < -0.05 || x > 1.05 || y < -0.05 || y > 1.05;

test('every pass starts and ends off screen, so new lanes never jump into view', () => {
    for (const kind of kinds) {
        for (const dir of [1, -1]) {
            for (let pass = 0; pass < 40; pass += 1) {
                assert.ok(offscreen(position(spec(kind, dir), pass * 50 + 0.001)), `${kind} start ${pass}`);
                assert.ok(offscreen(position(spec(kind, dir), pass * 50 + 49.999)), `${kind} end ${pass}`);
            }
        }
    }
});

test('motion inside a pass is continuous and slow', () => {
    for (const kind of kinds) {
        let previous = position(spec(kind), 0);
        for (let time = 0.1; time < 50; time += 0.1) {
            const next = position(spec(kind), time);
            assert.ok(Math.hypot(next.x - previous.x, next.y - previous.y) < 0.015, `${kind} at ${time}`);
            previous = next;
        }
    }
});

test('consecutive passes take different routes', () => {
    for (const kind of kinds) {
        const a = position(spec(kind), 25);
        const b = position(spec(kind), 75);
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 0.001, kind);
    }
});

test('the margin keeps logos clear of the edge', () => {
    assert.ok(MARGIN >= 0.15);
});
