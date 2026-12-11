// 0.16.3: a top toaster keeps clear of the page head, and wrap lets a select's long value run onto more lines. jsdom
// checks the rules, and the toaster's place() against boxes the test gives it (jsdom draws nothing);
// tests/browser/kit-0.16.3.test.mjs checks the layout in Chromium, English and Arabic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const tokens = JSON.parse(read('tokens/tokens.json'));
const at = (rule) => {
  const i = css.indexOf(rule);
  assert.ok(i >= 0, rule);
  assert.equal(css.indexOf(rule, i + 1), -1, `${rule} is there once`);
  return i;
};

const PLACE = 'sheen-toaster[position="top"]{inset-block-start:max(var(--sheen-toaster-top,20px),var(--sheen-toaster-under-head,0px))}';

test('toaster: a top toaster takes the lower of its own top and the place its script works out under the head', () => {
  // after the toaster's placement under the app bar, at the same specificity, so this top wins and an app's rule still can
  assert.ok(at(PLACE) > at('sheen-toaster[position="top"]{inset-block:var(--sheen-toaster-top,20px) auto;'));
  // no anchor positioning, and the page head's own rules are unchanged
  assert.ok(!css.includes('anchor('));
  assert.ok(!css.includes('anchor-name'));
  at('.sheen-page-head-actions{display:flex;flex-wrap:wrap;gap:max(var(--sheen-space-min),8px);margin-inline-start:auto}');
  assert.equal(tokens.space.m, 12);
});

// A box as getBoundingClientRect gives it.
const rect = ({ top, bottom, left, right }) => ({ top, bottom, left, right, height: bottom - top, width: right - left, x: left, y: top });
// The end edge of a 1440px window: where the toaster and a head's actions stand in English.
const END = { left: 1016, right: 1416 };
const HEAD = { top: 136, bottom: 176, left: 972, right: 1416 };

// A page with head actions and a top toaster whose boxes the test sets, as a browser would draw them: the toaster 90px
// tall at its own top (`own`, in the window) with that top from a containing block at `top`, in a window `view` tall.
// Each head box is its actions' box; `head` in it gives the whole head's box where that is larger. Returns the page,
// the toaster, and setHeads(boxes), which changes where the heads stand.
function placing({ heads = [], own = 72, top = own, view = 1000, attrs = 'position="top"', width = END } = {}) {
  const w = page(heads.map(() => '<div class="sheen-page-head"><div class="sheen-page-head-actions"><button>Save</button></div></div>').join('') +
    `<sheen-toaster ${attrs} close-label="Close"></sheen-toaster>`);
  Object.defineProperty(w, 'innerHeight', { value: view, configurable: true });
  const real = w.getComputedStyle.bind(w);
  w.getComputedStyle = (el, ...rest) => (el.localName === 'sheen-toaster'
    ? { top: `${top}px`, getPropertyValue: (name) => (name === '--sheen-space-m' ? `${tokens.space.m}px` : '') } : real(el, ...rest));
  const toaster = w.document.querySelector('sheen-toaster');
  toaster.getBoundingClientRect = () => rect({ top: own, bottom: own + 90, ...width });
  const setHeads = (boxes) => w.document.querySelectorAll('.sheen-page-head-actions').forEach((el, i) => {
    el.getBoundingClientRect = () => rect(boxes[i]);
    el.parentElement.getBoundingClientRect = () => rect(boxes[i].head || boxes[i]);
  });
  setHeads(heads);
  return { w, toaster, setHeads, toast: () => toaster.show({ title: 'Saved', message: 'A second line', timeout: 0 }) };
}
const placed = (toaster) => toaster.style.getPropertyValue('--sheen-toaster-under-head');

test('toaster: a toast it would put on the head\'s actions goes --sheen-space-m under them; no head, no place', () => {
  let p = placing({ heads: [HEAD] });
  p.toast();
  assert.equal(placed(p.toaster), `${HEAD.bottom + 12}px`);
  p = placing();
  p.toast();
  assert.equal(placed(p.toaster), '');
  assert.equal(p.toaster.querySelectorAll('.sheen-toast').length, 1, 'the toast comes as before');
});

test('toaster: a narrow head with its buttons on a row under the title: the toasts would reach the title, so under the buttons', () => {
  // the head from 84 down, its buttons from 208 to 236; the toasts from 72 to 162 reach the title, not the buttons
  const p = placing({ heads: [{ top: 208, bottom: 236, left: 24, right: 576, head: { top: 84, bottom: 236, left: 24, right: 576 } }], width: { left: 176, right: 576 } });
  p.toast();
  assert.equal(placed(p.toaster), '248px');
  // a head no taller than the same buttons is out of the toasts' reach
  const q = placing({ heads: [{ top: 208, bottom: 236, left: 24, right: 576 }], width: { left: 176, right: 576 } });
  q.toast();
  assert.equal(placed(q.toaster), '');
});

test('toaster: a head across the toaster\'s width counts though its buttons stand beside it, as beside an open panel', () => {
  const p = placing({ heads: [{ ...HEAD, left: 24, right: 300, head: { ...HEAD, top: 96, left: 24, right: 1416 } }] });
  p.toast();
  assert.equal(placed(p.toaster), '188px');
});

test('toaster: the place is from the toaster\'s containing block, which a parent may move off the window', () => {
  // the toaster stands at 72 in the window, from a top of 40: its containing block starts 32px down
  const p = placing({ heads: [HEAD], own: 72, top: 40 });
  p.toast();
  assert.equal(placed(p.toaster), `${HEAD.bottom + 12 - 32}px`);
});

test('toaster: heads it would not touch leave it at its own top', () => {
  const cases = {
    'actions that end above its top': { ...HEAD, top: 20, bottom: 50 },
    'empty actions, drawn 0px tall': { ...HEAD, top: 176, bottom: 176 },
    'actions on the other side of the window': { ...HEAD, left: 24, right: 300 },
    'a head lower in the window than its toasts reach': { ...HEAD, top: 600, bottom: 640 },
    'a head scrolled out over the window\'s top': { ...HEAD, top: -60, bottom: -20 },
  };
  for (const [what, box] of Object.entries(cases)) {
    const p = placing({ heads: [box] });
    p.toast();
    assert.equal(placed(p.toaster), '', what);
  }
});

test('toaster: a head below the fold, or a move that would take the toasts out of the window, keeps its own top', () => {
  let p = placing({ heads: [{ ...HEAD, top: 1100, bottom: 1140 }] });
  p.toast();
  assert.equal(placed(p.toaster), '', 'below the fold');
  // a window 260px tall: under the head the 90px of toasts would end at 278
  p = placing({ heads: [HEAD], view: 260 });
  p.toast();
  assert.equal(placed(p.toaster), '', 'no room under the head');
  p = placing({ heads: [HEAD], view: 278 });
  p.toast();
  assert.equal(placed(p.toaster), '188px', 'just room under the head');
});

test('toaster: two heads, from the top down: under the first, then under the second when the first move reaches it', () => {
  let p = placing({ heads: [HEAD, { ...HEAD, top: 600, bottom: 640 }] });
  p.toast();
  assert.equal(placed(p.toaster), '188px', 'the second head is far below');
  p = placing({ heads: [{ ...HEAD, top: 230, bottom: 270 }, HEAD] });
  p.toast();
  assert.equal(placed(p.toaster), '282px', 'in document order or not, the higher head first');
  // the second move would leave the window: the toasts stay under the first head
  p = placing({ heads: [HEAD, { ...HEAD, top: 230, bottom: 270 }], view: 360 });
  p.toast();
  assert.equal(placed(p.toaster), '188px');
});

test('toaster: each new toast takes its place from the page as it is then', () => {
  const p = placing({ heads: [HEAD] });
  p.toast();
  assert.equal(placed(p.toaster), '188px');
  // the page scrolled: the head went over the top, and the next toast stands at the toaster's own top
  p.setHeads([{ ...HEAD, top: -12, bottom: 28 }]);
  p.toast();
  assert.equal(placed(p.toaster), '');
  // scrolled back, and narrowed so the buttons took a row of their own
  p.setHeads([{ ...HEAD, top: 150, bottom: 190 }]);
  p.toast();
  assert.equal(placed(p.toaster), '202px');
});

test('toaster: a toaster at the bottom, the default, gets no place under the head', () => {
  const p = placing({ heads: [HEAD], attrs: '' });
  p.toast();
  assert.equal(placed(p.toaster), '');
  assert.equal(p.toaster.getAttribute('style'), null);
});

// the selector as written; flat() drops the space before :is(), as it does for every rule it reads
const WRAP_SELECTOR = ':is(sheen-select,sheen-lookup)[wrap] :is(.sheen-select-value,.sheen-select-placeholder)';
const WRAP = flat(WRAP_SELECTOR + '{white-space:normal;overflow-wrap:anywhere}');
const ONE_LINE = '.sheen-select-value,.sheen-select-placeholder{flex:1;min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';

test('select: wrap lets the value and the placeholder run onto more lines; without it they stay on one line, cut', () => {
  assert.ok(at(WRAP) > at(ONE_LINE), 'the wrap rule comes after the one-line rule');
  // a select or a lookup with wrap, and only its own value: the attribute on another element does nothing
  const w = page(`
    <sheen-select wrap data-t="wrap"><select><option selected>A long value</option></select></sheen-select>
    <sheen-select data-t="plain"><select><option selected>A long value</option></select></sheen-select>
    <div wrap><span class="sheen-select-value" data-t="loose"></span></div>`);
  assert.ok(read('src/css/16-select.css').includes(WRAP_SELECTOR + '{'), 'the value inside the select, not the select itself');
  const rule = WRAP_SELECTOR;
  const q =(sel) => w.document.querySelector(sel);
  assert.ok(q('[data-t="wrap"] .sheen-select-value').matches(rule));
  assert.ok(!q('[data-t="plain"] .sheen-select-value').matches(rule));
  assert.ok(!q('[data-t="loose"]').matches(rule));
  // the element draws the same parts with wrap as without: the rule does all of it
  const parts = (t) => [...q(`[data-t="${t}"] .sheen-select-trigger`).children].map((el) => el.className);
  assert.deepEqual(parts('wrap'), parts('plain'));
  assert.equal(q('[data-t="wrap"] .sheen-select-value').textContent, 'A long value');
});

test('lookup: wrap reaches its placeholder and its chosen value; without wrap neither', async () => {
  const w = page(`
    <sheen-lookup wrap name="a" placeholder="Any area, searched as you type" data-t="wrap"></sheen-lookup>
    <sheen-lookup name="b" placeholder="Any area, searched as you type" data-t="plain"></sheen-lookup>`);
  // a lookup draws its field a moment after it connects
  await new Promise((r) => w.setTimeout(r, 0));
  const rule = WRAP_SELECTOR;
  const q = (sel) => w.document.querySelector(sel);
  // nothing chosen: the placeholder
  assert.ok(q('[data-t="wrap"] .sheen-select-placeholder').matches(rule));
  assert.ok(!q('[data-t="plain"] .sheen-select-placeholder').matches(rule));
  // a choice the page sets with its label, as a lookup gets one from its answer
  for (const t of ['wrap', 'plain']) q(`[data-t="${t}"]`).chosen = [{ value: '7', label: 'Seven days, to a different reviewer than the first' }];
  assert.equal(q('[data-t="wrap"] .sheen-select-value').textContent, 'Seven days, to a different reviewer than the first');
  assert.ok(q('[data-t="wrap"] .sheen-select-value').matches(rule));
  assert.ok(!q('[data-t="plain"] .sheen-select-value').matches(rule));
  // the same parts with wrap as without
  const parts = (t) => [...q(`[data-t="${t}"] .sheen-select-trigger`).children].map((el) => el.className);
  assert.deepEqual(parts('wrap'), parts('plain'));
});

test('0.16.3: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.3');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.16.3');
  assert.equal(page('').sheenElements.version, '0.16.3');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.3<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.3\n/);
});
