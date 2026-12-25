import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const APP = readFileSync(new URL('../web/app.mjs', import.meta.url), 'utf8');

test('range sliders and palette pickers reuse one live() per control, not one per input event', () => {
  assert.doesNotMatch(APP, /(oninput|onchange): e => live\(/);
});

// Pull a top-level declaration out of app.mjs: from its first line up to the next line that is just `}` or `};`.
function source(startLine) {
  const lines = APP.split('\n');
  const i = lines.findIndex(l => l.startsWith(startLine));
  assert.notEqual(i, -1, `app.mjs has no line starting with ${startLine}`);
  const j = lines.findIndex((l, k) => k > i && /^};?$/.test(l));
  return lines.slice(i, j + 1).join('\n');
}

// Run the real live() and range() from app.mjs against a stub DOM and a local undo stack.
function load(initial) {
  const body = `
    let sb = init; const undo = [], redo = [];
    const normalize = x => x, changed = () => {}, draw = () => {}, renderTimeline = () => {};
    const store = { set() {} };
    ${source('function live(')}
    ${source('const range = (')}
    return { undo, redo, live, range, get sb() { return sb; } };`;
  // h() just returns the attributes, so the test can call the oninput/onchange handlers directly.
  return new Function('init', 'h', body)(initial, (tag, attrs) => attrs);
}

test('one slider drag adds exactly one undo entry and one Ctrl+Z restores the start value', () => {
  const app = load({ camera: { amount: 0.5 } });
  const input = app.range(0.5, v => { app.sb.camera.amount = v; }, { min: 0, max: 1, step: 0.05 });
  for (const v of ['0.55', '0.6', '0.65', '0.7', '0.75']) input.oninput({ target: { value: v } });
  input.onchange({ target: { value: '0.75' } });
  assert.equal(app.undo.length, 1);
  assert.equal(app.sb.camera.amount, 0.75);
  // Restore the snapshot the way Ctrl+Z does: the stored JSON holds the value from before the drag.
  assert.equal(JSON.parse(app.undo[0]).camera.amount, 0.5);
});

test('each slider drag after the first adds one more entry, not one per input event', () => {
  const app = load({ dim: 0 });
  const slider = app.range(0, v => { app.sb.dim = v; }, { min: 0, max: 0.9, step: 0.05 });
  for (let n = 1; n <= 3; n++) {
    for (let k = 0; k < 10; k++) slider.oninput({ target: { value: String(k / 10) } });
    slider.onchange({ target: { value: String(n / 10) } });
  }
  assert.equal(app.undo.length, 3);
});

test('live() keeps the undo stack at 80 entries or fewer', () => {
  const app = load({ style: 0 });
  const edit = app.live(v => { app.sb.style = v; });
  for (let n = 0; n < 100; n++) edit(n, true); // each completed edit takes its own snapshot
  assert.equal(app.undo.length, 80);
  assert.equal(JSON.parse(app.undo[0]).style, 19); // snapshots of edits 0-19 were dropped; the oldest kept is before edit 20
});
