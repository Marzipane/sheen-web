// 0.16.2: closable="false" leaves the side panel's close button out, for a panel whose own buttons close it (an editor with
// Cancel). Esc, a press on the dim and close() still close it; with closable left out or "true" nothing changes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page, key, record } from './setup.mjs';

function panel(attrs = '', inner = '<input id="first"><button id="cancel">Cancel</button>') {
  const w = page(`<button id="opener">Edit</button><sheen-side-panel label="Editor" close-label="Close" ${attrs}>${inner}</sheen-side-panel>`);
  const p = w.document.querySelector('sheen-side-panel');
  return { w, p, opener: w.document.getElementById('opener') };
}

test('side panel: closable="false" draws no close button, with or without a heading', () => {
  assert.equal(panel('closable="false"').p.querySelector('.sheen-panel-close'), null);
  const headed = panel('closable="false" heading="Sharjah"').p;
  assert.equal(headed.querySelector('.sheen-panel-close'), null);
  assert.equal(headed.querySelector('.sheen-panel-top .sheen-panel-title').textContent, 'Sharjah');
});

test('side panel: the close button stays by default and with closable="true"', () => {
  assert.ok(panel().p.querySelector('.sheen-panel-close'));
  assert.ok(panel('closable="true"').p.querySelector('.sheen-panel-close'));
  assert.ok(panel('heading="Sharjah"').p.querySelector('.sheen-panel-top .sheen-panel-close'));
});

test('side panel: closable can change after the panel is on the page, and a heading set later keeps it out', () => {
  const { p } = panel();
  p.setAttribute('closable', 'false');
  assert.equal(p.querySelector('.sheen-panel-close'), null);
  p.setAttribute('heading', 'Sharjah');
  assert.equal(p.querySelector('.sheen-panel-close'), null);
  p.removeAttribute('closable');
  assert.ok(p.querySelector('.sheen-panel-top .sheen-panel-close'));
});

test('side panel: without its close button Esc and the dim still close it and give focus back', () => {
  const { w, p, opener } = panel('closable="false" modal');
  const closes = record(p, 'sheen-panel-close');
  opener.focus();
  p.open();
  assert.equal(w.document.activeElement, w.document.getElementById('first'), 'a modal panel focuses its first control');
  key(w, p, 'Escape');
  assert.equal(p.hidden, true);
  assert.equal(w.document.activeElement, opener);
  p.open();
  p.previousElementSibling.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
  assert.equal(p.hidden, true);
  assert.equal(closes.length, 2);
});

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');

test('0.16.2: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.2');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.16.2');
  assert.equal(page('').sheenElements.version, '0.16.2');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.2<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.2\n/);
});
