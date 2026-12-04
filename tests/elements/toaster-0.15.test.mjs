// 0.15.0 a top toaster beside an open side panel. The panel's 440 and 400px become size tokens. While a panel is open,
// a top toaster sits at its start edge: the panel's token plus the toaster's own end gap, the wider panel when two are
// open, and back on the end edge when the last one closes. CSS only, keyed on the panel's hidden attribute.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const tokens = JSON.parse(read('tokens/tokens.json'));
const root = css.match(/:root\{[^}]*\}/)[0];
const has = (rule) => assert.ok(css.includes(rule), rule);
const at = (rule) => {
  const i = css.indexOf(rule);
  assert.ok(i >= 0, rule);
  return i;
};

// the rules of 25-toaster-beside.css, as { selector, prop, value }
const rules = flat(read('src/css/25-toaster-beside.css')).trim().split('}').filter(Boolean).map((r) => {
  const [selector, decl] = r.split('{');
  const i = decl.indexOf(':');
  return { selector: selector.trim(), prop: decl.slice(0, i), value: decl.slice(i + 1) };
});
const sizes = rules.filter((r) => r.prop.startsWith('--sheen-toaster-beside-'));
const place = rules.find((r) => r.prop === 'inset-inline-end');
const px = (name) => tokens.size[name.replace('--sheen-size-', '').replace(/-([a-z])/g, (_, c) => c.toUpperCase())];

// A panel's width as its class rules give it: sheen-large over sheen-wide over sheen-small over the default, the order
// the 0.8 and 0.14 tests pin.
const width = (p) => p.classList.contains('sheen-large') ? tokens.size.panelLarge
  : p.classList.contains('sheen-wide') ? tokens.size.panelWide
    : p.classList.contains('sheen-small') ? tokens.size.panelSmall : tokens.size.panel;
// What the rules give a toaster: the widest size property that matches (max() in the placement rule), and whether the
// placement rule applies at all.
const beside = (t) => Math.max(0, ...sizes.filter((r) => t.matches(r.selector)).map((r) => px(r.value.slice(4, -1))));
const placed = (t) => t.matches(place.selector);

// The placement value worked out for a window width, the toaster's custom properties and the open panel's size.
function inlineEnd(vw, vars) {
  let e = place.value;
  for (let last; last !== e;) {
    last = e;
    e = e.replace(/var\((--[a-z-]+)(?:,([^()]*))?\)/, (_, name, fallback) => (name in vars ? vars[name] : fallback));
  }
  e = e.replace(/100vw/g, String(vw)).replace(/(\d)px/g, '$1').replace(/calc\(/g, '(').replace(/\b(min|max)\(/g, 'Math.$1(');
  return Function(`return ${e}`)();
}

const PANELS = `
  <sheen-side-panel id="default" label="A"></sheen-side-panel>
  <sheen-side-panel id="small" class="sheen-small" label="B"></sheen-side-panel>
  <sheen-side-panel id="wide" class="sheen-wide" label="C"></sheen-side-panel>
  <sheen-side-panel id="small-wide" class="sheen-small sheen-wide" label="D"></sheen-side-panel>
  <sheen-side-panel id="large" class="sheen-large sheen-small" label="E"></sheen-side-panel>
  <sheen-toaster position="top" close-label="Close"></sheen-toaster>
  <sheen-toaster id="low" close-label="Close"></sheen-toaster>`;

test('tokens: the default panel 440px and the small one 400px, each set once on :root', () => {
  assert.equal(tokens.size.panel, 440);
  assert.equal(tokens.size.panelSmall, 400);
  for (const [name, value] of [['--sheen-size-panel', 440], ['--sheen-size-panel-small', 400]]) {
    assert.ok(root.includes(`${name}:${value}px;`), name);
    assert.equal(css.split(name + ':').length - 1, 1, `${name} is set once`);
  }
  assert.equal(tokens.size.panelWide, tokens.size.panel, 'the wide panel is the default width with the dense content');
});

test('side panel: its width and its small size read the tokens; no 440 or 400 is left in its rules', () => {
  has('sheen-side-panel.sheen-glass{position:fixed;inset-block:0;inset-inline-end:0;z-index:900;display:flex;flex-direction:column;inline-size:min(var(--sheen-panel-size,var(--sheen-size-panel)),100vw);padding:16px;overflow:auto}');
  has(':where(sheen-side-panel.sheen-small){--sheen-panel-size:var(--sheen-size-panel-small)}');
  const panelRules = css.split('}').filter((r) => /sheen-side-panel[^{]*\{/.test(r) && !r.split('{')[0].includes('sheen-toaster'));
  assert.ok(panelRules.length > 10);
  for (const r of panelRules) assert.doesNotMatch(r, /\b(440|400)px/, r);
});

test('toaster beside: one size rule per panel size from its token, then the placement, after the top toaster’s own rule', () => {
  assert.deepEqual(sizes.map((r) => [r.prop, r.value]), [
    ['--sheen-toaster-beside-small', 'var(--sheen-size-panel-small)'],
    ['--sheen-toaster-beside-default', 'var(--sheen-size-panel)'],
    ['--sheen-toaster-beside-wide', 'var(--sheen-size-panel-wide)'],
    ['--sheen-toaster-beside-large', 'var(--sheen-size-panel-large)'],
  ]);
  assert.equal(rules.length, 5);
  assert.equal(place.selector, ':where(:root:has(sheen-side-panel.sheen-glass:not([hidden]))) sheen-toaster[position="top"]');
  assert.equal(place.value, 'min(calc(max(var(--sheen-toaster-beside-small,0px),var(--sheen-toaster-beside-default,0px),var(--sheen-toaster-beside-wide,0px),var(--sheen-toaster-beside-large,0px)) + var(--sheen-toaster-end,20px)),max(var(--sheen-space-l),calc(100vw - var(--sheen-toaster-size,400px) - var(--sheen-space-l))))');
  // the :has part sits in :where, so every rule has the toaster's own specificity and comes after its rule in dist
  const own = at('sheen-toaster[position="top"]{inset-block:var(--sheen-toaster-top,20px) auto;inset-inline-end:var(--sheen-toaster-end,20px);');
  for (const r of rules) {
    assert.match(r.selector, /^:where\(:root:has\(sheen-side-panel\.sheen-glass[^)]*\)\)\) sheen-toaster\[position="top"\]$/);
    assert.ok(at(`${r.selector}{${r.prop}:${r.value}}`) > own, r.prop);
  }
  // logical sides only, and no switch on the toaster or the page
  assert.doesNotMatch(read('src/css/25-toaster-beside.css').replace(/\/\*[\s\S]*?\*\//g, ''), /\b(left|right)\b|\[dir|sheen-toaster\[(?!position="top"\])|sheen-toaster\./);
});

test('toaster beside: with any set of panels open, the top toaster takes the widest; closed, it is back on its end edge', () => {
  for (const dir of ['ltr', 'rtl']) {
    const w = page(PANELS, dir);
    const d = w.document, top = d.querySelector('sheen-toaster[position="top"]'), low = d.getElementById('low');
    const panels = [...d.querySelectorAll('sheen-side-panel')];
    const before = top.getAttributeNames().map((n) => n + '=' + top.getAttribute(n)).join(' ') + ' ' + top.className;
    assert.equal(placed(top), false, 'nothing open: the end edge');
    for (let set = 1; set < 1 << panels.length; set++) {
      const open = panels.filter((_, i) => set & (1 << i));
      panels.forEach((p) => (open.includes(p) ? p.open() : p.close()));
      const names = open.map((p) => p.id).join('+') + ' ' + dir;
      assert.equal(placed(top), true, names);
      assert.equal(beside(top), Math.max(...open.map(width)), names);
      assert.equal(placed(low) || sizes.some((r) => low.matches(r.selector)), false, 'the toaster at the bottom stays put');
    }
    panels.forEach((p) => p.close());
    assert.equal(placed(top), false, 'all closed: back on the end edge');
    assert.equal(beside(top), 0);
    const after = top.getAttributeNames().map((n) => n + '=' + top.getAttribute(n)).join(' ') + ' ' + top.className;
    assert.equal(after, before, 'the panels set nothing on the toaster');
  }
});

test('toaster beside: Esc and the hidden attribute move it the same as open() and close()', () => {
  const w = page(PANELS);
  const d = w.document, top = d.querySelector('sheen-toaster[position="top"]'), small = d.getElementById('small');
  small.open();
  assert.equal(beside(top), tokens.size.panelSmall);
  small.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  assert.equal(small.hidden, true);
  assert.equal(placed(top), false);
  d.getElementById('large').hidden = false;
  assert.equal(beside(top), tokens.size.panelLarge);
  d.getElementById('large').hidden = true;
  assert.equal(placed(top), false);
});

test('toaster beside: the toast ends the end gap before the panel where it fits, and stays whole in the window where not', () => {
  const end = 24, size = 400, l = tokens.space.l;
  for (const vw of [2560, 1920, 1440, 1280, 1024, 900, 600, 360, 320]) {
    for (const panel of [tokens.size.panelSmall, tokens.size.panel, tokens.size.panelWide, tokens.size.panelLarge]) {
      const off = inlineEnd(vw, { '--sheen-toaster-beside-large': panel + 'px', '--sheen-toaster-end': end + 'px', '--sheen-toaster-size': size + 'px', '--sheen-space-l': l + 'px' });
      const toast = Math.min(size, vw - 32);
      const name = `${vw} wide, ${panel}px panel`;
      if (vw >= panel + end + size + l) assert.equal(off, panel + end, `${name}: beside the panel`);
      else {
        assert.ok(off < panel + end, `${name}: no room, so it slides toward the start edge`);
        assert.ok(vw - off - toast >= l, `${name}: ${l}px or more from the start edge`);
      }
      assert.ok(off >= l && off + toast <= vw, `${name}: inside the window`);
    }
  }
  // without the app's properties: the kit's own 20px gap and 400px toast
  assert.equal(inlineEnd(1440, { '--sheen-toaster-beside-default': '440px', '--sheen-space-l': l + 'px' }), 460);
});

test('0.15.0: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.15.0');
  assert.equal(page('').sheenElements.version, '0.15.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.15\.0<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.15\.0\n/);
});
