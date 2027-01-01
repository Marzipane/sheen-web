// 0.17.1: an icon name the kit doesn't have costs a page its icon and nothing else, the names are a type, [hidden] hides
// every element, a search list keeps its rows' height, and a line with one point shows it. jsdom reads what the elements draw
// and the rules; the layout and the pictures are in tests/browser/kit-0.17.1.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { page, plain } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');

// ---- an icon name the kit doesn't have

// a page whose console is read: what the elements write to it, in order
function watched(html = '') {
  const w = page(''), said = [];
  w.console.error = (...words) => said.push(words.join(' '));
  w.document.body.innerHTML = html;
  return { w, said, el: (selector) => w.document.querySelector(selector), all: (selector) => [...w.document.querySelectorAll(selector)] };
}
const names = (said) => said.map((line) => /"([^"]*)"/.exec(line)?.[1]);

test('unknown glyph: a menu draws every entry, leaves the one icon out and keeps the others', () => {
  const { el, all, said } = watched('<sheen-menu-button label="Actions"></sheen-menu-button>');
  el('sheen-menu-button').items = [
    { id: 'open', label: 'Open', glyph: 'eye' },
    { id: 'client', label: 'Open the client', glyph: 'no-such-person', hint: 'In a new tab', shortcut: 'C' },
    { id: 'current', label: 'Current', glyph: 'no-such-mark', checked: true },
    { separator: true },
    { id: 'call', label: 'Call', glyph: 'phone' },
  ];
  assert.deepEqual(all('.sheen-menu-words>span').map((s) => s.textContent), ['Open', 'Open the client', 'Current', 'Call']);
  const icons = all('.sheen-menu-item').map((row) => row.querySelectorAll(':scope>.sheen-glyph:not(.sheen-menu-check)').length);
  assert.deepEqual(icons, [1, 0, 0, 1]);
  assert.equal(el('[data-id="client"] .sheen-menu-hint').textContent, 'In a new tab');
  assert.equal(el('[data-id="client"] .sheen-kbd').textContent, 'C');
  assert.ok(el('[data-id="current"] .sheen-menu-check'), 'the current choice keeps its check');
  assert.deepEqual(names(said), ['no-such-person', 'no-such-mark']);
});

test('unknown glyph: the console gets each name once, however often and wherever it is drawn', () => {
  const { w, el, said } = watched('<sheen-menu-button label="One"></sheen-menu-button><sheen-glyph name="no-such-icon"></sheen-glyph>');
  const menu = el('sheen-menu-button');
  for (let i = 0; i < 3; i += 1) menu.items = [{ id: 'a', label: 'A', glyph: 'no-such-icon' }, { id: 'b', label: 'B', glyph: 'no-such-icon' }];
  el('sheen-glyph').setAttribute('size', '30');
  w.document.body.append(el('sheen-glyph').cloneNode());
  assert.deepEqual(names(said), ['no-such-icon']);
  menu.items = [{ id: 'a', label: 'A', glyph: 'another-one' }];
  assert.deepEqual(names(said), ['no-such-icon', 'another-one'], 'another name is said too');
});

test('unknown glyph: a menu button keeps its name, its look and its menu, with or without words on it', () => {
  const { el, said } = watched(`<sheen-menu-button id="icon" label="More actions" glyph="no-such-dots"></sheen-menu-button>
    <sheen-menu-button id="words" label="Views" icon="no-such-star" chevron variant="control"></sheen-menu-button>`);
  const icon = el('#icon>button'), words = el('#words>button');
  assert.equal(icon.getAttribute('aria-label'), 'More actions');
  assert.equal(icon.className, 'sheen-icon-button');
  assert.equal(icon.textContent, '');
  assert.equal(icon.children.length, 1, "the icon's place, so the button stands in line with its neighbours");
  assert.equal(icon.firstElementChild.childNodes.length, 0, 'with nothing drawn in it');
  assert.equal(words.textContent, 'Views');
  assert.equal(words.getAttribute('aria-label'), 'Views');
  assert.deepEqual([...words.children].map((c) => c.localName), ['span', 'svg'], 'the words and the chevron');
  for (const id of ['#icon', '#words']) {
    el(id).items = [{ id: 'a', label: 'A' }];
    el(id + '>button').click();
    assert.equal(el(id + ' .sheen-menu').hidden, false, id);
  }
  assert.deepEqual(names(said), ['no-such-dots', 'no-such-star']);
  // a name the kit has, set later, is drawn
  el('#icon').setAttribute('glyph', 'more');
  assert.equal(icon.children.length, 1);
  assert.ok(icon.firstElementChild.childNodes.length > 0);
});

test('unknown glyph: <sheen-glyph> draws nothing, drops the icon it had and keeps its label for screen readers', () => {
  const { w, all, said } = watched(`<button class="sheen-icon-button" aria-label="Print"><sheen-glyph name="no-such-printer"></sheen-glyph></button>
    <button class="sheen-chip"><sheen-glyph name="no-such-chip"></sheen-glyph> Late</button><sheen-glyph name="play" label="Play"></sheen-glyph>`);
  const [button, chip, labelled] = all('sheen-glyph');
  assert.equal(button.childNodes.length, 0);
  assert.equal(chip.childNodes.length, 0);
  assert.equal(chip.parentElement.textContent, ' Late');
  labelled.setAttribute('name', 'no-such-play');
  assert.equal(labelled.querySelector('svg'), null, 'the icon of the name before is gone');
  const words = labelled.firstElementChild;
  assert.equal(words.getAttribute('role'), 'img');
  assert.equal(words.getAttribute('aria-label'), 'Play');
  assert.ok(words.classList.contains('sheen-visually-hidden'));
  labelled.setAttribute('name', 'pause');
  assert.ok(labelled.innerHTML.includes(w.sheenElements.glyph('pause').innerHTML), 'a name it has is drawn again');
  assert.equal(labelled.childNodes.length, 1);
  assert.deepEqual(names(said), ['no-such-printer', 'no-such-chip', 'no-such-play']);
});

test('unknown glyph: the palette, a toast, an avatar, a drop zone and a node graph draw everything but the icon', () => {
  const { w, el, all, said } = watched(`<sheen-command-palette label="Commands"></sheen-command-palette><sheen-toaster close-label="Close"></sheen-toaster>
    <sheen-avatar name="Ann Lee" glyph="no-such-face"></sheen-avatar><sheen-drop-zone label="Drop a file" glyph="no-such-tray"></sheen-drop-zone><sheen-node-graph></sheen-node-graph>`);
  el('sheen-command-palette').items = [{ id: 'a', label: 'First', glyph: 'no-such-row', hint: 'Under it' }, { id: 'b', label: 'Second', glyph: 'eye' }, { id: 'c', label: 'Third' }];
  const rows = all('.sheen-cmd-row');
  assert.deepEqual(rows.map((r) => r.querySelector('.sheen-cmd-label>span').textContent), ['First', 'Second', 'Third']);
  assert.ok(rows[0].querySelector('.sheen-cmd-dot') && rows[2].querySelector('.sheen-cmd-dot'), 'the room of an icon, as in a row without one');
  assert.ok(rows[1].querySelector('.sheen-glyph'));
  w.sheenElements.toast({ title: 'Saved', message: 'All of it', glyph: 'no-such-tick', timeout: 0 });
  assert.equal(el('.sheen-toast-text').textContent, 'SavedAll of it');
  assert.ok(el('.sheen-toast>.sheen-toast-dot'), "the tone's dot, as in a toast without an icon");
  assert.equal(el('sheen-avatar').textContent, 'AL');
  assert.equal(el('.sheen-drop-label').textContent, 'Drop a file');
  assert.equal(el('sheen-drop-zone svg'), null);
  assert.ok(el('sheen-drop-zone input[type="file"]'));
  el('sheen-node-graph').nodes = [{ id: 'n1', label: 'Start', glyph: 'no-such-node' }, { id: 'n2', label: 'End', glyph: 'eye' }];
  assert.deepEqual(all('.sheen-graph-node b').map((b) => b.textContent), ['Start', 'End']);
  assert.deepEqual(names(said).sort(), ['no-such-face', 'no-such-node', 'no-such-row', 'no-such-tick', 'no-such-tray']);
});

test('unknown glyph: a word every object has is no icon name either; sheenElements.glyph() still throws', () => {
  const { w, el, all, said } = watched('<sheen-glyph name="constructor"></sheen-glyph><sheen-menu-button label="Actions"></sheen-menu-button>');
  el('sheen-menu-button').items = [{ id: 'a', label: 'A', glyph: 'toString' }, { id: 'b', label: 'B', glyph: '__proto__' }];
  assert.equal(el('sheen-glyph').childNodes.length, 0);
  assert.deepEqual(all('.sheen-menu-item').map((r) => r.textContent), ['A', 'B']);
  assert.deepEqual(names(said), ['constructor', 'toString', '__proto__']);
  // a script that asks for an icon itself learns of a wrong name at once, as before
  for (const name of ['nope', 'constructor', '__proto__']) assert.throws(() => w.sheenElements.glyph(name), /Unknown sheen glyph/, name);
});

test('GlyphName: the type names each icon the elements have and no other', () => {
  const types = read('dist/sheen-elements.d.ts');
  const union = /^export type GlyphName =\n((?: {2}\| '[a-z0-9-]+'\n)+) {2}\| '[a-z0-9-]+';\n$/m.exec(types);
  assert.ok(union, 'a union of names and nothing wider');
  assert.deepEqual([...union[0].matchAll(/'([^']+)'/g)].map((m) => m[1]), plain(page('').sheenElements.glyphNames()));
  // a page that declares window.sheenElements itself keeps its own types
  assert.doesNotMatch(types, /declare global|interface Window/);
});

// ---- the hidden attribute

test('hidden: one rule names every element the kit defines, over any display their own rules set', () => {
  const tags = readdirSync(new URL('../../src/elements/', import.meta.url))
    .flatMap((f) => [...read('src/elements/' + f).matchAll(/\bdefine\('(sheen-[a-z-]+)'/g)].map((m) => m[1])).sort();
  const rule = [...flat(read('dist/sheen.css')).matchAll(/:where\((sheen-[a-z,-]+)\)\[hidden\]\{display:none!important\}/g)].map((m) => m[1].split(','));
  assert.equal(rule.length, 1, 'one rule');
  assert.deepEqual([...rule[0]].sort(), tags);
});

// ---- a line with one point

test('chart: a line draws a mark at a point that stands alone, for a line of one and between gaps, and at no other', () => {
  const draw = (html, points) => {
    const w = page(`<sheen-chart ${html} label="Revenue by week" height="160"></sheen-chart>`), c = w.document.querySelector('sheen-chart');
    c.points = points;
    return { c, marks: [...c.querySelectorAll('.sheen-chart-point')] };
  };
  const one = draw('kind="line" unit="%"', [{ label: 'W1', value: 91 }]);
  assert.equal(one.marks.length, 1);
  const [mark] = one.marks, words = one.c.querySelector('.sheen-chart-value');
  assert.equal(mark.style.getPropertyValue('--sheen-chart-x'), '50.00%');
  // the mark stands where the line's path puts the point
  const [x, y] = one.c.querySelector('.sheen-chart-line').getAttribute('d').slice(2).split(' ').map(Number);
  assert.equal(x, 300);
  assert.equal(parseFloat(mark.style.top), Number(y.toFixed(1)));
  assert.equal(words.textContent, '91%');
  assert.ok(words.classList.contains('sheen-chart-over-point'), 'its words make room for it');
  assert.ok(mark.closest('[aria-hidden="true"]'), 'screen readers read the table');
  const value = (v, i) => ({ label: 'W' + (i + 1), value: v });
  const gaps = draw('kind="line"', [4, null, 5, 6, null, 0].map(value));
  assert.deepEqual(gaps.marks.map((m) => m.style.getPropertyValue('--sheen-chart-x')), ['8.33%', '91.67%'], 'the first and the last stand alone');
  assert.equal(parseFloat(gaps.marks[1].style.top), 160 - 18, 'a 0 on the axis');
  assert.deepEqual([...gaps.c.querySelectorAll('.sheen-chart-value')].map((v) => v.classList.contains('sheen-chart-over-point')), [true, false, false, true]);
  assert.equal(draw('kind="line"', [4, 5, 6].map(value)).marks.length, 0, 'a line needs none');
  assert.equal(draw('', [value(4, 0)]).marks.length, 0, 'a bar needs none');
  assert.equal(draw('kind="line"', [value(null, 0)]).marks.length, 0, 'no value, no mark');
});

test('chart: the mark takes its size from a token and its colour from the line', () => {
  const css = flat(read('dist/sheen.css'));
  assert.equal(JSON.parse(read('tokens/tokens.json')).size.chartPoint, 8);
  for (const rule of ['--sheen-size-chart-point:8px', '.sheen-chart-point{inline-size:var(--sheen-size-chart-point);block-size:var(--sheen-size-chart-point);',
    '.sheen-chart-over-point{margin-block-start:calc(var(--sheen-size-chart-point) / -2)}']) assert.ok(css.includes(rule), rule);
  assert.match(css, /\.sheen-chart-point\{[^}]*background:var\(--sheen-accent\)\}/);
  // forced colours paint a box's background over, so the mark keeps a system colour as the bars do
  assert.match(css, /@media \(forced-colors:active\)\{[^@]*\.sheen-chart-point\{forced-color-adjust:none;background:CanvasText\}/);
  assert.ok(read('README.md').includes('`--sheen-size-chart-point`'));
});

// ---- the release

test('0.17.1: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.17.1');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.17.1');
  assert.equal(page('').sheenElements.version, '0.17.1');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.17\.1<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.17\.1\n/);
});
