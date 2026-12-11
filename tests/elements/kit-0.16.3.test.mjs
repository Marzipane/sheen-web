// 0.16.3: a top toaster keeps clear of the page head (the head's actions as an anchor), and wrap lets a select's long
// value run onto more lines. Both are CSS; jsdom checks the rules and what they work out to with no anchor, and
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

const ANCHOR = '.sheen-page-head-actions:has(>:not([hidden])){anchor-name:--sheen-page-head-actions}';
const PLACE = 'sheen-toaster[position="top"]{inset-block-start:';
const place = () => {
  const i = at(PLACE) + PLACE.length;
  return css.slice(i, css.indexOf('}', i));
};

test('toaster: a page head\'s actions that hold something name themselves as the anchor', () => {
  at(ANCHOR);
  // the head's own rules are unchanged
  at('.sheen-page-head-actions{display:flex;flex-wrap:wrap;gap:max(var(--sheen-space-min),8px);margin-inline-start:auto}');
});

test('toaster: the top toaster sits --sheen-space-m under the head\'s actions where that is lower than its own top', () => {
  assert.equal(place(), 'max(var(--sheen-toaster-top,20px),calc(anchor(--sheen-page-head-actions end,calc(var(--sheen-toaster-top,20px) - var(--sheen-space-m))) + var(--sheen-space-m)))');
  // after the toaster's placement under the app bar, at the same specificity, so this top wins and an app's rule still can
  assert.ok(at(PLACE) > at('sheen-toaster[position="top"]{inset-block:var(--sheen-toaster-top,20px) auto;'));
  // only a top toaster: the one at the bottom keeps its place
  assert.ok(!/sheen-toaster(?!\[position="top"\])[^{]*\{[^}]*anchor\(/.test(css));
});

// The rule's value worked out for a toaster's top and, when there is one, the actions' bottom edge.
function top(toasterTop, actionsBottom) {
  let e = place();
  e = e.replace(/anchor\(--sheen-page-head-actions end,(calc\((?:[^()]|\([^()]*\))*\))\)/, (_, fallback) => (actionsBottom == null ? fallback : `${actionsBottom}px`));
  for (let last; last !== e;) {
    last = e;
    e = e.replace(/var\((--[a-z-]+)(?:,([^()]*))?\)/, (_, name, fallback) => (name === '--sheen-toaster-top' ? `${toasterTop}px` : name === '--sheen-space-m' ? `${tokens.space.m}px` : fallback));
  }
  e = e.replace(/(\d)px/g, '$1').replace(/calc\(/g, '(').replace(/\bmax\(/g, 'Math.max(');
  return Function(`return ${e}`)();
}

test('toaster: with no anchor it keeps its own top, whatever that is; under a head it sits the gap below the actions', () => {
  for (const t of [20, 72, 4, 0]) assert.equal(top(t, null), t, `top ${t}`);
  assert.equal(top(72, 172), 172 + tokens.space.m);
  // actions that end above the toaster's top leave it there
  assert.equal(top(72, 40), 72);
  assert.equal(tokens.space.m, 12);
});

test('toaster: the anchor is a rule on the page, so a toaster and its toasts are made as before', () => {
  const w = page('<div class="sheen-page-head"><div class="sheen-page-head-actions"><button>Save</button></div></div><sheen-toaster position="top" close-label="Close"></sheen-toaster>');
  const toaster = w.document.querySelector('sheen-toaster');
  toaster.show({ title: 'Saved', message: 'A second line', timeout: 0 });
  assert.equal(toaster.querySelectorAll('.sheen-toast').length, 1);
  assert.equal(toaster.getAttribute('style'), null, 'the element sets no place of its own');
  assert.ok(w.document.querySelector('.sheen-page-head-actions').matches('.sheen-page-head-actions:has(>:not([hidden]))'));
  w.document.querySelector('.sheen-page-head-actions button').hidden = true;
  assert.ok(!w.document.querySelector('.sheen-page-head-actions').matches('.sheen-page-head-actions:has(>:not([hidden]))'), 'hidden actions are no anchor');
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

test('0.16.3: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.3');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.16.3');
  assert.equal(page('').sheenElements.version, '0.16.3');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.3<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.3\n/);
});
