// 0.14.0 the parts app pages built by hand until now: a square avatar, breakpoint tokens and columns that fold, a table
// width token, a large side panel, a bubble's time, a danger toast with a Retry button, a spinner, a menu note that keeps
// an item one line tall, an alert's words, a tab that isn't there yet, where a dialog sits, and a second line.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const raw = read('dist/sheen.css');
const css = flat(raw);
const tokens = JSON.parse(read('tokens/tokens.json'));
const root = css.match(/:root\{[^}]*\}/)[0];
const has = (rule) => assert.ok(css.includes(rule), rule);
const at = (rule) => {
  const i = css.indexOf(rule);
  assert.ok(i >= 0, rule);
  return i;
};
const doc = (html) => new JSDOM(`<!doctype html><html><body>${html}</body></html>`).window.document;

// WCAG contrast, as avatar-0.8.test.mjs: white on a fill
function hex(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); }
function luminance(c) { const f = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); const [r, g, b] = c.map(f); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function contrast(a, b) { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }

test('tokens: every new size is a token on :root, set once', () => {
  const want = {
    radius: { avatarXs: 5, avatarS: 8, avatarM: 10 },
    width: { table: 960 },
    breakpoint: { narrow: 760, medium: 960 },
    size: { panelLarge: 880, msgTime: 11, spinner: 16, spinnerStroke: 2, toastEdge: 1.5, alertTitle: 15, alertText: 13, alertNote: 12.5, alertTitleSmall: 14 },
  };
  for (const [group, set] of Object.entries(want)) {
    for (const [k, v] of Object.entries(set)) {
      assert.equal(tokens[group][k], v, `${group}.${k}`);
      const name = `--sheen-${group}-${k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}`;
      assert.ok(root.includes(`${name}:${v}px;`), name);
      assert.equal(css.split(name + ':').length - 1, 1, `${name} is set once`);
    }
  }
  // two web-only groups in their own units: the room above a top dialog (vh) and a spinner's turn (ms); motion stays Flutter's
  for (const [name, value] of [['--sheen-place-dialog-top', '14vh'], ['--sheen-time-spinner-turn', '800ms']]) {
    assert.ok(root.includes(`${name}:${value};`), name);
    assert.equal(css.split(name + ':').length - 1, 1, `${name} is set once`);
  }
  assert.equal(tokens.place.dialogTop, 14);
  assert.equal(tokens.time.spinnerTurn, 800);
  assert.equal(tokens.motion.durationsMs.spinnerTurn, undefined, 'not in the motion group, which CI compares with Flutter sheen');
  // the table width is the one the list pages wrote as readable * 4 / 3
  assert.equal(tokens.width.table, tokens.width.readable * 4 / 3);
});

test('breakpoints: every media and container query in dist reads a number, the src queries at 760 name the token', () => {
  assert.doesNotMatch(css, /@(media|container)[^{]*var\(/, 'no custom property is left in a query');
  const src = readdirSync(new URL('../../src/css/', import.meta.url)).map((f) => read('src/css/' + f)).join('\n');
  assert.doesNotMatch(src, /@(media|container)[^{]*\b760px/, 'no 760 in a query of src/css: they name --sheen-breakpoint-narrow');
  const named = src.match(/@(?:media|container)[^{]*var\(--sheen-breakpoint-narrow\)/g).length;
  assert.ok(named >= 6, `${named} queries name the narrow breakpoint`);
  assert.equal(css.match(/@(?:media|container) \(max-width:760px\)/g).length, named, 'each one is 760px in dist');
  assert.equal(css.match(/@media \(max-width:960px\)/g).length, 1, 'the medium breakpoint, for .sheen-fold-medium');
});

test('fold: the page gives its columns and what they fold to; one column without them', () => {
  has('.sheen-fold{display:grid;grid-template-columns:var(--sheen-fold-cols,minmax(0,1fr))}');
  const medium = at('@media (max-width:960px){.sheen-fold.sheen-fold-medium{grid-template-columns:var(--sheen-fold-to,minmax(0,1fr))}}');
  const narrow = at('@media (max-width:760px){.sheen-fold{grid-template-columns:var(--sheen-fold-to,minmax(0,1fr))}}');
  assert.ok(at('.sheen-fold{display:grid') < medium && medium < narrow, 'the wide columns first, then the medium and the narrow fold');
});

test('table width: a token, no rule of its own', () => {
  assert.ok(root.includes('--sheen-width-table:960px;'));
  assert.doesNotMatch(css.replace(root, ''), /--sheen-width-table:/);
});

test('square avatar: corners by size from the radius tokens, a flat fill on a tint, a white glyph of 60%', () => {
  has('.sheen-avatar[shape="square"]{border-radius:var(--sheen-radius-avatar-m)}');
  has('.sheen-avatar[shape="square"][size="s"]{border-radius:var(--sheen-radius-avatar-s)}');
  has('.sheen-avatar[shape="square"][size="xs"]{border-radius:var(--sheen-radius-avatar-xs)}');
  has('.sheen-avatar[shape="square"][data-tint]{background:var(--sheen-avatar-fill)}');
  has('.sheen-avatar[shape="square"]>svg{inline-size:60%;block-size:60%}');
  has('.sheen-avatar[data-tint]>svg{color:var(--sheen-on-accent)}');
  has('.sheen-avatar[data-tint="accent"]{--sheen-avatar-fill:var(--sheen-accent)}');
  // after the circle's rules, so the square wins where both match
  assert.ok(at('.sheen-avatar[shape="square"][data-tint]{') > at('.sheen-avatar[data-tint]{background:linear-gradient'));
  assert.ok(at('.sheen-avatar[shape="square"]>svg{') > at('.sheen-avatar>svg{'));
  const d = doc(`<span class="sheen-avatar" shape="square" size="s" data-tint="green" id="tile"><svg></svg></span>
    <span class="sheen-avatar" size="s" id="round"></span>`);
  assert.equal(d.getElementById('tile').matches('.sheen-avatar[shape="square"][size="s"]'), true, 'the class on any box takes it');
  assert.equal(d.getElementById('round').matches('.sheen-avatar[shape="square"]'), false, 'a circle stays a circle');
});

test('square avatar: white on the accent fill keeps 4.5:1 in light and dark', () => {
  for (const theme of ['light', 'dark']) {
    const t = tokens.color[theme];
    const ratio = contrast(hex(t.onAccent), hex(t.accent));
    assert.ok(ratio >= 4.5, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test('<sheen-avatar glyph tint>: the glyph in place of the initials, the tint in place of the hash', () => {
  const w = page(`<sheen-avatar id="a" shape="square" size="s" glyph="phone" tint="green" name="Maria Santos"></sheen-avatar>
    <sheen-avatar id="b" glyph="phone" tint="accent"></sheen-avatar>
    <sheen-avatar id="c" name="Maria Santos" tint="nope" glyph="nope"></sheen-avatar>
    <sheen-avatar id="d" glyph="phone"></sheen-avatar>`);
  const a = w.document.getElementById('a'), b = w.document.getElementById('b'), c = w.document.getElementById('c'), d = w.document.getElementById('d');
  assert.equal(a.getAttribute('data-tint'), 'green', 'tint wins over the name');
  assert.equal(a.querySelector('span'), null, 'no initials');
  assert.equal(a.querySelector('svg').innerHTML, w.sheenElements.glyph('phone').innerHTML, 'the phone glyph');
  assert.equal(a.getAttribute('aria-hidden'), 'true', 'decorative without a label');
  assert.equal(b.getAttribute('data-tint'), 'accent', 'a tint without a name');
  assert.equal(c.textContent, 'MS', 'an unknown glyph keeps the initials');
  assert.notEqual(c.getAttribute('data-tint'), 'nope', 'an unknown tint keeps the hash');
  assert.ok(w.sheenElements && c.getAttribute('data-tint'), 'the hash picks one');
  assert.equal(d.hasAttribute('data-tint'), false, 'no name and no tint: no fill');
  assert.equal(d.querySelector('svg').innerHTML, w.sheenElements.glyph('phone').innerHTML);
  // it follows later changes
  a.setAttribute('tint', 'red');
  a.removeAttribute('glyph');
  assert.equal(a.getAttribute('data-tint'), 'red');
  assert.equal(a.textContent, 'MS');
});

test('second line: block, secondary, the avatar note size; the avatar name keeps its own rule', () => {
  has('.sheen-subline{display:block;color:var(--sheen-text-secondary);font-size:var(--sheen-size-avatar-note-text)}');
  has('.sheen-avatar-name small{display:block;color:var(--sheen-text-secondary);font-size:var(--sheen-size-avatar-note-text)}');
});

test('large side panel: 880 from its token, at no specificity, after the wide one', () => {
  const large = at(':where(sheen-side-panel.sheen-large){--sheen-panel-size:var(--sheen-size-panel-large)}');
  assert.ok(large > at(':where(sheen-side-panel.sheen-wide){'));
  assert.equal(tokens.size.panelLarge, tokens.size.panelWide * 2);
  // the panel still caps it at the window's width
  has('inline-size:min(var(--sheen-panel-size,440px),100vw)');
});

test("bubble time: a small under the words, 11px at 70%; full white in a sent bubble", () => {
  has('.sheen-msg>small{display:block;margin-block-start:calc(var(--sheen-space-xs) / 2);font-size:var(--sheen-size-msg-time);opacity:.7}');
  assert.ok(at('.sheen-msg-user>small{opacity:1}') > at('.sheen-msg>small{'));
});

test('danger toast: an edge of 1.5px inside, the danger colour at 60%, on a layer the glass leaves free', () => {
  has('.sheen-toast.sheen-toast-danger{position:relative}');
  has('.sheen-toast.sheen-toast-danger::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 var(--sheen-size-toast-edge) color-mix(in srgb,var(--sheen-danger) 60%,transparent)}');
  // the glass draws its rim on ::after, so ::before is free; nothing else in the kit draws a toast's ::before
  assert.match(css, /\.sheen-glass::after/);
  assert.equal(css.match(/\.sheen-toast[^{},]*::before/g).length, 1);
});

test('toast at the top: a danger toast’s action is a small button, the other tones keep the link', () => {
  const w = page('<sheen-toaster position="top"></sheen-toaster><sheen-toaster id="low"></sheen-toaster>');
  const [top, low] = w.document.querySelectorAll('sheen-toaster');
  let retried = 0;
  top.show({ title: 'Couldn’t save', tone: 'danger', glyph: 'alert', action: { label: 'Retry', onClick: () => retried++ } });
  top.show({ title: 'Saved', tone: 'success', action: { label: 'Undo', onClick: () => {} } });
  low.show({ title: 'Couldn’t save', tone: 'danger', action: { label: 'Retry', onClick: () => {} } });
  const [bad, good] = top.querySelectorAll('.sheen-toast');
  const retry = bad.querySelector('button:not(.sheen-toast-close)');
  assert.equal(retry.className, 'sheen-button sheen-small');
  assert.equal(retry.textContent, 'Retry');
  assert.equal(bad.getAttribute('role'), 'alert');
  assert.equal(good.querySelector('button:not(.sheen-toast-close)').className, 'sheen-link-button');
  assert.equal(low.querySelector('.sheen-toast button:not(.sheen-toast-close)').className, 'sheen-button sheen-small', 'the toaster below as before');
  retry.click();
  assert.equal(retried, 1);
  assert.equal(top.querySelectorAll('.sheen-toast').length, 1, 'the action closes its toast');
});

test('spinner: 16px, a 2px ring in the words’ colour, open at its end; turning only for full motion', () => {
  has('.sheen-spinner{display:inline-block;flex:none;box-sizing:border-box;inline-size:var(--sheen-size-spinner);block-size:var(--sheen-size-spinner);border:var(--sheen-size-spinner-stroke) solid currentColor;border-inline-end-color:transparent;border-radius:50%}');
  has('@media (prefers-reduced-motion:no-preference){.sheen-spinner{animation:sheen-spinner var(--sheen-time-spinner-turn) linear infinite}}');
  has('@keyframes sheen-spinner{to{transform:rotate(360deg)}}');
  // a busy button shows progress, after the rule that gives a disabled one not-allowed
  assert.ok(at('.sheen-button[aria-busy="true"]{cursor:progress}') > at('.sheen-button[disabled],.sheen-button[aria-disabled="true"]{'));
  // the button's own gap is the mockups' 8px between the ring and the words
  assert.match(css, /\.sheen-button\{display:inline-flex;align-items:center;justify-content:center;gap:8px;/);
});

test('menu note: words at the end of the label’s line, the hint’s look; the item stays one line', () => {
  has('.sheen-menu-hint,.sheen-menu-note{font-size:11.5px;font-weight:500;color:var(--sheen-text-tertiary)}');
  has('.sheen-menu-note{flex:none;margin-inline-start:auto;white-space:nowrap}');
  const w = page('<sheen-menu-button class="sheen-small" label="More"></sheen-menu-button>');
  const m = w.document.querySelector('sheen-menu-button');
  const labels = ['Open', 'Refund', 'Resend receipt', 'Dispute', 'Void', 'Export', 'Copy reference'];
  m.items = labels.map((label, i) => (i === 0 ? { id: 'open', label } : { id: 'x' + i, label, disabled: true, note: 'Soon' }));
  const rows = [...m.querySelectorAll('[role="menuitem"]')];
  assert.equal(rows.length, 7);
  assert.equal(rows[0].textContent, 'Open', 'an item without one is its label alone');
  for (const row of rows.slice(1)) {
    assert.equal(row.querySelector('.sheen-menu-hint'), null, 'no second line');
    const note = row.querySelector('.sheen-menu-note');
    assert.equal(note.textContent, 'Soon');
    assert.equal(note.parentElement, row, 'beside the words, not under them');
    assert.equal(note.previousElementSibling.className, 'sheen-menu-words');
    assert.equal(row.getAttribute('aria-disabled'), 'true');
  }
  // a note and a shortcut: the note first, the key at the very end
  m.items = [{ id: 'a', label: 'Archive', note: 'Soon', shortcut: 'E' }];
  const row = m.querySelector('[role="menuitem"]');
  assert.deepEqual([...row.children].map((c) => c.className), ['sheen-menu-words', 'sheen-menu-note', 'sheen-kbd']);
});

test('alert words: a 15px title over 13px text and a secondary 12.5px note; the glyph in its tone; .sheen-center', () => {
  has('.sheen-alert-words{display:flex;flex-direction:column;flex:1;min-inline-size:0;font-size:var(--sheen-size-alert-text);line-height:1.3}');
  has('.sheen-alert-words>b{font-size:var(--sheen-size-alert-title)}');
  has('.sheen-alert-words>small{font-size:var(--sheen-size-alert-note);color:var(--sheen-text-secondary)}');
  for (const tone of ['warning', 'danger', 'success']) has(`.sheen-alert.sheen-${tone}>:is(svg,sheen-glyph):first-child{color:var(--sheen-${tone})}`);
  has('.sheen-alert.sheen-center{align-items:center}');
  const d = doc(`<div class="sheen-alert sheen-warning"><svg id="glyph"></svg><span class="sheen-alert-words"><b>Offline</b><small>Saved 10:42</small></span>
    <svg id="second"></svg><button class="sheen-button"><svg id="inner"></svg></button></div>`);
  const sel = '.sheen-alert.sheen-warning>:is(svg,sheen-glyph):first-child';
  assert.equal(d.getElementById('glyph').matches(sel), true);
  assert.equal(d.getElementById('second').matches(sel), false, 'only the glyph that leads the alert');
  assert.equal(d.getElementById('inner').matches(sel), false, "a button's glyph keeps its own colour");
});

test('small alert: the offline banner, a 14px title and the glyph 2px down to sit level with it', () => {
  has('.sheen-alert.sheen-small .sheen-alert-words>b{font-size:var(--sheen-size-alert-title-small)}');
  has('.sheen-alert.sheen-small>:is(svg,sheen-glyph):first-child{margin-block-start:calc(var(--sheen-space-xs) / 2)}');
  assert.equal(tokens.space.xs / 2, 2);
  assert.ok(at('.sheen-alert.sheen-small .sheen-alert-words>b{') > at('.sheen-alert-words>b{'), 'after the 15px title');
});

test('a tab not there yet: aria-disabled keeps the resting look, no hover, no pointer, its hidden words inside it', () => {
  has('.sheen-view-tab[aria-disabled="true"]{position:relative;cursor:default}');
  const off = at('.sheen-view-tab[aria-disabled="true"]:hover{color:var(--sheen-text-secondary);background:none}');
  assert.ok(off > at('.sheen-page-tabs .sheen-view-tab:hover{'), 'after the page tab hover, which has the same weight');
  assert.ok(off > at('.sheen-view-tab:hover{'));
});

test('where a dialog sits: 14% down with .sheen-place-top; a confirm back in the middle with .sheen-place-center', () => {
  has('.sheen-dialog.sheen-place-top{margin-block-start:var(--sheen-place-dialog-top);max-block-size:calc(100dvh - var(--sheen-place-dialog-top) - var(--sheen-space-l))}');
  const center = at('.sheen-dialog.sheen-place-center,.sheen-dialog.sheen-small.sheen-confirm.sheen-place-center{margin-block:auto;max-block-size:calc(100dvh - 2 * var(--sheen-space-xxl))}');
  assert.equal(tokens.space.xxl * 2, 48, "the dialog's own 48px");
  has('.sheen-dialog{border:0;padding:0;border-radius:var(--sheen-radius-card);inline-size:min(640px,calc(100vw - 32px));max-block-size:calc(100dvh - 48px);');
  assert.ok(center > at('.sheen-dialog.sheen-small.sheen-confirm{'), 'after the confirm rule');
  const d = doc(`<dialog class="sheen-dialog sheen-small sheen-confirm sheen-place-center" id="confirm"></dialog>
    <dialog class="sheen-dialog sheen-small sheen-place-top" id="keys"></dialog><dialog class="sheen-dialog sheen-small" id="plain"></dialog>`);
  const confirm = d.getElementById('confirm');
  // the centre selector that matches a confirm outweighs the confirm's own (four classes against three)
  assert.equal(confirm.matches('.sheen-dialog.sheen-small.sheen-confirm.sheen-place-center'), true);
  assert.equal(d.getElementById('keys').matches('.sheen-dialog.sheen-place-top'), true);
  assert.equal(d.getElementById('plain').matches('.sheen-dialog.sheen-place-top,.sheen-dialog.sheen-place-center'), false);
});

test('0.14.0: the version, in package.json, the elements and the elements page', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.14.0');
  assert.equal(page('').sheenElements.version, '0.14.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.14\.0<\/span>/);
});
