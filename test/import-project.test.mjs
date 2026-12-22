import { test } from 'node:test';
import assert from 'node:assert/strict';

// Runs the real studio module against a minimal DOM stub, so the import handler, autosave and
// undo keys are exercised rather than matched as text.
const OLD_ID = 'projaaaa';
const elements = new Map();
const puts = [];
const listeners = {};
const storage = new Map();

function fakeCtx() {
  const p = new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => p), set: (t, k, v) => { t[k] = v; return true; } });
  return p;
}
function fakeEl(id = '') {
  const base = { id, style: {}, dataset: {}, value: '', files: [], open: false, width: 0, height: 0, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } };
  const el = new Proxy(base, {
    get: (t, k) => {
      if (k in t) return t[k];
      if (typeof k === 'symbol' || k === 'then') return undefined;
      if (k === 'getContext') return () => fakeCtx();
      if (k === 'getBoundingClientRect') return () => ({ left: 0, top: 0, width: 0, height: 0 });
      return () => el;
    },
    set: (t, k, v) => { t[k] = v; return true; },
  });
  return el;
}

globalThis.window = globalThis;
globalThis.addEventListener = () => {};
globalThis.requestAnimationFrame = () => 0;
globalThis.ResizeObserver = class { observe() {} };
globalThis.Image = class { set src(v) {} get src() { return ''; } addEventListener() {} };
globalThis.devicePixelRatio = 1;
globalThis.localStorage = {
  getItem: k => (storage.has(k) ? storage.get(k) : null),
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: k => storage.delete(k),
};
globalThis.document = {
  getElementById: id => { if (!elements.has(id)) elements.set(id, fakeEl(id)); return elements.get(id); },
  createElement: tag => fakeEl(tag),
  querySelectorAll: () => [],
  querySelector: () => null, // no open <dialog>, so Ctrl+Z is not swallowed as typing
  addEventListener: (type, fn) => { listeners[type] = fn; },
  removeEventListener() {},
  activeElement: null,
  body: fakeEl('body'),
  fonts: { ready: Promise.resolve() },
};
globalThis.fetch = async (path, opts = {}) => {
  if (opts.method === 'PUT') puts.push(path);
  const json = {};
  return { ok: true, status: 200, json: async () => json };
};

storage.set('genmotion:projectId', JSON.stringify(OLD_ID));
await import('../web/app.mjs');

const fileInput = document.getElementById('file-json');
const imported = JSON.stringify({ title: 'Imported', scenes: [{ name: 'Imported scene', background: 'gradient', layers: [] }] });

test('importing a json file opens it under a new project id', async () => {
  assert.equal(typeof fileInput.onchange, 'function', 'import handler not registered');
  puts.length = 0;
  await fileInput.onchange({ target: { files: [{ text: async () => imported }], value: 'x' } });
  await new Promise(r => setTimeout(r, 900)); // past the 800 ms autosave

  const newId = JSON.parse(storage.get('genmotion:projectId'));
  assert.notEqual(newId, OLD_ID, 'import must assign a new project id');
  assert.match(newId, /^p[a-z0-9]+$/, 'import must store the new project id');
  assert.ok(!puts.some(p => p.includes(`/api/projects/${OLD_ID}`)), 'import must not PUT over the open project');
  assert.ok(puts.some(p => p === `/api/projects/${newId}`), 'autosave must target the new project id');
});

test('ctrl+z right after an import does nothing', async () => {
  const before = storage.get('genmotion:project');
  puts.length = 0;
  listeners.keydown({ key: 'z', ctrlKey: true, metaKey: false, shiftKey: false, target: fakeEl('body'), preventDefault() {} });
  await new Promise(r => setTimeout(r, 900));
  assert.equal(storage.get('genmotion:project'), before, 'undo must not restore the pre-import storyboard');
  assert.equal(puts.length, 0, 'undo must not autosave');
});
