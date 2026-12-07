// 0.16.0: loading as Flutter's shimmer package draws it, key caps joined by a plus, a Ctrl K that works on every layout
// and in every field, country flags, a flag button and checked items in the menu button, and a moon glyph.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { page, record } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const tokens = JSON.parse(read('tokens/tokens.json'));
const has = (rule) => assert.ok(css.includes(rule), rule);
// the declarations of the first rule whose selector is exactly this one
const decls = (selector) => {
  const at = css.indexOf('}' + selector + '{');
  assert.ok(at >= 0, selector);
  const from = at + selector.length + 2;
  return css.slice(from, css.indexOf('}', from));
};

const SHAPES = ':is(.sheen-skeleton,.sheen-skeleton-line,.sheen-skeleton-block,.sheen-skeleton-circle,.sheen-skeleton-pill,.sheen-skeleton-check,.sheen-skeleton-number,.sheen-skeleton-image)';
const BUSY = '.sheen-table[aria-busy="true"] td';
const CELL_SHAPE = BUSY + ':not(.sheen-pin-end,[data-skeleton="none"])::after';
// a busy cell's kind: its column option (data-skeleton), else what the cell holds
const KIND = {
  badge: ':is([data-skeleton="badge"],:not([data-skeleton]):has(.sheen-pill,.sheen-badge))',
  number: ':is([data-skeleton="number"],:not([data-skeleton]).sheen-num)',
  check: ':is([data-skeleton="check"],:not([data-skeleton]):has(input[type="checkbox"]))',
  image: ':is([data-skeleton="image"],:not([data-skeleton]):has(img):not(:has(.sheen-avatar)))',
  avatar: ':is([data-skeleton="avatar"],:not([data-skeleton]):has(.sheen-avatar))',
};
const FACE = BUSY + KIND.avatar + '::before';
const PAINTED = SHAPES + ',' + CELL_SHAPE + ',' + FACE;

test('tokens: the shimmer colours in both themes, one sweep, the bar height, the flag size and corners', () => {
  assert.equal(tokens.color.light.shimmer, '#E6E6E2');
  assert.equal(tokens.color.light.shimmerHighlight, '#F8F8F6');
  assert.equal(tokens.color.dark.shimmer, '#212734');
  assert.equal(tokens.color.dark.shimmerHighlight, '#343B4B');
  assert.equal(tokens.time.shimmer, 1500);
  assert.equal(tokens.size.skeletonLine, 14);
  assert.equal(tokens.size.flag, 20);
  assert.equal(tokens.radius.flag, 3);
  const root = css.match(/:root\{[^}]*\}/)[0];
  for (const v of ['--sheen-shimmer:#E6E6E2', '--sheen-shimmer-highlight:#F8F8F6', '--sheen-time-shimmer:1500ms',
    '--sheen-size-skeleton-line:14px', '--sheen-size-flag:20px', '--sheen-radius-flag:3px']) assert.ok(root.includes(v), v);
  // the dark theme, by the system and by data-theme, takes the dark pair
  const dark = css.match(/:root\[data-theme="dark"\]\{[^}]*\}/)[0];
  assert.ok(dark.includes('--sheen-shimmer:#212734') && dark.includes('--sheen-shimmer-highlight:#343B4B'));
  assert.match(css, /@media \(prefers-color-scheme:dark\)\{:root:not\(\[data-theme="light"\]\)\{[^}]*--sheen-shimmer-highlight:#343B4B/);
  // the highlight is lighter than the bar in both themes, so the band reads as light passing over
  const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).reduce((a, b) => a + b);
  for (const t of ['light', 'dark']) assert.ok(lum(tokens.color[t].shimmerHighlight) > lum(tokens.color[t].shimmer), t);
});

test('tokens: a pill\'s height, a checkbox\'s size and corners, and how wide a loading pill and number are', () => {
  assert.equal(tokens.size.pill, 26);
  assert.equal(tokens.size.check, 16);
  assert.equal(tokens.radius.check, 4);
  assert.equal(tokens.size.skeletonPill, 64);
  assert.equal(tokens.size.skeletonNumber, 40);
  const root = css.match(/:root\{[^}]*\}/)[0];
  for (const v of ['--sheen-size-pill:26px', '--sheen-size-check:16px', '--sheen-radius-check:4px',
    '--sheen-size-skeleton-pill:64px', '--sheen-size-skeleton-number:40px']) assert.ok(root.includes(v), v);
});

test('the shimmer: shapes in the shimmer colour, one band fixed to the window that sweeps from the start edge, every sweep token', () => {
  const paint = decls(PAINTED);
  for (const d of ['--sheen-shimmer-angle:100deg', 'background-color:var(--sheen-shimmer)',
    'background-image:linear-gradient(var(--sheen-shimmer-angle),transparent 35%,var(--sheen-shimmer-highlight) 50%,transparent 65%)',
    'background-size:100vw 100vh', 'background-repeat:no-repeat', 'background-attachment:fixed',
    'animation:sheen-shimmer var(--sheen-time-shimmer) linear infinite']) assert.ok(paint.includes(d), d);
  has('@keyframes sheen-shimmer{from{background-position:-100vw 0}to{background-position:100vw 0}}');
  // Arabic: the band leans the other way and sweeps from the right
  // (the normalizer drops the space before ":is("; the stylesheet keeps the descendant combinator)
  has('[dir="rtl"]' + SHAPES + ',[dir="rtl"] ' + CELL_SHAPE + ',[dir="rtl"] ' + FACE + '{--sheen-shimmer-angle:260deg;animation-direction:reverse}');
  // less motion: no band, no sweep; the shapes stay in the shimmer colour
  has('@media (prefers-reduced-motion:reduce){' + PAINTED + '{background-image:none;animation:none}}');
  // the old shimmer (a 1.4s gradient between the track and the muted surface) is gone
  assert.ok(!css.includes('animation:sheen-shimmer 1.4s'));
  assert.ok(!css.includes('background-position:-200% 0'));
});

test('a .sheen-skeleton that holds shapes, at any depth, is their frame and paints nothing', () => {
  has('.sheen-skeleton:has(:is(.sheen-skeleton-line,.sheen-skeleton-block,.sheen-skeleton-circle,.sheen-skeleton-pill,.sheen-skeleton-check,.sheen-skeleton-number,.sheen-skeleton-image)){background:none;border-radius:0;animation:none}');
  // the frame rule comes after the paint, and outranks it: two classes against one
  assert.ok(css.indexOf('.sheen-skeleton:has(') > css.indexOf(PAINTED + '{'));
  // the corners stay where they were: 12px for a block, round ends for a line from the bar height
  has('.sheen-skeleton{border-radius:12px}');
  has('.sheen-skeleton-line{block-size:var(--sheen-size-skeleton-line);border-radius:calc(var(--sheen-size-skeleton-line) / 2);margin-block:6px}');
  const w = page('<div class="sheen-skeleton"><div class="row"><span class="sheen-skeleton-pill"></span></div></div><div class="sheen-skeleton"></div>');
  const [frame, block] = w.document.querySelectorAll('.sheen-skeleton');
  const framing = ':is(.sheen-skeleton-line,.sheen-skeleton-block,.sheen-skeleton-circle,.sheen-skeleton-pill,.sheen-skeleton-check,.sheen-skeleton-number,.sheen-skeleton-image)';
  assert.ok(frame.matches('.sheen-skeleton:has(' + framing + ')'), 'a pill two levels down');
  assert.ok(!block.matches('.sheen-skeleton:has(' + framing + ')'), 'an empty skeleton stays a block');
});

test('each shape takes its size from the part it stands for', () => {
  // a pill or a badge: the pill height, and the small pill's in a small frame or table
  has('.sheen-skeleton-pill{display:inline-block;flex:none;vertical-align:middle;inline-size:var(--sheen-size-skeleton-pill);block-size:var(--sheen-size-pill);border-radius:calc(var(--sheen-size-pill) / 2)}');
  has(':is(.sheen-skeleton-pill.sheen-small,.sheen-small .sheen-skeleton-pill){block-size:var(--sheen-size-pill-small);border-radius:calc(var(--sheen-size-pill-small) / 2)}');
  assert.match(css, /\.sheen-pill\{display:inline-flex;align-items:center;height:var\(--sheen-size-pill\);padding-inline:10px;border-radius:calc\(var\(--sheen-size-pill\) \/ 2\);/);
  assert.match(css, /\.sheen-badge\{[^}]*block-size:var\(--sheen-size-pill\);[^}]*border-radius:calc\(var\(--sheen-size-pill\) \/ 2\);/);
  // a checkbox: the small table's box
  has('.sheen-skeleton-check{display:inline-block;flex:none;vertical-align:middle;inline-size:var(--sheen-size-check);block-size:var(--sheen-size-check);border-radius:var(--sheen-radius-check)}');
  assert.match(css, /\.sheen-table\.sheen-small input\[type="checkbox"\]:where\(:not\(\[role="switch"\],\.sheen-switch input\)\)\{inline-size:var\(--sheen-size-check\);block-size:var\(--sheen-size-check\);/);
  // a number: a short line at the end of its row
  has('.sheen-skeleton-number{inline-size:var(--sheen-size-skeleton-number);block-size:var(--sheen-size-skeleton-line);border-radius:calc(var(--sheen-size-skeleton-line) / 2);margin-block:6px;margin-inline-start:auto}');
  // a photo: the slot's width at the page's aspect, 4 / 3 unless it gives one
  has('.sheen-skeleton-image{inline-size:100%;aspect-ratio:var(--sheen-skeleton-aspect,4 / 3);border-radius:var(--sheen-radius-photo)}');
  // an avatar: the avatar's sizes, M without a class
  has('.sheen-skeleton-circle{inline-size:var(--sheen-size-avatar-m);block-size:var(--sheen-size-avatar-m);border-radius:50%;flex:none}');
  has('.sheen-skeleton-circle.sheen-small{inline-size:var(--sheen-size-avatar-s);block-size:var(--sheen-size-avatar-s)}');
  has('.sheen-skeleton-circle.sheen-xsmall{inline-size:var(--sheen-size-avatar-xs);block-size:var(--sheen-size-avatar-xs)}');
  assert.ok(!css.includes('.sheen-skeleton-circle{inline-size:44px'));
});

test('a busy table: the head stays, each cell hides what it holds, boxes too, and draws one shape on the row\'s middle', () => {
  has(BUSY + '{color:transparent;--sheen-skeleton-indent:0px;--sheen-skeleton-start:calc(var(--sheen-cell-padding-inline) + var(--sheen-skeleton-indent));--sheen-skeleton-end:auto;--sheen-skeleton-width:var(--sheen-skeleton-share);--sheen-skeleton-height:var(--sheen-size-skeleton-line);--sheen-skeleton-radius:calc(var(--sheen-size-skeleton-line) / 2)}');
  // no live box in a loading row: every child hides, a checkbox too
  has(BUSY + '>*{visibility:hidden}');
  assert.ok(!css.includes(BUSY + '>:not(input)'));
  has(BUSY + ':not(.sheen-pin-end,[data-skeleton="none"]){position:relative}');
  // the shapes on the row's middle: the wrapping table's top alignment (three classes) gives way to a four-class rule
  has('.sheen-table.sheen-small.sheen-wrap td{max-inline-size:none;vertical-align:top;');
  has(BUSY + ',.sheen-table.sheen-small.sheen-wrap[aria-busy="true"] td{vertical-align:middle}');
  const shape = decls(CELL_SHAPE);
  for (const d of ['content:""', 'position:absolute', 'inset-inline-start:var(--sheen-skeleton-start)', 'inset-inline-end:var(--sheen-skeleton-end)',
    'inset-block:0', 'margin-block:auto', 'inline-size:var(--sheen-skeleton-width)',
    'max-inline-size:calc(100% - 2 * var(--sheen-cell-padding-inline) - var(--sheen-skeleton-indent))',
    'block-size:var(--sheen-skeleton-height)', 'border-radius:var(--sheen-skeleton-radius)']) assert.ok(shape.includes(d), d);
  // no transform on a shape: a transformed box loses its fixed background, and with it the shared band
  assert.ok(!/transform|translate/.test(shape));
  assert.ok(!/transform|translate/.test(decls(FACE)));
  // no rule paints a cell of the head
  assert.ok(!/\.sheen-table\[aria-busy="true"\][^{}]*\bth\b[^{}]*\{/.test(css));
  // a text line's width: four shares a row, other four on even rows, no two neighbours alike
  const shares = [...css.matchAll(/\.sheen-table\[aria-busy="true"\] (tr:nth-child\(even\) )?td:nth-child\(([^)]*)\)\{--sheen-skeleton-share:(\d+)%\}/g)]
    .map(([, even, nth, pct]) => ({ even: !!even, nth, pct: Number(pct) }));
  assert.equal(shares.length, 8);
  for (const even of [false, true]) {
    const row = shares.filter((s) => s.even === even).map((s) => s.pct);
    assert.equal(new Set(row).size, 4, 'four widths in a row');
    for (const p of row) assert.ok(p >= 35 && p <= 75, 'between a third and three quarters of the cell');
  }
  for (const nth of ['4n+1', '4n+2', '4n+3', '4n']) {
    const [odd, even] = [false, true].map((e) => shares.find((s) => s.even === e && s.nth === nth).pct);
    assert.notEqual(odd, even, 'a column changes its width from row to row: ' + nth);
  }
  // a pill's and a number's width: three steps over three rows, by a third at most
  has('.sheen-table[aria-busy="true"] tr{--sheen-skeleton-vary:1}');
  has('.sheen-table[aria-busy="true"] tr:nth-child(3n+2){--sheen-skeleton-vary:.75}');
  has('.sheen-table[aria-busy="true"] tr:nth-child(3n){--sheen-skeleton-vary:1.25}');
});

test('a busy table: a shape per column kind, each the size of what the cell will hold', () => {
  has(BUSY + KIND.badge + '{--sheen-skeleton-width:calc(var(--sheen-size-skeleton-pill) * var(--sheen-skeleton-vary));--sheen-skeleton-height:var(--sheen-table-pill);--sheen-skeleton-radius:calc(var(--sheen-table-pill) / 2)}');
  has(BUSY + KIND.number + '{--sheen-skeleton-width:calc(var(--sheen-size-skeleton-number) * var(--sheen-skeleton-vary))}');
  // a number column and a .sheen-end column keep the shape at the end
  has(BUSY + ':is(.sheen-end,[data-skeleton="number"]){--sheen-skeleton-start:auto;--sheen-skeleton-end:var(--sheen-cell-padding-inline)}');
  // a checkbox's square where the box stands: the cell's padding plus the browser's own margin
  has(BUSY + KIND.check + '{--sheen-skeleton-indent:var(--sheen-space-xs);--sheen-skeleton-width:var(--sheen-size-check);--sheen-skeleton-height:var(--sheen-size-check);--sheen-skeleton-radius:var(--sheen-radius-check)}');
  has(BUSY + KIND.image + '{--sheen-skeleton-width:calc(var(--sheen-table-avatar) * (var(--sheen-skeleton-aspect,4 / 3)));--sheen-skeleton-height:var(--sheen-table-avatar);--sheen-skeleton-radius:var(--sheen-radius-avatar-s)}');
  // an avatar: a circle on the start padding, the name's line after it and the gap of an avatar and its name
  has(BUSY + KIND.avatar + '{--sheen-skeleton-indent:calc(var(--sheen-table-avatar) + var(--sheen-space-s))}');
  has('.sheen-avatar-name{display:inline-flex;align-items:center;gap:var(--sheen-space-s)}');
  const face = decls(FACE);
  for (const d of ['content:""', 'position:absolute', 'inset-inline-start:var(--sheen-cell-padding-inline)', 'inset-block:0', 'margin-block:auto',
    'inline-size:var(--sheen-table-avatar)', 'block-size:var(--sheen-table-avatar)', 'border-radius:50%']) assert.ok(face.includes(d), d);
  // the table's own pill and avatar sizes: the small pill in a small table
  has('.sheen-table{--sheen-cell-padding-inline:var(--sheen-size-table-padding);--sheen-table-pill:var(--sheen-size-pill);--sheen-table-avatar:var(--sheen-size-avatar-s)}');
  has('.sheen-table.sheen-small{--sheen-cell-padding-inline:var(--sheen-size-table-small-padding);--sheen-table-pill:var(--sheen-size-pill-small)}');
  has(':is(.sheen-pill.sheen-small,.sheen-table.sheen-small .sheen-pill){block-size:var(--sheen-size-pill-small);');
  // the kinds come after the plain cell, and each outranks it
  for (const k of Object.values(KIND)) assert.ok(css.indexOf('}' + BUSY + k + '{') > css.indexOf('}' + BUSY + '{color:transparent'), k);
});

test('the shape starts where the words start: the cells and --sheen-cell-padding-inline read the same padding tokens', () => {
  assert.equal(tokens.size.tablePadding, 10);
  assert.equal(tokens.size.tableSmallPadding, 14);
  const root = css.match(/:root\{[^}]*\}/)[0];
  for (const v of ['--sheen-size-table-padding:10px', '--sheen-size-table-small-padding:14px']) assert.ok(root.includes(v), v);
  // the start padding of the plain, small and tight cells, as their own rules give it, from the tokens
  assert.match(css, /\.sheen-table td\{padding:10px var\(--sheen-size-table-padding\);/);
  assert.match(css, /\.sheen-table th\{[^}]*padding:8px var\(--sheen-size-table-padding\);/);
  assert.match(css, /\.sheen-table\.sheen-small td\{padding:10px var\(--sheen-size-table-small-padding\);/);
  assert.match(css, /\.sheen-table\.sheen-small th\{[^}]*padding:10px var\(--sheen-size-table-small-padding\);/);
  // no rule of the shimmer repeats a cell padding as a number
  assert.ok(!/--sheen-cell-padding-inline:\d/.test(css));
  has('.sheen-table.sheen-small.sheen-tight:is(th,td):where(:not(.sheen-pin-end,:has(>.sheen-sort-button))){padding-inline:var(--sheen-size-table-tight-padding)}');
  has('.sheen-table.sheen-small.sheen-tight{--sheen-cell-padding-inline:var(--sheen-size-table-tight-padding)}');
});

test('a busy table in a page: each cell takes its kind from its column option, else from what it holds', () => {
  const w = page(`<table class="sheen-table sheen-small" aria-busy="true"><thead><tr><th><input type="checkbox" disabled></th>
    <th>Name</th><th>Status</th><th>Photo</th><th class="sheen-num sheen-end">Jobs</th><th>Note</th><th class="sheen-pin-end"></th></tr></thead>
    <tbody><tr><td data-skeleton="check">&nbsp;</td><td data-skeleton="avatar">&nbsp;</td><td data-skeleton="badge">&nbsp;</td>
    <td data-skeleton="image">&nbsp;</td><td data-skeleton="number">&nbsp;</td><td data-skeleton="none">&nbsp;</td><td class="sheen-pin-end"></td></tr>
    <tr><td><span><input type="checkbox"></span></td><td><span class="sheen-avatar-name"><span class="sheen-avatar"></span><b>A</b></span></td>
    <td><span class="sheen-pill">On</span></td><td><img alt=""></td><td class="sheen-num sheen-end">12</td><td>Words</td><td class="sheen-pin-end">…</td></tr>
    <tr><td data-skeleton="text"><input type="checkbox"></td><td class="sheen-num">3</td><td class="sheen-end">Late</td><td></td><td></td><td></td><td></td></tr>
    <tr><td><span class="sheen-avatar-name"><span class="sheen-avatar"><span>A</span><img alt=""></span><b>A</b></span></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>`);
  const kindOf = (td) => Object.keys(KIND).filter((k) => td.matches(BUSY + KIND[k]));
  const shaped = (td) => td.matches(CELL_SHAPE.replace('::after', ''));
  const atEnd = (td) => td.matches(BUSY + ':is(.sheen-end,[data-skeleton="number"])');
  const [given, held, other, photo] = [...w.document.querySelectorAll('tbody tr')].map((tr) => [...tr.children]);
  // the column option
  assert.deepEqual(given.map(kindOf), [['check'], ['avatar'], ['badge'], ['image'], ['number'], [], []]);
  assert.deepEqual(given.map(shaped), [true, true, true, true, true, false, false], 'none and the row menu draw nothing');
  assert.deepEqual(given.map(atEnd), [false, false, false, false, true, false, false]);
  // what the cell holds, with no option
  assert.deepEqual(held.map(kindOf), [['check'], ['avatar'], ['badge'], ['image'], ['number'], [], []]);
  assert.deepEqual(held.map(atEnd), [false, false, false, false, true, false, false]);
  // the option wins over the content; .sheen-num digits stay at the start without .sheen-end; .sheen-end text goes to the end
  assert.deepEqual(other.slice(0, 3).map(kindOf), [[], ['number'], []]);
  assert.deepEqual(other.slice(0, 3).map(atEnd), [false, false, true]);
  // an avatar with its photo is a person: a circle and the name's line, not a photo tile where the name goes
  assert.deepEqual(kindOf(photo[0]), ['avatar']);
});

test('key caps joined by a plus: .sheen-keys.sheen-plus, the plus outside the caps in the tertiary colour', () => {
  has('.sheen-keys{display:inline-flex;align-items:center;gap:3px}');
  has('.sheen-keys.sheen-plus{gap:calc(var(--sheen-space-s) + 2 * var(--sheen-space-xs))}');
  has('.sheen-keys.sheen-plus>.sheen-kbd{position:relative}');
  const plus = decls('.sheen-keys.sheen-plus>.sheen-kbd+.sheen-kbd::before');
  for (const d of ['content:"+"', 'position:absolute', 'inset-inline-end:calc(100% + var(--sheen-space-xs))',
    'inline-size:var(--sheen-space-s)', 'color:var(--sheen-text-tertiary)']) assert.ok(plus.includes(d), d);
  // the first cap has no plus before it: a sibling selector only
  assert.ok(!css.includes('.sheen-keys.sheen-plus>.sheen-kbd::before'));
});

test('in the app bar\'s search, the keys keep their width and stay on a narrow window, as the single cap did', () => {
  // the search stretches its words (every span) and hides them on a narrow window; the keys are a span now
  has('.sheen-search-trigger span{flex:1;text-align:start}');
  has('.sheen-search-trigger>.sheen-keys{flex:none;display:inline-flex}');
  assert.ok(css.indexOf('.sheen-search-trigger>.sheen-keys{') > css.indexOf('.sheen-search-trigger span{flex:1'));
  // two classes outrank the narrow rule's class and element
  assert.match(css, /\.sheen-search-trigger span\{display:none\}/);
});

test('the palette: a shortcut of several keys is drawn as caps joined by a plus; one key is one cap as before', () => {
  const w = page('<sheen-command-palette class="sheen-small"></sheen-command-palette>');
  const p = w.document.querySelector('sheen-command-palette');
  p.items = [
    { id: 'go', group: 'Go to', label: 'Bookings', shortcut: ['G', 'B'] },
    { id: 'keys', group: 'App', label: 'Shortcuts', shortcut: '?' },
  ];
  p.open();
  const [go, keys] = p.querySelectorAll('[role="option"]');
  const group = go.querySelector('.sheen-keys.sheen-plus');
  assert.ok(group, 'the keys sit in one group');
  assert.deepEqual([...group.querySelectorAll('kbd.sheen-kbd')].map((k) => k.textContent), ['G', 'B']);
  assert.equal(go.lastElementChild, group, 'at the end of the row');
  assert.equal(keys.querySelector('.sheen-keys'), null);
  assert.equal(keys.lastElementChild.outerHTML, '<kbd class="sheen-kbd">?</kbd>');
});

// a keydown as a browser sends it, on any element
function press(w, el, init) {
  const e = new w.KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
  if ('keyCode' in init) Object.defineProperty(e, 'keyCode', { value: init.keyCode });
  el.dispatchEvent(e);
  return e;
}

test('the hotkey: Ctrl K and ⌘K open and close the palette from a field too, and the browser\'s own Ctrl K never runs', () => {
  const w = page('<input id="field"><div id="own"><input id="deep"></div><sheen-command-palette hotkey></sheen-command-palette>');
  const p = w.document.querySelector('sheen-command-palette');
  const field = w.document.getElementById('field');
  // the very first press, in a text field
  const first = press(w, field, { key: 'k', code: 'KeyK', ctrlKey: true });
  assert.equal(first.defaultPrevented, true, 'the browser search stays shut');
  assert.equal(p.isOpen, true);
  const again = press(w, p.input, { key: 'k', code: 'KeyK', ctrlKey: true });
  assert.equal(again.defaultPrevented, true);
  assert.equal(p.isOpen, false, 'a second press closes it');
  assert.equal(press(w, field, { key: 'k', code: 'KeyK', metaKey: true }).defaultPrevented, true, '⌘K on a Mac');
  assert.equal(p.isOpen, true);
  p.close();
  // a page's own handler that stops the key on its way up doesn't stop the palette: it listens on the way down
  w.document.getElementById('own').addEventListener('keydown', (e) => e.stopPropagation());
  assert.equal(press(w, w.document.getElementById('deep'), { key: 'k', code: 'KeyK', ctrlKey: true }).defaultPrevented, true);
  assert.equal(p.isOpen, true);
  p.close();
});

test('the hotkey finds the K by its place: an Arabic or a Russian layout opens it; Shift or Alt make another shortcut', () => {
  const w = page('<sheen-command-palette hotkey></sheen-command-palette>');
  const p = w.document.querySelector('sheen-command-palette');
  const body = w.document.body;
  for (const key of ['ن', 'л']) {
    assert.equal(press(w, body, { key, code: 'KeyK', ctrlKey: true }).defaultPrevented, true, key);
    assert.equal(p.isOpen, true, key);
    p.close();
  }
  // a Latin K wherever the layout puts it: Dvorak's K sits on V's place, Colemak's on N's
  for (const code of ['KeyV', 'KeyN']) {
    assert.equal(press(w, body, { key: 'k', code, ctrlKey: true }).defaultPrevented, true, code);
    assert.equal(p.isOpen, true, code);
    p.close();
  }
  // and another Latin letter on the K's place is that letter's shortcut: Dvorak's Ctrl T opens a tab
  assert.equal(press(w, body, { key: 't', code: 'KeyK', ctrlKey: true }).defaultPrevented, false, 'Dvorak Ctrl T');
  assert.equal(press(w, body, { key: 'K', code: 'KeyK', ctrlKey: true, shiftKey: true }).defaultPrevented, false, 'Ctrl Shift K');
  assert.equal(press(w, body, { key: 'k', code: 'KeyK', ctrlKey: true, altKey: true }).defaultPrevented, false, 'Ctrl Alt K');
  assert.equal(press(w, body, { key: 'k', code: 'KeyK' }).defaultPrevented, false, 'K alone is typing');
  assert.equal(p.isOpen, false);
});

test('a keyboard that sends no key place (a remote desktop) still opens it, by the key code or the letter', () => {
  const w = page('<sheen-command-palette hotkey></sheen-command-palette>');
  const p = w.document.querySelector('sheen-command-palette');
  assert.equal(press(w, w.document.body, { key: 'л', code: '', keyCode: 75, ctrlKey: true }).defaultPrevented, true);
  assert.equal(p.isOpen, true);
  p.close();
  assert.equal(press(w, w.document.body, { key: 'K', code: 'Unidentified', ctrlKey: true }).defaultPrevented, true);
  p.close();
  // the palette's listener leaves with it
  p.remove();
  assert.equal(press(w, w.document.body, { key: 'k', code: 'KeyK', ctrlKey: true }).defaultPrevented, false);
});

test('sheenElements.isCommandKey: the same test for a page that makes its palette on the first press', () => {
  const w = page('');
  const is = (init) => w.sheenElements.isCommandKey(new w.KeyboardEvent('keydown', init));
  assert.equal(is({ key: 'k', code: 'KeyK', ctrlKey: true }), true);
  assert.equal(is({ key: 'ن', code: 'KeyK', metaKey: true }), true);
  assert.equal(is({ key: 'k', code: 'KeyK', ctrlKey: true, shiftKey: true }), false);
  assert.equal(is({ key: 'j', code: 'KeyJ', ctrlKey: true }), false);
  assert.equal(is({ key: 'k', code: 'KeyV', ctrlKey: true }), true, 'Dvorak');
  assert.equal(is({ key: 'K', code: 'KeyN', metaKey: true }), true, 'Colemak, caps lock');
  assert.equal(is({ key: 't', code: 'KeyK', ctrlKey: true }), false, 'Dvorak T');
  assert.equal(is({ key: 'k', code: 'KeyK' }), false);
});

test('flags: one image a country from glyphs/flags, in a box three quarters as tall as wide, with a hairline ring', () => {
  assert.deepEqual(readdirSync(new URL('../../glyphs/flags', import.meta.url)).sort(), ['ae.svg', 'gb.svg']);
  has('.sheen-flag{display:inline-block;flex:none;vertical-align:middle;inline-size:var(--sheen-size-flag);block-size:calc(var(--sheen-size-flag) * 3 / 4);border-radius:var(--sheen-radius-flag);background:center/cover no-repeat;box-shadow:inset 0 0 0 1px var(--sheen-separator)}');
  const raw = read('dist/sheen.css');
  const image = (code) => {
    const m = raw.match(new RegExp('\\.sheen-flag-' + code + '\\{background-image:url\\("data:image/svg\\+xml,([^"]*)"\\)\\}'));
    assert.ok(m, code);
    return decodeURIComponent(m[1]);
  };
  // the UAE: a red band at the hoist and green, white and black stripes
  const ae = image('ae');
  for (const c of ['#00732F', '#FFFFFF', '#000000', '#FF0000']) assert.ok(ae.includes(c), 'ae ' + c);
  assert.match(ae, /viewBox='0 0 640 480'/);
  // the UK: blue, white and red
  const gb = image('gb');
  for (const c of ['#012169', '#FFFFFF', '#C8102E']) assert.ok(gb.includes(c), 'gb ' + c);
  // each image is its file, with no id that two flags on one page could share
  for (const code of ['ae', 'gb']) {
    assert.equal(image(code), read(`glyphs/flags/${code}.svg`).trim().replace(/"/g, "'"));
    assert.ok(!/\bid=/.test(image(code)), code);
  }
  // the rules come after 27-flag.css, so .sheen-flag's background shorthand doesn't wipe them
  assert.ok(raw.indexOf('.sheen-flag-ae{') > raw.indexOf('.sheen-flag{'));
  // a flag never mirrors: no rule under [dir="rtl"] names it
  assert.ok(!/\[dir="rtl"\][^{}]*sheen-flag/.test(css));
});

test('the menu button: flag="gb" makes a flag button named by its label', () => {
  const w = page('<sheen-menu-button class="sheen-compact" flag="gb" label="Language: English"></sheen-menu-button>');
  const m = w.document.querySelector('sheen-menu-button');
  const button = m.querySelector(':scope > button');
  assert.equal(button.className, 'sheen-icon-button');
  assert.equal(button.getAttribute('aria-label'), 'Language: English');
  assert.equal(button.innerHTML, '<span class="sheen-flag sheen-flag-gb" aria-hidden="true"></span>');
  // the page changes the language: the flag and the name follow
  m.setAttribute('flag', 'ae');
  m.setAttribute('label', 'اللغة: العربية');
  assert.equal(button.querySelector('.sheen-flag').className, 'sheen-flag sheen-flag-ae');
  assert.equal(button.getAttribute('aria-label'), 'اللغة: العربية');
});

test('the menu button: items with a flag, one checked as the current choice; Up and Down move over them', () => {
  const w = page('<sheen-menu-button flag="gb" label="Language"></sheen-menu-button>');
  const m = w.document.querySelector('sheen-menu-button');
  m.items = [
    { id: 'en', label: 'English', flag: 'gb', checked: true },
    { id: 'ar', label: 'العربية', flag: 'ae', checked: false },
  ];
  const picked = record(m, 'sheen-menu-select');
  m.open();
  const [en, ar] = m.querySelectorAll('.sheen-menu-item');
  for (const row of [en, ar]) assert.equal(row.getAttribute('role'), 'menuitemradio');
  assert.equal(en.getAttribute('aria-checked'), 'true');
  assert.equal(ar.getAttribute('aria-checked'), 'false');
  assert.equal(en.firstElementChild.className, 'sheen-flag sheen-flag-gb', 'the flag before the words');
  assert.equal(ar.firstElementChild.className, 'sheen-flag sheen-flag-ae');
  assert.equal(en.querySelector('.sheen-menu-words').textContent, 'English');
  assert.ok(en.lastElementChild.classList.contains('sheen-menu-check'), 'the current one ends in a check');
  assert.equal(ar.querySelector('.sheen-menu-check'), null);
  assert.equal(w.document.activeElement, en, 'the first item takes focus');
  m.menu.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
  assert.equal(w.document.activeElement, ar);
  ar.click();
  assert.deepEqual(picked, [{ id: 'ar' }]);
  has('.sheen-menu-item>.sheen-menu-check{flex:none;inline-size:16px;block-size:16px;color:var(--sheen-accent-text)}');
});

test('the menu button: an item without checked stays a plain menuitem; a shortcut of several keys is one group at the end', () => {
  const w = page('<sheen-menu-button label="More"></sheen-menu-button>');
  const m = w.document.querySelector('sheen-menu-button');
  m.items = [{ id: 'go', label: 'Bookings', shortcut: ['G', 'B'] }, { id: 'plain', label: 'Plain' }];
  m.open();
  const [go, plain] = m.querySelectorAll('.sheen-menu-item');
  assert.equal(go.getAttribute('role'), 'menuitem');
  assert.equal(go.hasAttribute('aria-checked'), false);
  // two keys that are not modifiers have no aria-keyshortcuts: "G+B" says both at once, "G B" two shortcuts, G or B
  assert.equal(go.hasAttribute('aria-keyshortcuts'), false);
  assert.deepEqual([...go.lastElementChild.querySelectorAll('kbd')].map((k) => k.textContent), ['G', 'B']);
  assert.ok(go.lastElementChild.matches('.sheen-keys.sheen-plus'));
  assert.equal(plain.outerHTML.includes('sheen-menu-words'), false, 'a plain item is its label alone, as before');
  has('.sheen-menu-item>.sheen-keys{flex:none;margin-inline-start:auto}');
});

test('aria-keyshortcuts: one key, or modifiers joined to one key in ARIA\'s names; none for two keys that are not modifiers', () => {
  const w = page('<sheen-menu-button label="More"></sheen-menu-button>');
  const m = w.document.querySelector('sheen-menu-button');
  m.items = [{ id: 'e', label: 'Edit', shortcut: 'E' }, { id: 's', label: 'Save', shortcut: ['Ctrl', 'S'] },
    { id: 'p', label: 'Print', shortcut: ['⌘', 'Shift', 'P'] }, { id: 'g', label: 'Go', shortcut: ['G', 'B'] }];
  m.open();
  const names = [...m.querySelectorAll('.sheen-menu-item')].map((r) => r.getAttribute('aria-keyshortcuts'));
  assert.deepEqual(names, ['E', 'Control+S', 'Meta+Shift+P', null]);
});

test('a busy table: its rows leave the accessibility tree and Tab while it loads, and its name is said once', async () => {
  const w = page(`<table class="sheen-table" id="a" aria-busy="true" aria-label="Loading"><thead><tr><th>Name</th></tr></thead>
    <tbody><tr><td>&nbsp;</td></tr></tbody></table>
    <table class="sheen-table" id="b"><tbody inert><tr><td>Marina</td></tr></tbody></table>
    <table class="sheen-table" id="c"><tbody><tr><td>Deira</td></tr></tbody></table>`);
  const tick = () => new Promise((r) => w.setTimeout(r, 0));
  const [a, b, c] = ['a', 'b', 'c'].map((id) => w.document.getElementById(id));
  const status = () => w.document.querySelector('[data-sheen-busy-status]');
  // on load: the busy table's rows are inert, its head is not, and one polite line says its name
  assert.equal(a.tBodies[0].hasAttribute('inert'), true);
  assert.equal(a.tHead.hasAttribute('inert'), false);
  assert.equal(status().getAttribute('role'), 'status');
  assert.ok(status().classList.contains('sheen-visually-hidden'));
  assert.equal(status().textContent, 'Loading');
  // a table that loads again (rows on screen) goes the same way, and a second busy table adds no second line
  c.setAttribute('aria-busy', 'true');
  await tick();
  assert.equal(c.tBodies[0].hasAttribute('inert'), true);
  assert.equal(w.document.querySelectorAll('[data-sheen-busy-status]').length, 1);
  assert.equal(status().textContent, 'Loading');
  // the answer comes: the rows are back, and the line empties once no table is busy
  a.removeAttribute('aria-busy');
  await tick();
  assert.equal(a.tBodies[0].hasAttribute('inert'), false);
  assert.equal(status().textContent, '', 'c has no name of its own to say');
  c.setAttribute('aria-busy', 'false');
  await tick();
  assert.equal(c.tBodies[0].hasAttribute('inert'), false);
  // a tbody the page made inert itself stays as the page left it
  b.setAttribute('aria-busy', 'true');
  await tick();
  b.removeAttribute('aria-busy');
  await tick();
  assert.equal(b.tBodies[0].hasAttribute('inert'), true);
  // rows added to a busy table later (a page that draws its placeholder rows after the table) are inert too
  a.setAttribute('aria-busy', 'true');
  a.appendChild(w.document.createElement('tbody'));
  await tick();
  assert.deepEqual([...a.tBodies].map((t) => t.hasAttribute('inert')), [true, true]);
  assert.equal(status().textContent, 'Loading');
});

test('a moon glyph for the dark theme, drawn as the stroke icons are', () => {
  const w = page('');
  assert.ok(w.sheenElements.glyphNames().includes('moon'));
  assert.ok(w.sheenElements.glyphNames().includes('sun'));
  const svg = w.sheenElements.glyph('moon', 18);
  assert.equal(svg.getAttribute('stroke-width'), '1.8');
  assert.equal(svg.getAttribute('aria-hidden'), 'true');
});

test('0.16.0: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.0');
  assert.equal(page('').sheenElements.version, '0.16.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.0<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.0\n/);
});
