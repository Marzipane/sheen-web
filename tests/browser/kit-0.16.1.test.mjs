// 0.16.1 in Chromium: what a screen reader gets (Chromium's own accessibility tree, through the DevTools protocol) and
// where the sidebar's sub-items draw. npm run test:browser (needs `npx playwright install chromium` once).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = (p, query = '') => pathToFileURL(fileURLToPath(new URL('../../' + p, import.meta.url))).href + query;
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

// a page from the repo, with nothing from the network (the docs page shows a remote video and photos)
async function open(p, query, init) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.route(/^(?!file:)/, (r) => r.abort());
  if (init) await page.addInitScript(init);
  await page.goto(url(p, query), { waitUntil: 'load' });
  return page;
}

// Chromium's accessibility tree: the nodes a screen reader gets (ignored ones dropped), each with its role, its name and
// the text under it
async function axTree(page) {
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((n) => [n.nodeId, n]));
  const text = (n) => (n.ignored ? '' : n.role?.value === 'StaticText' ? n.name?.value ?? '' : '') + (n.childIds ?? []).map((id) => byId.has(id) ? text(byId.get(id)) : '').join('');
  return nodes.filter((n) => !n.ignored).map((n) => ({ role: n.role?.value, name: n.name?.value ?? '', text: text(n), dom: n.backendDOMNodeId }));
}

// whether an element is in the accessibility tree (not ignored)
async function exposed(page, selector) {
  const cdp = await page.context().newCDPSession(page);
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector });
  const out = [];
  for (const nodeId of nodeIds) {
    const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
    out.push(!nodes[0].ignored);
  }
  return out;
}

const statuses = (tree) => tree.filter((n) => n.role === 'status').map((n) => n.text.trim());

test('the docs page: each loading card\'s shapes are out of the tree, and a status line holds its loading words', async () => {
  const page = await open('docs/elements.html');
  try {
    assert.deepEqual(await exposed(page, '#s-app .sheen-skeleton'), [false, false], 'the shapes are hidden');
    const tree = await axTree(page);
    for (const words of ['Loading people', 'Loading photos']) assert.ok(statuses(tree).includes(words), words);
    // nothing in the tree is named "Loading" with no words of its own
    assert.ok(!tree.some((n) => n.name === 'Loading' && !n.text.trim()));
  } finally { await page.close(); }
});

for (const [query, words] of [['', { photo: 'Loading photos', people: 'Loading people', table: 'Loading the new team', name: 'New team' }],
  ['?dir=rtl&theme=dark', { photo: 'جارٍ تحميل الصور', people: 'جارٍ تحميل الأشخاص', table: 'جارٍ تحميل الفريق الجديد', name: 'الفريق الجديد' }]]) {
  test(`the shimmer fixture${query ? ' in Arabic' : ''}: the cards and the busy tables as a screen reader gets them`, async () => {
    const page = await open('tests/size/shimmer.html', query);
    try {
      assert.deepEqual(await exposed(page, '.sheen-skeleton'), [false, false], 'the cards\' shapes are hidden');
      await page.waitForFunction((w) => document.querySelector('[data-sheen-busy-status]')?.textContent === w, words.table);
      const tree = await axTree(page);
      const said = statuses(tree);
      for (const w of [words.photo, words.people, words.table]) assert.ok(said.includes(w), w);
      // the table keeps its name, and the status line says the loading words, never the name
      assert.ok(tree.some((n) => n.role === 'table' && n.name === words.name), words.name);
      assert.ok(!said.includes(words.name));
      // the busy rows are out of the tree: no cell of the rows on screen
      assert.ok(!tree.some((n) => /Amal Haddad|Marina|Deira/.test(n.name) || /Amal Haddad|Marina|Deira/.test(n.role === 'StaticText' ? n.name : '')));
      assert.deepEqual(await exposed(page, 'tbody'), [false, false]);
    } finally { await page.close(); }
  });
}

test('the first load of a page is said: the status line is in the page, empty, a frame before its words', async () => {
  // a record, from before the page's own scripts, of when the line joins the page and when its words come, by frame
  const page = await open('tests/size/shimmer.html', '', () => {
    window.busyLog = [];
    let frames = 0;
    const count = () => { frames++; requestAnimationFrame(count); };
    requestAnimationFrame(count);
    new MutationObserver((list) => {
      for (const m of list) {
        for (const n of m.addedNodes) if (n.nodeType === 1 && n.hasAttribute('data-sheen-busy-status')) window.busyLog.push({ step: 'joins', words: n.textContent, frames });
        if (m.target.nodeType === 1 && m.target.hasAttribute('data-sheen-busy-status')) window.busyLog.push({ step: 'words', words: m.target.textContent, frames });
      }
    }).observe(document, { childList: true, subtree: true });
  });
  try {
    await page.waitForFunction(() => window.busyLog.some((e) => e.step === 'words' && e.words));
    const log = await page.evaluate(() => window.busyLog);
    const joins = log.find((e) => e.step === 'joins');
    const words = log.find((e) => e.step === 'words' && e.words);
    assert.equal(joins.words, '', 'the line joins the page empty');
    assert.ok(words.frames > joins.frames, `the words come in a later frame (${joins.frames}, then ${words.frames})`);
    assert.equal(words.words, 'Loading the new team');
    assert.equal(log.filter((e) => e.step === 'joins').length, 1);
  } finally { await page.close(); }
});

test('a tbody the page makes inert while its table loads stays inert in Chromium; the kit gives back the rows it took', async () => {
  const page = await open('tests/size/shimmer.html');
  try {
    const state = () => page.evaluate(() => ['rows', 'onscreen'].map((id) => document.getElementById(id).inert));
    await page.waitForFunction(() => document.getElementById('rows').inert && document.getElementById('onscreen').inert);
    // the page makes the first table's rows inert itself, by the property, while the kit holds them, and the load ends
    await page.evaluate(() => {
      document.getElementById('rows').inert = true;
      document.getElementById('rows').closest('table').removeAttribute('aria-busy');
    });
    await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
    // the second table ends its load too: its rows are back
    await page.evaluate(() => document.getElementById('again').removeAttribute('aria-busy'));
    await page.evaluate(() => new Promise((r) => setTimeout(r, 0)));
    assert.deepEqual(await state(), [true, false]);
    assert.deepEqual(await exposed(page, '#again tbody'), [true]);
    // and the status line empties once no table is busy
    assert.equal(await page.evaluate(() => document.querySelector('[data-sheen-busy-status]').textContent), '');
  } finally { await page.close(); }
});

// where the label's words start, on the reading side: left in English, right in Arabic
async function labelStarts(page, scope) {
  return page.evaluate((scope) => {
    const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
    const start = (r) => (rtl ? r.right : r.left);
    const words = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
    const items = [...document.querySelectorAll(scope + ' .sheen-sidebar-item')];
    const subs = [...document.querySelectorAll(scope + ' .sheen-sidebar-subitem')];
    return {
      rtl,
      items: items.map((el) => start(words(el.querySelector('span')))),
      subs: subs.map((el) => start(words(el))),
      itemBox: items.map((el) => start(el.getBoundingClientRect())),
      subBox: subs.map((el) => start(el.getBoundingClientRect())),
    };
  }, scope);
}

for (const [p, scope, query, flip] of [['tests/size/sidebar.html', 'nav', '', false], ['tests/size/sidebar.html', 'nav', '?dir=rtl&theme=dark', false],
  ['docs/elements.html', '#s-sidebar', '', false], ['docs/elements.html', '#s-sidebar', '', true]]) {
  const rtl = query.includes('rtl') || flip;
  test(`${p}: a sub-item's label starts where its item's label starts (${rtl ? 'Arabic, right to left' : 'English'})`, async () => {
    const page = await open(p, query);
    try {
      if (flip) await page.evaluate(() => { document.documentElement.dir = 'rtl'; });
      const s = await labelStarts(page, scope);
      assert.equal(s.rtl, rtl);
      assert.ok(s.items.length >= 2 && s.subs.length === 3);
      for (const x of [...s.items, ...s.subs]) assert.ok(Math.abs(x - s.items[0]) < 0.5, `${x} against ${s.items[0]}`);
      // the boxes start together; the words sit past the item's padding, its 16px icon and the 9px gap
      for (const x of s.subBox) assert.ok(Math.abs(x - s.itemBox[0]) < 0.5);
      assert.ok(Math.abs(Math.abs(s.subs[0] - s.subBox[0]) - (8 + 16 + 9)) < 0.5, String(s.subs[0] - s.subBox[0]));
    } finally { await page.close(); }
  });
}

test('the sub-item\'s look: secondary words at the item\'s size, a lower row, the current one in the accent at 600 with no fill', async () => {
  const page = await open('tests/size/sidebar.html');
  try {
    const look = await page.evaluate(() => {
      const probe = (value) => { const s = document.createElement('span'); s.style.color = value; document.body.append(s); const c = getComputedStyle(s).color; s.remove(); return c; };
      const style = (sel) => { const c = getComputedStyle(document.querySelector(sel)); return { color: c.color, weight: c.fontWeight, size: c.fontSize, radius: c.borderRadius, fill: c.backgroundColor, height: document.querySelector(sel).getBoundingClientRect().height }; };
      return { secondary: probe('var(--sheen-text-secondary)'), accent: probe('var(--sheen-accent-text)'), item: style('[data-size="item"]'), sub: style('[data-size="subitem"]'), current: style('[data-size="current"]') };
    });
    const none = 'rgba(0, 0, 0, 0)';
    assert.equal(look.sub.color, look.secondary);
    assert.equal(look.sub.size, look.item.size);
    assert.equal(look.sub.radius, look.item.radius);
    assert.equal(look.sub.fill, none);
    assert.ok(look.sub.height < look.item.height, `${look.sub.height} under ${look.item.height}`);
    // the current one of the set, aria-current="true"
    assert.equal(await page.getAttribute('[data-size="current"]', 'aria-current'), 'true');
    assert.equal(look.current.color, look.accent);
    assert.equal(look.current.weight, '600');
    assert.equal(look.current.fill, none);
    assert.equal(look.sub.weight, '400');
    // aria-current="page" on a sub-item draws the same
    const asPage = await page.evaluate(() => {
      const el = document.querySelector('[data-size="current"]');
      el.setAttribute('aria-current', 'page');
      const c = getComputedStyle(el);
      const out = [c.color, c.fontWeight, c.backgroundColor];
      el.setAttribute('aria-current', 'true');
      return out;
    });
    assert.deepEqual(asPage, [look.current.color, look.current.weight, look.current.fill]);
    // under the pointer, a sub-item takes the item's fill
    await page.hover('[data-size="item"]');
    const itemHover = await page.evaluate(() => getComputedStyle(document.querySelector('[data-size="item"]')).backgroundColor);
    await page.hover('[data-size="subitem"]');
    const subHover = await page.evaluate(() => getComputedStyle(document.querySelector('[data-size="subitem"]')).backgroundColor);
    assert.notEqual(itemHover, none);
    assert.equal(subHover, itemHover);
    // Tab: the sub-item draws the item's ring
    await page.mouse.move(600, 600);
    const ring = async (sel) => {
      for (let i = 0; i < 8 && !(await page.evaluate((s) => document.activeElement === document.querySelector(s), sel)); i++) await page.keyboard.press('Tab');
      return page.evaluate((s) => { const c = getComputedStyle(document.querySelector(s)); return [c.outlineStyle, c.outlineWidth, c.outlineColor, c.outlineOffset].join(' '); }, sel);
    };
    const itemRing = await ring('[data-size="item"]');
    assert.match(itemRing, /^solid 2px/);
    assert.equal(await ring('[data-size="subitem"]'), itemRing);
  } finally { await page.close(); }
});

test('an item marked aria-current="true" draws as the page does, its icon too', async () => {
  const page = await open('tests/size/sidebar.html');
  try {
    const look = (current) => page.evaluate((current) => {
      const el = document.querySelector('[data-size="parent"]');
      if (current) el.setAttribute('aria-current', current); else el.removeAttribute('aria-current');
      const c = getComputedStyle(el), i = getComputedStyle(el.querySelector('.sheen-icon'));
      return { fill: c.backgroundColor, color: c.color, weight: c.fontWeight, icon: i.color };
    }, current);
    const set = await look('true');
    const pageLook = await look('page');
    const plain = await look(null);
    assert.deepEqual(set, pageLook);
    assert.notDeepEqual(set, plain);
    assert.equal(set.weight, '600');
  } finally { await page.close(); }
});
