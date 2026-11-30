/* eslint-disable @typescript-eslint/no-require-imports -- Runs the real cloud renderer against a fake canvas. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

// Cloud cover in the open sky (above the bottom cloud bank), as a share of
// character cells, sampled every 5 s over 15 minutes.
function coverage(W, H, file = path.join(__dirname, '../app/components/ascii-clouds.tsx')) {
  const source = fs.readFileSync(file, 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 } }).outputText;
  let now = 0, frame = null, drawn = 0;
  const ctx = { setTransform() {}, measureText: () => ({ width: 6.02 }), fillText(ch, x, y) { if (y < H * 0.8) drawn++; }, clearRect() {} };
  const canvas = { clientWidth: W, clientHeight: H, getContext: () => ctx, getBoundingClientRect: () => ({ left: 0, top: 0 }) };
  const globals = {
    window: { matchMedia: () => ({ matches: false }), devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} },
    document: { hidden: false, documentElement: { addEventListener() {} }, addEventListener() {} },
    performance: { now: () => now },
    requestAnimationFrame: (cb) => { frame = cb; return 1; },
    cancelAnimationFrame() {},
    ResizeObserver: class { observe() {} disconnect() {} },
    getComputedStyle: () => ({ fontFamily: 'monospace' }),
  };
  const mod = { exports: {} };
  const react = { useEffect: (effect) => effect(), useRef: () => ({ current: canvas }) };
  new Function('require', 'module', 'exports', ...Object.keys(globals), code)(
    (name) => (name === 'react' ? react : { jsx: () => null }), mod, mod.exports, ...Object.values(globals));
  mod.exports.default({});
  const cells = (Math.ceil(W / 6.62) + 1) * Math.ceil((H * 0.8) / 12);
  const samples = [];
  for (let t = 5; t <= 900; t += 5) { now = t * 1000; drawn = 0; frame(now); samples.push(drawn / cells); }
  return { min: Math.min(...samples), max: Math.max(...samples) };
}

module.exports = { coverage };

for (const [W, H] of [[1280, 800], [1920, 1080], [390, 844]]) {
  test(`${W}x${H}: the open sky never empties and cloud cover stays steady`, () => {
    const { min, max } = coverage(W, H);
    assert.ok(min > 0.09, `cloud cover dropped to ${(min * 100).toFixed(1)}%`);
    assert.ok(max - min < 0.09, `cloud cover swung ${((max - min) * 100).toFixed(1)} points`);
  });
}
