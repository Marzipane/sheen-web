// 0.16.4 in Chromium: a day heading in a thread, the roomy confirm and the sidebar's sub-items in a group, each in English
// light and Arabic dark, by layout and by Chromium's own accessibility tree. npm run test:browser (needs
// `npx playwright install chromium` once). The rules and the docs markup: tests/elements/kit-0.16.4.test.mjs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = (p, query = '') => pathToFileURL(fileURLToPath(new URL('../../' + p, import.meta.url))).href + query;
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

// a page from the repo, with nothing from the network (the docs page shows a remote video and photos)
async function open(p, query = '', viewport = { width: 1280, height: 900 }) {
  const page = await browser.newPage({ viewport });
  await page.route(/^(?!file:)/, (r) => r.abort());
  await page.goto(url(p, query), { waitUntil: 'load' });
  return page;
}

// Chromium's accessibility tree: the nodes a screen reader gets (ignored ones dropped), each with its role, its name, the
// text under it and the nodes right under it (through ignored ones)
async function axTree(page) {
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const text = (n) => (n.ignored ? '' : n.role?.value === 'StaticText' ? n.name?.value ?? '' : '') + (n.childIds ?? []).map((id) => byId.has(id) ? text(byId.get(id)) : '').join('');
  const kids = (n) => (n.childIds ?? []).map((id) => byId.get(id)).filter(Boolean)
    .flatMap((k) => (k.ignored ? kids(k) : [k]));
  return nodes.filter((n) => !n.ignored).map((n) => ({ role: n.role?.value, name: n.name?.value ?? '', text: text(n),
    kids: kids(n).map((k) => ({ role: k.role?.value, name: k.name?.value ?? '' })) }));
}

const near = (a, b, what, within = 0.5) => assert.ok(Math.abs(a - b) <= within, `${what}: ${a} against ${b}`);
// Chromium names a heading by its words as drawn, so the day's capitals reach the name ("YESTERDAY"); compare without case
const same = (name, words) => name.toLocaleLowerCase() === words.toLocaleLowerCase();
const LANGS = [['', { rtl: false, yesterday: 'Yesterday', older: 'Load older', standards: 'Standards', subs: ['Checks', 'Rules', 'Fees'] }],
  ['?dir=rtl&theme=dark', { rtl: true, yesterday: 'أمس', older: 'عرض الأقدم', standards: 'المعايير', subs: ['التحقق', 'القواعد', 'الرسوم'] }]];

for (const [query, w] of LANGS) {
  const lang = w.rtl ? 'Arabic dark' : 'English light';

  test(`chat day heading (${lang}): the day 4px in from the start, its action at the end of the same row`, async () => {
    const page = await open('tests/size/chat-day.html', query);
    try {
      const m = await page.evaluate(() => {
        const box = (el) => el.getBoundingClientRect().toJSON();
        const words = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().toJSON(); };
        const probe = (value) => { const s = document.createElement('span'); s.style.color = value; document.body.append(s); const c = getComputedStyle(s).color; s.remove(); return c; };
        const chat = document.querySelector('.sheen-chat');
        const [first, later] = document.querySelectorAll('.sheen-chat-day');
        const name = first.firstElementChild;
        const c = getComputedStyle(name);
        return { chat: box(chat), row: box(first), name: box(name), words: words(name), action: box(first.querySelector('button')),
          later: box(later), before: box(later.previousElementSibling), laterName: getComputedStyle(later.firstElementChild).fontSize,
          look: { size: c.fontSize, weight: c.fontWeight, upper: c.textTransform, spacing: c.letterSpacing, color: c.color, margin: c.margin },
          secondary: probe('var(--sheen-text-secondary)'), rtl: getComputedStyle(chat).direction === 'rtl' };
      });
      assert.equal(m.rtl, w.rtl);
      // the row spans the thread and starts it
      near(m.row.left, m.chat.left, 'row start');
      near(m.row.right, m.chat.right, 'row end');
      near(m.row.top, m.chat.top, 'the first day takes no room above it');
      // the day's words 4px in from the start edge, the action's box on the end edge, both on one middle line
      if (w.rtl) {
        near(m.words.right, m.chat.right - 4, 'words start');
        near(m.action.left, m.chat.left, 'action end');
        assert.ok(m.action.right < m.name.left);
      } else {
        near(m.words.left, m.chat.left + 4, 'words start');
        near(m.action.right, m.chat.right, 'action end');
        assert.ok(m.name.right < m.action.left);
      }
      near((m.name.top + m.name.bottom) / 2, (m.action.top + m.action.bottom) / 2, 'one middle line', 1);
      // 13px capitals at 600 in the secondary colour, letters spaced in English only, no margin of the heading's own
      assert.deepEqual(m.look, { size: '13px', weight: '600', upper: 'uppercase', spacing: w.rtl ? m.look.spacing : '0.78px', color: m.secondary, margin: '0px' });
      if (w.rtl) assert.ok(['normal', '0px'].includes(m.look.spacing), m.look.spacing);
      assert.equal(m.laterName, '13px');
      // a later day: the thread's 10px gap and 4px more above it
      near(m.later.top - m.before.bottom, 14, 'room above a later day');
    } finally { await page.close(); }
  });

  test(`chat day heading (${lang}): a screen reader gets the day as a heading and the action as a button`, async () => {
    const page = await open('tests/size/chat-day.html', query);
    try {
      const tree = await axTree(page);
      assert.ok(tree.some((n) => n.role === 'heading' && same(n.name, w.yesterday)), w.yesterday);
      assert.ok(tree.some((n) => n.role === 'button' && n.name === w.older), w.older);
    } finally { await page.close(); }
  });

  test(`roomy confirm (${lang}): 24px of room and 24px corners in the middle; the plain confirm keeps 20 and 14% down`, async () => {
    const page = await open('tests/size/confirm-roomy.html', query, { width: 1280, height: 800 });
    try {
      const measure = (id) => page.evaluate((id) => {
        const dialog = document.getElementById(id);
        dialog.showModal();
        const box = (el) => el.getBoundingClientRect().toJSON();
        const out = { sheet: box(dialog), title: box(dialog.querySelector('h2')), foot: box(dialog.querySelector('.sheen-dialog-foot')),
          radius: getComputedStyle(dialog).borderRadius, view: innerHeight };
        dialog.close();
        return out;
      }, id);
      for (const [id, room, radius] of [['plain', 20, '20px'], ['roomy', 24, '24px']]) {
        const m = await measure(id);
        near(m.sheet.width, 440, `${id} width`);
        near(m.title.top - m.sheet.top, room, `${id} room above the question`);
        near(m.sheet.bottom - m.foot.bottom, room, `${id} room under the buttons`);
        near(m.title.left - m.sheet.left, room, `${id} room at the left`);
        near(m.sheet.right - m.title.right, room, `${id} room at the right`);
        assert.equal(m.radius, radius, id);
        if (id === 'roomy') near((m.sheet.top + m.sheet.bottom) / 2, m.view / 2, 'in the middle', 1);
        else near(m.sheet.top, m.view * 0.14, '14% down', 1);
      }
    } finally { await page.close(); }
  });

  test(`sidebar sub-items (${lang}): a group named by its item, 1px apart as the nav's links are`, async () => {
    const page = await open('tests/size/sidebar.html', query);
    try {
      const tree = await axTree(page);
      const group = tree.find((n) => n.role === 'group' && n.name === w.standards);
      assert.ok(group, `a group named ${w.standards}`);
      assert.deepEqual(group.kids, w.subs.map((name) => ({ role: 'link', name })));
      const m = await page.evaluate(() => {
        const box = (sel) => document.querySelector(sel).getBoundingClientRect().toJSON();
        return { parent: box('[data-size="parent"]'), subs: [...document.querySelectorAll('.sheen-sidebar-subitem')].map((el) => el.getBoundingClientRect().toJSON()),
          after: box('[data-size="after"]') };
      });
      near(m.subs[0].top - m.parent.bottom, 1, 'item to its first sub-item');
      for (let i = 1; i < m.subs.length; i += 1) near(m.subs[i].top - m.subs[i - 1].bottom, 1, `sub-item ${i} to ${i + 1}`);
      near(m.after.top - m.subs.at(-1).bottom, 1, 'last sub-item to the next item');
    } finally { await page.close(); }
  });
}

test('the docs page: the thread\'s day headings, the roomy confirm and the group of sub-items, as a screen reader gets them', async () => {
  const page = await open('docs/elements.html');
  try {
    const tree = await axTree(page);
    assert.ok(tree.some((n) => n.role === 'heading' && same(n.name, 'Yesterday')));
    const group = tree.find((n) => n.role === 'group' && n.name === 'Settings');
    assert.deepEqual(group?.kids, ['General', 'Rules', 'Fees'].map((name) => ({ role: 'link', name })));
    // the open confirm is modal: the page behind it leaves the tree, so it goes last
    await page.click('#roomyBtn');
    assert.ok((await axTree(page)).some((n) => n.role === 'alertdialog' && n.name === 'Pause this plan?'));
    const room = await page.evaluate(() => {
      const dialog = document.getElementById('roomyDlg');
      return dialog.querySelector('h2').getBoundingClientRect().top - dialog.getBoundingClientRect().top;
    });
    near(room, 24, 'the docs confirm\'s room');
  } finally { await page.close(); }
});
