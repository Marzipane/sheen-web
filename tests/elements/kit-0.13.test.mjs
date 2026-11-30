// 0.13.0 the list parts the app mockups draw in a find row and a table: a small status pill (22px, 12px words), a search
// of its own width (size.find), and saved views as chips beside that search taking the rest of the row.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const css = read('dist/sheen.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const tokens = JSON.parse(read('tokens/tokens.json'));
const root = css.match(/:root\{[^}]*\}/)[0];

// The selectors of the rules whose declarations are `body`, so a test checks the shipped selector against markup.
function selectorsOf(body) {
  const found = [];
  for (let at = css.indexOf('{' + body + '}'); at > 0; at = css.indexOf('{' + body + '}', at + 1)) {
    found.push(css.slice(css.lastIndexOf('}', at) + 1, at));
  }
  assert.ok(found.length > 0, body);
  return found;
}
// The selector of the one rule whose declarations are `body`.
function selectorOf(body) {
  const found = selectorsOf(body);
  assert.equal(found.length, 1, 'one rule: ' + body);
  return found[0];
}
// The pill rule: a pill menu button in a small table (0.7.0) has the same two declarations under its own selector.
const pillSelector = () => selectorsOf(SMALL_PILL).find((s) => s.includes('.sheen-pill.sheen-small'));

// An app's component host takes no box (display: contents) but stays in the DOM between the row and its parts.
function doc(html) {
  return new JSDOM(`<!doctype html><html><body>${html}</body></html>`).window.document;
}

const SMALL_PILL = 'block-size:var(--sheen-size-pill-small);font-size:var(--sheen-size-pill-small-text)';
const FIXED_FIND =
  'flex:0 1 var(--sheen-size-find);min-inline-size:min(var(--sheen-size-find),50%);border-radius:var(--sheen-radius-find);font-size:var(--sheen-size-find-text)';
const VIEW_CHIPS = 'flex:1 1 auto;min-inline-size:0';

test('small pill: 22px with 12px words, from the tokens a pill menu button in a small table already used', () => {
  assert.equal(tokens.size.pillSmall, 22);
  assert.equal(tokens.size.pillSmallText, 12);
  assert.ok(root.includes('--sheen-size-pill-small:22px;'));
  assert.ok(root.includes('--sheen-size-pill-small-text:12px;'));
  assert.equal(pillSelector(), ':is(.sheen-pill.sheen-small,.sheen-table.sheen-small .sheen-pill)');
  assert.ok(css.indexOf(pillSelector() + '{') > css.indexOf('.sheen-pill{display:inline-flex'), 'after the pill it shrinks');
});

test('small pill: the class, or any pill in a small table; a pill elsewhere keeps 26px', () => {
  const sel = pillSelector();
  const d = doc(`
    <span class="sheen-pill sheen-small" id="classed">Live</span>
    <table class="sheen-table sheen-small"><tr><td><x-cell><span class="sheen-pill sheen-success" id="in-small">Live</span></x-cell></td></tr></table>
    <table class="sheen-table"><tr><td><span class="sheen-pill" id="in-plain">Live</span></td></tr></table>
    <div class="sheen-dialog sheen-small"><span class="sheen-pill" id="in-dialog">Live</span></div>
    <span class="sheen-pill" id="alone">Live</span>`);
  const hit = (id) => d.getElementById(id).matches(sel);
  assert.equal(hit('classed'), true);
  assert.equal(hit('in-small'), true, 'through a host element and with a tone');
  assert.equal(hit('in-plain'), false);
  assert.equal(hit('in-dialog'), false, 'a small dialog is no small table');
  assert.equal(hit('alone'), false);
});

test("fixed search: its width, radius and words are tokens on :root, each set once", () => {
  assert.equal(tokens.size.find, 300);
  assert.equal(tokens.size.findText, 14);
  assert.equal(tokens.radius.find, 12);
  for (const v of ['--sheen-size-find:300px;', '--sheen-size-find-text:14px;', '--sheen-radius-find:12px;']) {
    assert.ok(root.includes(v), v);
    assert.equal(css.split(v.split(':')[0] + ':').length - 1, 1, v);
  }
  assert.equal(selectorOf(FIXED_FIND), ':is(.sheen-find.sheen-fixed,.sheen-find-row:has(.sheen-view-chips) .sheen-find)');
  assert.ok(css.indexOf('{' + FIXED_FIND + '}') > css.indexOf('.sheen-find{flex:1 1 auto'), 'after the search that grows');
});

test('fixed search: the class, or a find row with view chips; a find row with other chips keeps the wide search', () => {
  const sel = selectorOf(FIXED_FIND);
  const d = doc(`
    <label class="sheen-control sheen-find sheen-fixed" id="classed"><input type="search"></label>
    <div class="sheen-find-row"><x-search><label class="sheen-control sheen-find" id="with-views"><input type="search"></label></x-search>
      <x-views><div class="sheen-chip-row sheen-scroll sheen-view-chips" role="group"><button class="sheen-chip sheen-small" aria-pressed="true">All</button></div></x-views></div>
    <div class="sheen-find-row"><label class="sheen-control sheen-find" id="with-choices"><input type="search"></label>
      <div class="sheen-filter-field"><div class="sheen-chip-row" role="radiogroup"><label class="sheen-chip"><input type="radio">Any</label></div></div></div>
    <div class="sheen-find-row"><label class="sheen-control sheen-find" id="wide"><input type="search"></label><button class="sheen-control">Filters</button></div>`);
  const hit = (id) => d.getElementById(id).matches(sel);
  assert.equal(hit('classed'), true);
  assert.equal(hit('with-views'), true, 'the views may sit in a host of their own');
  assert.equal(hit('with-choices'), false, "a filter's chip choices are no saved views");
  assert.equal(hit('wide'), false);
});

test('view chips in a find row: they take what the search leaves and may shrink to scroll; other chip rows keep theirs', () => {
  const sel = selectorOf(VIEW_CHIPS);
  assert.equal(sel, '.sheen-find-row .sheen-view-chips');
  const d = doc(`<div class="sheen-find-row"><x-views><div class="sheen-chip-row sheen-view-chips" id="views"></div></x-views>
    <div class="sheen-chip-row" id="choices"></div></div><div class="sheen-chip-row sheen-view-chips" id="out"></div>`);
  assert.equal(d.getElementById('views').matches(sel), true);
  assert.equal(d.getElementById('choices').matches(sel), false);
  assert.equal(d.getElementById('out').matches(sel), false);
});

test('0.13.0: the version, in package.json, the elements and the elements page', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.13.0');
  assert.equal(page('').sheenElements.version, '0.13.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.13\.0<\/span>/);
});
