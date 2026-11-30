// 0.12.0 align="end": a menu button whose menu lines up with the button's end edge, as a bulk bar's or a page head's
// menu does, instead of its start edge. It still flips to the other edge where the screen has no room.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page } from './setup.mjs';

// jsdom's window is 1024 wide. A 260px menu under a button at the given rectangle.
function menuAt(rect, dir = 'ltr', align = 'end') {
  const w = page(`<sheen-menu-button label="More actions" chevron${align ? ` align="${align}"` : ''}></sheen-menu-button>`, dir);
  const m = w.document.querySelector('sheen-menu-button');
  m.items = [{ id: 'a', label: 'Assign van' }, { id: 'b', label: 'Suspend' }];
  const button = m.querySelector('button'), list = m.querySelector('[role="menu"]');
  button.getBoundingClientRect = () => ({ ...rect, top: 50, bottom: 82, width: rect.right - rect.left, height: 32 });
  list.getBoundingClientRect = () => ({ left: 0, right: 260, top: 0, bottom: 120, width: 260, height: 120 });
  return { w, m, button, list };
}

test('menu button align="end": in English the menu ends where its button ends', () => {
  const { button, list } = menuAt({ left: 400, right: 540 });
  button.click();
  assert.equal(list.style.left, String(540 - 260) + 'px');
  assert.equal(list.classList.contains('sheen-menu-flip'), false, 'lined up with the edge it asked for');
  assert.equal(list.style.top, '88px', 'under its button');
});

test('menu button align="end": in Arabic the menu ends at its button\'s left edge', () => {
  const { button, list } = menuAt({ left: 400, right: 540 }, 'rtl');
  button.click();
  assert.equal(list.style.left, '400px');
  assert.equal(list.classList.contains('sheen-menu-flip'), false);
});

test('menu button without align keeps 0.11 placement: the start edge, English and Arabic', () => {
  for (const [dir, left] of [['ltr', 400], ['rtl', 540 - 260]]) {
    const { button, list } = menuAt({ left: 400, right: 540 }, dir, null);
    button.click();
    assert.equal(list.style.left, left + 'px', dir);
  }
});

test('menu button align="end": near the start edge of the screen it flips to the button\'s start edge', () => {
  for (const [dir, rect, left] of [['ltr', { left: 20, right: 120 }, 20], ['rtl', { left: 900, right: 1000 }, 1000 - 260]]) {
    const { button, list } = menuAt(rect, dir);
    button.click();
    assert.equal(list.style.left, left + 'px', dir);
    assert.equal(list.classList.contains('sheen-menu-flip'), true, `${dir}: flipped`);
  }
});

test('menu button align: set after the element is drawn, the next open takes it', () => {
  const { m, button, list } = menuAt({ left: 400, right: 540 }, 'ltr', null);
  m.setAttribute('align', 'end');
  button.click();
  assert.equal(list.style.left, String(540 - 260) + 'px');
});

test('menu button align="end": the menu carries sheen-menu-end, which placement reads from the box as it reads the direction', () => {
  const { m, button, list } = menuAt({ left: 400, right: 540 });
  button.click();
  assert.equal(list.classList.contains('sheen-menu-end'), true);
  button.click();
  m.removeAttribute('align');
  button.click();
  assert.equal(list.classList.contains('sheen-menu-end'), false, 'dropped with the attribute');
  assert.equal(list.style.left, '400px');
});

test('0.12.0: the version', () => {
  assert.equal(JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8')).version, '0.12.0');
  assert.equal(page('').sheenElements.version, '0.12.0');
});
