// 0.13.0 the list parts the app mockups draw in a find row and a table: a small status pill (22px, 12px words), a search
// of its own width (size.find), and a chip row of saved views beside that search taking the rest of the row.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const css = read('dist/sheen.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const tokens = JSON.parse(read('tokens/tokens.json'));
const root = css.match(/:root\{[^}]*\}/)[0];

// The selector of the one rule whose declarations are `body`, so a test checks the shipped selector against markup.
function selectorOf(body) {
  const at = css.indexOf('{' + body + '}');
  assert.ok(at > 0, body);
  return css.slice(css.lastIndexOf('}', at) + 1, at);
}

// An app's component host takes no box (display: contents) but stays in the DOM between the row and its parts.
function doc(html) {
  return new JSDOM(`<!doctype html><html><body>${html}</body></html>`).window.document;
}

const SMALL_PILL = 'block-size:var(--sheen-size-pill-small);font-size:var(--sheen-size-pill-small-text)';
const FIXED_FIND = 'flex:0 1 var(--sheen-size-find);border-radius:12px;font-size:14px';

test('small pill: 22px with 12px words, from the tokens a pill menu button in a small table already used', () => {
  assert.equal(tokens.size.pillSmall, 22);
  assert.equal(tokens.size.pillSmallText, 12);
  assert.ok(root.includes('--sheen-size-pill-small:22px;'));
  assert.ok(root.includes('--sheen-size-pill-small-text:12px;'));
  assert.equal(selectorOf(SMALL_PILL), ':is(.sheen-pill.sheen-small,.sheen-table.sheen-small .sheen-pill)');
  assert.ok(css.indexOf('{' + SMALL_PILL + '}') > css.indexOf('.sheen-pill{display:inline-flex'), 'after the pill it shrinks');
});

test('small pill: the class, or any pill in a small table; a pill elsewhere keeps 26px', () => {
  const sel = selectorOf(SMALL_PILL);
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

test('fixed search: size.find is 300 and --sheen-size-find on :root, set once', () => {
  assert.equal(tokens.size.find, 300);
  assert.ok(root.includes('--sheen-size-find:300px;'));
  assert.equal(css.split('--sheen-size-find:').length - 1, 1);
  assert.equal(selectorOf(FIXED_FIND), ':is(.sheen-find.sheen-fixed,.sheen-find-row:has(.sheen-chip-row) .sheen-find)');
  assert.ok(css.indexOf('{' + FIXED_FIND + '}') > css.indexOf('.sheen-find{flex:1 1 auto'), 'after the search that grows');
});

test('fixed search: the class, or a find row with a chip row; a find row without chips keeps the wide search', () => {
  const sel = selectorOf(FIXED_FIND);
  const d = doc(`
    <label class="sheen-control sheen-find sheen-fixed" id="classed"><input type="search"></label>
    <div class="sheen-find-row"><x-search><label class="sheen-control sheen-find" id="with-chips"><input type="search"></label></x-search>
      <x-views><div class="sheen-chip-row sheen-scroll" role="group"><button class="sheen-chip sheen-small" aria-pressed="true">All</button></div></x-views></div>
    <div class="sheen-find-row"><label class="sheen-control sheen-find" id="wide"><input type="search"></label><button class="sheen-control">Filters</button></div>`);
  const hit = (id) => d.getElementById(id).matches(sel);
  assert.equal(hit('classed'), true);
  assert.equal(hit('with-chips'), true, 'the chips may sit in a host of their own');
  assert.equal(hit('wide'), false);
});

test('chip row in a find row: it takes what the search leaves and may shrink to scroll', () => {
  const body = 'flex:1 1 auto;min-inline-size:0';
  assert.equal(selectorOf(body), '.sheen-find-row .sheen-chip-row');
  const d = doc('<div class="sheen-find-row"><x-views><div class="sheen-chip-row" id="row"></div></x-views></div><div class="sheen-chip-row" id="out"></div>');
  assert.equal(d.getElementById('row').matches(selectorOf(body)), true);
  assert.equal(d.getElementById('out').matches(selectorOf(body)), false);
});

test('0.13.0: the version, in package.json, the elements and the elements page', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.13.0');
  assert.equal(page('').sheenElements.version, '0.13.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.13\.0<\/span>/);
});
