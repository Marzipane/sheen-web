// 0.16.4: a day heading in a chat thread, a roomy confirm, the sidebar's sub-items in a group named by their item, the
// release job's checkout keeping no token, and a check that no page here names an element whose role takes no name.
// jsdom reads the rules and the pages; tests/browser/kit-0.16.4.test.mjs checks the layout and the accessibility tree in
// Chromium, English and Arabic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { page } from './setup.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const tokens = JSON.parse(read('tokens/tokens.json'));
const at = (rule) => {
  const i = css.indexOf(rule);
  assert.ok(i >= 0, rule);
  assert.equal(css.indexOf(rule, i + 1), -1, `${rule} is there once`);
  return i;
};
const doc = (p) => new JSDOM(read(p)).window.document;

const DAY = '.sheen-chat-day{display:flex;align-items:center;justify-content:space-between;gap:var(--sheen-space-m);min-inline-size:0}';
const DAY_NAME = '.sheen-chat-day>:first-child{margin:0;padding-inline:var(--sheen-space-xs);font-size:var(--sheen-size-chat-day-text);line-height:1.3;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--sheen-text-secondary)}';
const DAY_AR = ':lang(ar) .sheen-chat-day>:first-child{letter-spacing:0}';
const DAY_LATER = '.sheen-chat-day:not(:first-child){margin-block-start:var(--sheen-space-xs)}';

test('chat: a day heading puts its name and an action on one row, the name in capitals at the token size', () => {
  for (const rule of [DAY, DAY_NAME, DAY_AR, DAY_LATER]) at(rule);
  assert.equal(tokens.size.chatDayText, 13);
  assert.ok(css.includes('--sheen-size-chat-day-text:13px'));
  // after the bubbles' rules, and the thread itself keeps its own
  assert.ok(at(DAY) > at('.sheen-msg-user>small{opacity:1}'));
  at('.sheen-chat{display:flex;flex-direction:column;gap:10px}');
  // the first day of a thread takes no room above it, a later one does
  const w = page('<div class="sheen-chat"><div class="sheen-chat-day"><h3>Yesterday</h3><button class="sheen-link-button">Load older</button></div>'
    + '<div class="sheen-msg sheen-msg-ai">Hub gate is open now.</div><div class="sheen-chat-day"><h3>Today</h3></div></div>');
  const [first, later] = w.document.querySelectorAll('.sheen-chat-day');
  assert.ok(!first.matches('.sheen-chat-day:not(:first-child)'));
  assert.ok(later.matches('.sheen-chat-day:not(:first-child)'));
  assert.match(read('README.md'), /`\.sheen-chat-day` \(0\.16\.4\)/);
});

const ROOMY = '.sheen-dialog.sheen-small.sheen-confirm.sheen-roomy{padding:var(--sheen-space-xxl);border-radius:var(--sheen-radius-card)}';

test('confirm: sheen-roomy gives the confirm 24px of room and 24px corners; the plain confirm keeps the small dialog\'s 20', () => {
  assert.ok(at(ROOMY) > at('.sheen-dialog.sheen-small.sheen-confirm .sheen-dialog-foot .sheen-button{'));
  assert.equal(tokens.space.xxl, 24);
  assert.equal(tokens.radius.card, 24);
  // the small dialog, and so the plain confirm, is unchanged
  const small = css.slice(at('.sheen-dialog.sheen-small{display:flex;'));
  assert.ok(small.slice(0, small.indexOf('}')).includes(';padding:20px;border-radius:20px;'));
  assert.match(read('README.md'), /`\.sheen-confirm\.sheen-roomy` \(0\.16\.4\)/);
});

const GROUP = '.sheen-sidebar-subitems{display:flex;flex-direction:column;gap:1px}';

test('sidebar: a group of sub-items stacks them 1px apart as the nav does; the docs and the fixture name each group by its item', () => {
  at(GROUP);
  at('.sheen-sidebar-nav{position:relative;flex:1;min-block-size:0;overflow-y:auto;padding:4px 10px 12px;display:flex;flex-direction:column;gap:1px}');
  for (const [file, item] of [['docs/elements.html', 'Settings'], ['tests/size/sidebar.html', 'Standards']]) {
    const d = doc(file);
    const groups = d.querySelectorAll('.sheen-sidebar-subitems');
    assert.equal(groups.length, 1, file);
    const group = groups[0];
    assert.equal(group.getAttribute('role'), 'group', file);
    const by = d.getElementById(group.getAttribute('aria-labelledby'));
    assert.ok(by?.classList.contains('sheen-sidebar-item'), file);
    assert.equal(by.textContent.trim(), item);
    assert.equal(group.previousElementSibling, by, 'the group comes right after its item');
    // every sub-item sits in the group
    assert.equal(group.querySelectorAll(':scope > .sheen-sidebar-subitem').length, 3, file);
    assert.equal(d.querySelectorAll('.sheen-sidebar-subitem').length, 3, file);
  }
  assert.match(read('README.md'), /`\.sheen-sidebar-subitems` \(0\.16\.4\)/);
});

test('release: the checkouts keep no token for the steps after them; gh release takes its own from GH_TOKEN', () => {
  const release = read('.github/workflows/release.yml');
  assert.match(release, /- uses: actions\/checkout@v7\n\s+with: \{ persist-credentials: false \}\n/);
  assert.match(release, /GH_TOKEN: '\$\{\{ github\.token \}\}'/);
  // CI's dist job downloads Chromium the same way
  const ci = read('.github/workflows/ci.yml');
  const dist = ci.slice(ci.indexOf('\n  dist:'));
  assert.match(dist, /- uses: actions\/checkout@v7\n\s+with: \{ persist-credentials: false \}\n/);
});

// Roles that take no name in ARIA 1.2: Chromium drops an aria-label or aria-labelledby on them, so a screen reader hears
// nothing. Without a role, these elements are one of them.
const NAMELESS = new Set(['generic', 'none', 'presentation', 'paragraph', 'caption', 'code', 'deletion', 'emphasis', 'insertion',
  'strong', 'subscript', 'superscript', 'time']);
const GENERIC = new Set(['div', 'span', 'p', 'b', 'i', 'u', 's', 'em', 'strong', 'small', 'bdi', 'code', 'pre', 'del', 'ins', 'sub',
  'sup', 'time']);

test('docs and fixtures: no element whose role takes no name carries one, and each loading card speaks through a status line', () => {
  const pages = [...readdirSync(new URL('../../docs', import.meta.url)).filter((f) => f.endsWith('.html')).map((f) => 'docs/' + f),
    ...readdirSync(new URL('../size', import.meta.url)).filter((f) => f.endsWith('.html')).map((f) => 'tests/size/' + f)];
  assert.ok(pages.length > 20);
  const named = [];
  let cards = 0;
  for (const p of pages) {
    const d = doc(p);
    for (const el of d.querySelectorAll('[aria-label],[aria-labelledby]')) {
      const role = (el.getAttribute('role') || '').trim().split(/\s+/)[0];
      if (role ? NAMELESS.has(role) : GENERIC.has(el.localName)) named.push(`${p}: <${el.localName}> ${el.outerHTML.slice(0, 80)}`);
    }
    // a card or a block that loads (not a busy table's cells): its shapes hidden, its loading words in the status line before it
    for (const card of d.querySelectorAll('.sheen-skeleton')) {
      cards += 1;
      assert.equal(card.getAttribute('aria-hidden'), 'true', `${p}: ${card.outerHTML.slice(0, 80)}`);
      const line = card.previousElementSibling;
      assert.ok(line?.matches('.sheen-visually-hidden[role="status"]'), `${p}: the status line before ${card.outerHTML.slice(0, 60)}`);
    }
  }
  assert.deepEqual(named, []);
  assert.ok(cards >= 4, `${cards} loading cards`);
});

test('docs: the elements page shows a thread with day headings and a roomy confirm in the middle of the window', () => {
  const d = doc('docs/elements.html');
  const days = d.querySelectorAll('#s-app .sheen-chat > .sheen-chat-day');
  assert.equal(days.length, 2);
  assert.equal(days[0].firstElementChild.localName, 'h3');
  assert.ok(days[0].querySelector('button.sheen-link-button'));
  assert.equal(days[0], days[0].parentElement.firstElementChild);
  const roomy = d.querySelector('dialog.sheen-dialog.sheen-small.sheen-confirm.sheen-roomy.sheen-place-center');
  assert.ok(roomy);
  assert.equal(roomy.getAttribute('role'), 'alertdialog');
  assert.ok(d.getElementById(roomy.getAttribute('aria-labelledby')));
  assert.ok(d.getElementById(roomy.getAttribute('aria-describedby')));
  assert.match(read('docs/elements.html'), /\$\('#roomyBtn'\)\.onclick = \(\) => \$\('#roomyDlg'\)\.showModal\(\);/);
});

test('0.16.4: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.16.4');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.16.4');
  assert.equal(page('').sheenElements.version, '0.16.4');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.16\.4<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.16\.4\n/);
});
