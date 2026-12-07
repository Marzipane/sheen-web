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

const BARS = ':is(.sheen-skeleton,.sheen-skeleton-line,.sheen-skeleton-block,.sheen-skeleton-circle)';
const CELL_BAR = '.sheen-table[aria-busy="true"] td:not(.sheen-pin-end,:has(>input))::after';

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

test('the shimmer: bars in the shimmer colour, one band fixed to the window that sweeps from the start edge, every sweep token', () => {
  const paint = decls(BARS + ',' + CELL_BAR);
  for (const d of ['--sheen-shimmer-angle:100deg', 'background-color:var(--sheen-shimmer)',
    'background-image:linear-gradient(var(--sheen-shimmer-angle),transparent 35%,var(--sheen-shimmer-highlight) 50%,transparent 65%)',
    'background-size:100vw 100vh', 'background-repeat:no-repeat', 'background-attachment:fixed',
    'animation:sheen-shimmer var(--sheen-time-shimmer) linear infinite']) assert.ok(paint.includes(d), d);
  has('@keyframes sheen-shimmer{from{background-position:-100vw 0}to{background-position:100vw 0}}');
  // Arabic: the band leans the other way and sweeps from the right
  // (the normalizer drops the space before ":is("; the stylesheet keeps the descendant combinator)
  has('[dir="rtl"]' + BARS + ',[dir="rtl"] ' + CELL_BAR + '{--sheen-shimmer-angle:260deg;animation-direction:reverse}');
  // less motion: no band, no sweep; the bars stay in the shimmer colour
  has('@media (prefers-reduced-motion:reduce){' + BARS + ',' + CELL_BAR + '{background-image:none;animation:none}}');
  // the old shimmer (a 1.4s gradient between the track and the muted surface) is gone
  assert.ok(!css.includes('animation:sheen-shimmer 1.4s'));
  assert.ok(!css.includes('background-position:-200% 0'));
});

test('a .sheen-skeleton that holds lines, blocks or circles is their frame and paints nothing', () => {
  has('.sheen-skeleton:has(>:is(.sheen-skeleton-line,.sheen-skeleton-block,.sheen-skeleton-circle)){background:none;border-radius:0;animation:none}');
  // the frame rule comes after the paint, and outranks it: two classes against one
  assert.ok(css.indexOf('.sheen-skeleton:has(') > css.indexOf(BARS + ',' + CELL_BAR + '{'));
  // the corners stay where they were: 12px for a block, round ends for a line from the bar height
  has('.sheen-skeleton{border-radius:12px}');
  has('.sheen-skeleton-line{block-size:var(--sheen-size-skeleton-line);border-radius:calc(var(--sheen-size-skeleton-line) / 2);margin-block:6px}');
});

test('a busy table: the head stays, each cell hides its words and draws one bar of a varied width; ticks and the end menu cell stay as they are', () => {
  has('.sheen-table[aria-busy="true"] td{color:transparent}');
  has('.sheen-table[aria-busy="true"] td>:not(input){visibility:hidden}');
  has('.sheen-table[aria-busy="true"] td:not(.sheen-pin-end,:has(>input)){position:relative}');
  // a tick's box on the bars' line: the wrapping table's top alignment (three classes) gives way to a four-class rule
  has('.sheen-table.sheen-small.sheen-wrap td{max-inline-size:none;vertical-align:top;');
  has('.sheen-table[aria-busy="true"] td,.sheen-table.sheen-small.sheen-wrap[aria-busy="true"] td{vertical-align:middle}');
  const bar = decls(CELL_BAR);
  for (const d of ['content:""', 'position:absolute', 'inset-inline-start:var(--sheen-cell-padding-inline)', 'inset-block:0',
    'margin-block:auto', 'inline-size:var(--sheen-skeleton-share)', 'max-inline-size:calc(100% - 2 * var(--sheen-cell-padding-inline))',
    'block-size:var(--sheen-size-skeleton-line)', 'border-radius:calc(var(--sheen-size-skeleton-line) / 2)']) assert.ok(bar.includes(d), d);
  // no transform on the bar: a transformed box loses its fixed background, and with it the shared band
  assert.ok(!/transform|translate/.test(bar));
  // no rule paints a cell of the head any more
  assert.ok(!/\.sheen-table\[aria-busy="true"\][^{}]*\bth\b[^{}]*\{/.test(css));
  // four widths a row, other four on even rows: no two neighbours share one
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
});

test('the bar starts where the words start: --sheen-cell-padding-inline repeats each table size\'s cell padding', () => {
  // the start padding of the plain, small and tight cells, as their own rules give it
  assert.match(css, /\.sheen-table td\{padding:10px;/);
  assert.match(css, /\.sheen-table\.sheen-small td\{padding:10px 14px;/);
  has('.sheen-table.sheen-small.sheen-tight:is(th,td):where(:not(.sheen-pin-end,:has(>.sheen-sort-button))){padding-inline:var(--sheen-size-table-tight-padding)}');
  has('.sheen-table{--sheen-cell-padding-inline:10px}');
  has('.sheen-table.sheen-small{--sheen-cell-padding-inline:14px}');
  has('.sheen-table.sheen-small.sheen-tight{--sheen-cell-padding-inline:var(--sheen-size-table-tight-padding)}');
});

test('a busy table in a page: the head keeps its words, a tick cell keeps its box and draws no bar', () => {
  const w = page(`<table class="sheen-table sheen-small" aria-busy="true"><thead><tr><th><input type="checkbox"></th><th>Name</th>
    <th>Status</th><th class="sheen-pin-end"></th></tr></thead><tbody><tr><td><input type="checkbox"></td><td>&nbsp;<br>&nbsp;</td>
    <td>&nbsp;<br>&nbsp;</td><td class="sheen-pin-end"></td></tr></tbody></table>`);
  const cells = [...w.document.querySelectorAll('tbody td')];
  const barred = cells.map((c) => c.matches('.sheen-table[aria-busy="true"] td:not(.sheen-pin-end)') && !c.querySelector(':scope > input'));
  assert.deepEqual(barred, [false, true, true, false]);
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
  // a K typed on another key's place (a Dvorak layout's K) is that other key
  assert.equal(press(w, body, { key: 'k', code: 'KeyV', ctrlKey: true }).defaultPrevented, false);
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
  assert.equal(go.getAttribute('aria-keyshortcuts'), 'G+B');
  assert.deepEqual([...go.lastElementChild.querySelectorAll('kbd')].map((k) => k.textContent), ['G', 'B']);
  assert.ok(go.lastElementChild.matches('.sheen-keys.sheen-plus'));
  assert.equal(plain.outerHTML.includes('sheen-menu-words'), false, 'a plain item is its label alone, as before');
  has('.sheen-menu-item>.sheen-keys{flex:none;margin-inline-start:auto}');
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
