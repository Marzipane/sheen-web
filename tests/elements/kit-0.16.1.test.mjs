// 0.16.1: a busy table's status line says the table's own loading words, joins the page before it speaks, and leaves a
// tbody the page made inert as the page left it; loading shapes in the docs and the fixture are hidden from screen
// readers beside a status line; a sidebar sub-item. The layout and the accessibility tree in Chromium are in
// tests/browser/kit-0.16.1.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const has = (rule) => assert.ok(css.includes(rule), rule);
// the declarations of the first rule whose selector is exactly this one
const decls = (selector) => {
  const at = css.indexOf('}' + selector + '{');
  assert.ok(at >= 0, selector);
  const from = at + selector.length + 2;
  return css.slice(from, css.indexOf('}', from));
};

const tick = (w) => new Promise((r) => w.setTimeout(r, 0));
// one frame, and the task after it: when the kit writes a new status line's words
const frame = (w) => new Promise((r) => w.requestAnimationFrame(() => w.setTimeout(r, 0)));
const status = (w) => w.document.querySelector('[data-sheen-busy-status]');

test('the status line says the table\'s data-loading-label; the table\'s aria-label stays its name and is never said', async () => {
  const w = page(`<table class="sheen-table" id="t" aria-busy="true" aria-label="Bookings"><thead><tr><th>Name</th></tr></thead>
    <tbody><tr><td>&nbsp;</td></tr></tbody></table>
    <table class="sheen-table" id="u" aria-label="People" data-loading-label="Loading people"><tbody><tr><td>A</td></tr></tbody></table>`);
  const [t, u] = ['t', 'u'].map((id) => w.document.getElementById(id));
  await frame(w);
  // a name alone is no loading words: the rows are inert, and nothing is said
  assert.equal(t.tBodies[0].hasAttribute('inert'), true);
  assert.equal(status(w), null, 'no status line for a table without loading words');
  // the page gives the words: the line says them, and the table keeps its name
  t.setAttribute('data-loading-label', 'Loading bookings');
  await tick(w);
  await frame(w);
  assert.equal(status(w).textContent, 'Loading bookings');
  assert.equal(t.getAttribute('aria-label'), 'Bookings');
  // the words follow the attribute while the table loads (a page that changes its language)
  t.setAttribute('data-loading-label', 'جارٍ تحميل الحجوزات');
  await tick(w);
  assert.equal(status(w).textContent, 'جارٍ تحميل الحجوزات');
  // two busy tables: the first one in the page with words is said, once
  u.setAttribute('aria-busy', 'true');
  await tick(w);
  assert.equal(status(w).textContent, 'جارٍ تحميل الحجوزات');
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.equal(status(w).textContent, 'Loading people');
  u.removeAttribute('aria-busy');
  await tick(w);
  assert.equal(status(w).textContent, '');
  assert.ok(!status(w).textContent.includes('Bookings') && !status(w).textContent.includes('People'));
  // a busy table with a name and no words says nothing, even with the line in the page
  t.removeAttribute('data-loading-label');
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  assert.equal(status(w).textContent, '');
});

test('the status line joins the page empty and gets its words a frame later, on the first load too', async () => {
  const w = page(`<table class="sheen-table" id="t" aria-busy="true" aria-label="Bookings" data-loading-label="Loading bookings">
    <tbody><tr><td>&nbsp;</td></tr></tbody></table>`);
  const t = w.document.getElementById('t');
  // the first load of the page: the live region is in the page, empty, when the kit starts
  const line = status(w);
  assert.ok(line && line.isConnected);
  assert.equal(line.getAttribute('role'), 'status');
  assert.equal(line.textContent, '', 'no words in the task that adds the line');
  await tick(w);
  assert.equal(line.textContent, '', 'nor in the next task, before a frame');
  await frame(w);
  assert.equal(line.textContent, 'Loading bookings');
  // later loads reuse the line, which a screen reader knows by now: the words come at once
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.equal(line.textContent, '');
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  assert.equal(line.textContent, 'Loading bookings');
  // a page that drops the line (a framework that redraws the body): it comes back empty, and the words follow a frame later
  t.removeAttribute('aria-busy');
  await tick(w);
  line.remove();
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  assert.equal(status(w), line);
  assert.equal(line.isConnected, true);
  assert.equal(line.textContent, '');
  await frame(w);
  assert.equal(line.textContent, 'Loading bookings');
  assert.equal(w.document.querySelectorAll('[data-sheen-busy-status]').length, 1);
  // a load over before the frame says nothing at all
  t.removeAttribute('aria-busy');
  await tick(w);
  line.remove();
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  t.removeAttribute('aria-busy');
  await frame(w);
  assert.equal(line.textContent, '');
});

test('a tbody the page makes inert while the table loads stays inert when the load ends; the kit takes back only its own', async () => {
  const w = page(`<table class="sheen-table" id="t" aria-busy="true" data-loading-label="Loading">
    <tbody><tr><td>A</td></tr></tbody><tbody><tr><td>B</td></tr></tbody></table>`);
  const t = w.document.getElementById('t');
  const [kit, own] = t.tBodies;
  const inert = () => [kit, own].map((b) => b.hasAttribute('inert'));
  assert.deepEqual(inert(), [true, true], 'the kit holds both while the table loads');
  // the page makes the second tbody inert itself, during the load
  own.setAttribute('inert', '');
  await tick(w);
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.deepEqual(inert(), [false, true], 'the page\'s inert stays');
  // the page takes it back itself; the next load is the kit's again, both ways
  own.removeAttribute('inert');
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  assert.deepEqual(inert(), [true, true]);
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.deepEqual(inert(), [false, false]);
  // the page sets inert and ends the load in one go
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  own.setAttribute('inert', '');
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.deepEqual(inert(), [false, true]);
  // a page that takes the kit's inert away during a load: the kit sets it again, and lets it go once the load ends
  own.removeAttribute('inert');
  t.setAttribute('aria-busy', 'true');
  await tick(w);
  kit.removeAttribute('inert');
  await tick(w);
  assert.deepEqual(inert(), [true, true]);
  t.removeAttribute('aria-busy');
  await tick(w);
  assert.deepEqual(inert(), [false, false]);
});

test('loading shapes in the docs and the fixture: hidden from screen readers, with a status line that holds the words', () => {
  for (const file of ['docs/elements.html', 'tests/size/shimmer.html']) {
    const w = new JSDOM(read(file)).window; // the markup as written, no script run
    const frames = [...w.document.querySelectorAll('.sheen-skeleton')];
    assert.ok(frames.length >= 2, file);
    for (const f of frames) {
      assert.equal(f.getAttribute('aria-hidden'), 'true', file + ': the shapes are hidden');
      assert.equal(f.hasAttribute('role'), false, file);
      assert.equal(f.hasAttribute('aria-label'), false, file);
      // the status line is the frame's own sibling, outside the hidden shapes, with words in it
      const line = f.previousElementSibling;
      assert.equal(line.getAttribute('role'), 'status', file);
      assert.ok(line.classList.contains('sheen-visually-hidden'), file);
      assert.ok(line.textContent.trim().length > 0, file + ': the line holds words');
    }
    // no element names itself "Loading" with an aria-label: a role-less element can't carry a name
    for (const el of w.document.querySelectorAll('[aria-label]')) assert.notEqual(el.getAttribute('aria-label'), 'Loading', file);
  }
  // the fixture's tables keep a name and give their loading words apart
  const fixture = read('tests/size/shimmer.html');
  assert.equal((fixture.match(/<table [^>]*aria-busy="true"[^>]*>/g) || []).length, 2);
  for (const table of fixture.match(/<table [^>]*aria-busy="true"[^>]*>/g)) {
    assert.match(table, /data-loading-label="[^"]+"/);
    assert.doesNotMatch(table, /aria-label="Loading"/);
  }
});

test('the sidebar item\'s measures sit on .sheen, and the item reads them, so a sub-item can read the same', () => {
  has('.sheen{--sheen-sidebar-item-padding:8px;--sheen-sidebar-item-icon:16px;--sheen-sidebar-item-gap:9px;--sheen-sidebar-item-radius:9px;--sheen-sidebar-item-text:13px}');
  // the item's values stay the same: 5px 8px padding, a 9px gap, 9px corners, 13px words, a 16px icon
  has('.sheen .sheen-sidebar-item{display:flex;align-items:center;gap:var(--sheen-sidebar-item-gap);padding:5px var(--sheen-sidebar-item-padding);border-radius:var(--sheen-sidebar-item-radius);font-size:var(--sheen-sidebar-item-text);color:var(--sheen-text);text-decoration:none;line-height:1.25}');
  has('.sheen-sidebar-item .sheen-icon{color:var(--sheen-text-secondary);inline-size:var(--sheen-sidebar-item-icon);block-size:var(--sheen-sidebar-item-icon)}');
});

test('a sidebar sub-item: no icon, its label where the item\'s starts, the item\'s text size and corners, secondary words, a compact row', () => {
  const sub = decls('.sheen .sheen-sidebar-subitem');
  for (const d of ['display:flex', 'align-items:center', 'padding-block:var(--sheen-space-xs)',
    'padding-inline:calc(var(--sheen-sidebar-item-padding) + var(--sheen-sidebar-item-icon) + var(--sheen-sidebar-item-gap)) var(--sheen-sidebar-item-padding)',
    'border-radius:var(--sheen-sidebar-item-radius)', 'font-size:var(--sheen-sidebar-item-text)', 'color:var(--sheen-text-secondary)',
    'text-decoration:none', 'line-height:1.25']) assert.ok(sub.includes(d), d);
  // a compact row: less padding above and below than the item's 5px
  assert.ok(JSON.parse(read('tokens/tokens.json')).space.xs < 5);
  // under the pointer: the item's tonal fill
  assert.equal(decls('.sheen .sheen-sidebar-subitem:hover'), 'background:var(--sheen-tonal)');
  assert.match(css, /\.sheen \.sheen-sidebar-item:hover\{background:var\(--sheen-tonal\)\}/);
  // the current one of the set (aria-current="true"), or the page: the accent words at 600, no fill
  const current = decls('.sheen .sheen-sidebar-subitem:is([aria-current="true"],[aria-current="page"])');
  assert.equal(current, 'color:var(--sheen-accent-text);font-weight:600');
  const w = page('<nav><a class="sheen-sidebar-subitem" aria-current="true">A</a><a class="sheen-sidebar-subitem" aria-current="page">B</a><a class="sheen-sidebar-subitem" aria-current="false">C</a><a class="sheen-sidebar-subitem">D</a></nav>');
  assert.deepEqual([...w.document.querySelectorAll('a')].map((a) => a.matches('.sheen-sidebar-subitem:is([aria-current="true"],[aria-current="page"])')), [true, true, false, false]);
  assert.ok(!/\.sheen-sidebar-subitem[^{}]*\{[^}]*background:(?!var\(--sheen-tonal\))/.test(css), 'no fill but the hover\'s');
  // the item's focus ring, in the same rule
  assert.match(css, /\.sheen \.sheen-sidebar-item:focus-visible,\.sheen \.sheen-sidebar-subitem:focus-visible,[^{]*\{outline:2px solid var\(--sheen-accent\);outline-offset:1px\}/);
  // no icon: no rule draws one in a sub-item
  assert.ok(!/\.sheen-sidebar-subitem[^{},]*\.sheen-icon/.test(css));
});

test('an item marked aria-current="true" (the current one of a set) draws as the page: the selector grows, the rule stays', () => {
  has('.sheen .sheen-sidebar-item[aria-current="true"],.sheen .sheen-sidebar-item[aria-current="page"]{background:color-mix(in srgb,var(--sheen-accent) 14%,transparent);color:color-mix(in srgb,var(--sheen-accent-text) 80%,var(--sheen-text));font-weight:600}');
  has('.sheen-sidebar-item[aria-current="true"] .sheen-icon,.sheen-sidebar-item[aria-current="page"] .sheen-icon{color:var(--sheen-accent-text)}');
  const w = page('<nav><a class="sheen-sidebar-item" aria-current="page">Set</a><a class="sheen-sidebar-subitem" aria-current="true">Part</a></nav>');
  const [item, sub] = w.document.querySelectorAll('a');
  assert.ok(item.matches('.sheen-sidebar-item[aria-current="page"]'));
  assert.ok(!sub.matches('.sheen-sidebar-item'), 'a sub-item takes none of the item\'s rules');
});

test('the sub-item in the README, the docs page and the fixture', () => {
  assert.match(read('README.md'), /`\.sheen-sidebar-subitem`/);
  const docs = read('docs/elements.html');
  assert.match(docs, /<a class="sheen-sidebar-item" [^>]*aria-current="page">/);
  assert.match(docs, /<a class="sheen-sidebar-subitem" [^>]*aria-current="true">/);
  assert.match(read('tests/size/sidebar.html'), /class="sheen-sidebar-subitem"/);
});

test('0.16.1: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.1');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.16.1');
  assert.equal(page('').sheenElements.version, '0.16.1');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.1<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.1\n/);
});
