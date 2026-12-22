import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const APP = readFileSync(new URL('../web/app.mjs', import.meta.url), 'utf8');

test('layer rows toggle through a real button with aria-expanded, not a clickable header', () => {
  assert.doesNotMatch(APP, /h\('header', \{ onclick/);
  assert.match(APP, /class: 'row-toggle', 'aria-expanded': String\(open\)/);
});

test('each palette preset has a distinct accessible label', () => {
  assert.match(APP, /'aria-label': `Palette \$\{i \+ 1\}: background \$\{p\.bg\}, accent \$\{p\.accent\}`/);
});
