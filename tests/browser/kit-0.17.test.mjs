// 0.17.0 in Chromium, each in English light and Arabic dark: a QR code's size, colours and name, the count on an icon
// button's corner, one tick for both directions, and a search box under real keys and a real input method. npm run
// test:browser (needs `npx playwright install chromium` once). The codes and the rules: tests/elements/kit-0.17.test.mjs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = (p, query = '') => pathToFileURL(fileURLToPath(new URL('../../' + p, import.meta.url))).href + query;
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function open(p, query = '', viewport = { width: 1280, height: 900 }) {
  const page = await browser.newPage({ viewport });
  await page.route(/^(?!file:)/, (r) => r.abort());
  await page.goto(url(p, query), { waitUntil: 'load' });
  return page;
}
const near = (a, b, what, within = 0.5) => assert.ok(Math.abs(a - b) <= within, `${what}: ${a} against ${b}`);
const LANGS = [['', 'English light', false], ['?dir=rtl&theme=dark', 'Arabic dark', true]];

for (const [query, lang, rtl] of LANGS) {
  test(`QR code (${lang}): 200px wide, wider for a long address, never wider than its place, and square`, async () => {
    const page = await open('tests/size/qr-code.html', query);
    try {
      const m = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('sheen-qr-code')].map((el) => {
        const svg = el.querySelector('svg'), box = svg.getBoundingClientRect();
        return [el.id, { side: svg.viewBox.baseVal.width, width: box.width, height: box.height, host: el.getBoundingClientRect().width }];
      })));
      assert.deepEqual([m.setup.side, m.long.side], [53, 101]);
      near(m.setup.width, 200, 'the setup code');
      near(m.long.width, 101 * 3, 'three pixels a module for the long address');
      near(m.narrow.width, 180, 'the long address in a narrow place');
      for (const [id, code] of Object.entries(m)) { near(code.width, code.height, `${id} is square`); near(code.width, code.host, `${id} fills its element`); }
    } finally { await page.close(); }
  });

  test(`QR code (${lang}): black on white on the screen, in print and in forced colours; a picture named by its label`, async () => {
    const page = await open('tests/size/qr-code.html', query);
    try {
      const fills = () => page.evaluate(() => ['.sheen-qr-ground', '.sheen-qr-modules'].map((s) => getComputedStyle(document.querySelector(s)).fill));
      for (const media of [{ media: 'screen' }, { media: 'print' }, { media: 'screen', forcedColors: 'active' }]) {
        await page.emulateMedia(media);
        assert.deepEqual(await fills(), ['rgb(255, 255, 255)', 'rgb(0, 0, 0)'], JSON.stringify(media));
      }
      await page.emulateMedia({ media: 'screen', forcedColors: 'none' });
      assert.equal(await page.getByRole('img', { name: rtl ? 'رمز QR لرابط الإعداد' : 'QR code of the setup link' }).count(), 1);
      assert.equal(await page.getByRole('img').count(), 3, 'the one without a label is decorative');
    } finally { await page.close(); }
  });

  test(`icon count (${lang}): 16px tall on the button's top end corner, wider with more digits; the button keeps its size`, async () => {
    const page = await open('tests/size/icon-count.html', query);
    try {
      const m = await page.evaluate(() => {
        const box = (el) => el.getBoundingClientRect().toJSON();
        const probe = (value) => { const s = document.createElement('span'); s.style.color = value; document.body.append(s); const c = getComputedStyle(s).color; s.remove(); return c; };
        const look = getComputedStyle(document.querySelector('#regular .sheen-icon-count'));
        return { look: [look.fontSize, look.fontWeight, look.backgroundColor, look.color], want: ['11px', '700', probe('var(--sheen-deal-fill)'), probe('var(--sheen-on-accent)')],
          placed: getComputedStyle(document.getElementById('placed')).position, none: box(document.getElementById('none')),
          buttons: Object.fromEntries(['regular', 'compact', 'many', 'placed'].map((id) => [id, { button: box(document.getElementById(id)), count: box(document.querySelector(`#${id} .sheen-icon-count`)) }])) };
      });
      assert.deepEqual(m.look, m.want);
      for (const [id, { button, count }] of Object.entries(m.buttons)) {
        near(count.top, button.top, `${id}: top`);
        if (rtl) near(count.left, button.left, `${id}: end edge`);
        else near(count.right, button.right, `${id}: end edge`);
        near(count.height, 16, `${id}: height`);
      }
      near(m.buttons.regular.count.width, 16, 'one figure is a circle');
      assert.ok(m.buttons.many.count.width > m.buttons.compact.count.width && m.buttons.compact.count.width > 16);
      near(m.buttons.compact.button.width, m.none.width, 'the button is as wide as without a count');
      near(m.buttons.regular.button.width, 44, 'the 44px button');
      assert.equal(m.placed, 'absolute');
    } finally { await page.close(); }
  });

  test(`search as you type (${lang}): real keys give one search a pause, one for Enter and one for a cleared field`, async () => {
    const page = await open('tests/size/search-typing.html', query);
    try {
      const said = () => page.$$eval('#log li', (all) => all.map((li) => JSON.parse(li.textContent)));
      const settled = async (count) => { await page.waitForFunction((n) => document.querySelectorAll('#log li').length >= n, count); await page.waitForTimeout(400); return said(); };
      await page.click('#field');
      await page.keyboard.type('mar');
      assert.deepEqual(await settled(1), ['mar']);
      await page.keyboard.type('ia');
      await page.keyboard.press('Enter');
      assert.deepEqual(await settled(2), ['mar', 'maria'], 'Enter asks once, with the browser\'s own search event after it');
      // Esc clears a search field in Chromium, as its clear button does
      await page.keyboard.press('Escape');
      assert.equal(await page.inputValue('#field'), '');
      assert.deepEqual(await settled(3), ['mar', 'maria', '']);
    } finally { await page.close(); }
  });

  test(`search as you type (${lang}): nothing is asked while an input method composes a word`, async () => {
    const page = await open('tests/size/search-typing.html', query);
    try {
      const said = () => page.$$eval('#log li', (all) => all.map((li) => JSON.parse(li.textContent)));
      const cdp = await page.context().newCDPSession(page);
      await page.click('#field');
      await cdp.send('Input.imeSetComposition', { text: 'مر', selectionStart: 2, selectionEnd: 2 });
      await cdp.send('Input.imeSetComposition', { text: 'مرح', selectionStart: 3, selectionEnd: 3 });
      assert.equal(await page.inputValue('#field'), 'مرح');
      await page.waitForTimeout(500);
      assert.deepEqual(await said(), []);
      await cdp.send('Input.insertText', { text: 'مرحبا' });
      await page.waitForFunction(() => document.querySelectorAll('#log li').length > 0);
      assert.deepEqual(await said(), ['مرحبا']);
    } finally { await page.close(); }
  });
}

for (const theme of ['light', 'dark']) {
  test(`ticks (${theme}): Arabic draws each of the ticks pixel for pixel as English does`, async () => {
    const shots = {};
    for (const dir of ['ltr', 'rtl']) {
      const page = await open('tests/size/tick.html', `?theme=${theme}&dir=${dir}`);
      try {
        assert.equal(await page.evaluate(() => getComputedStyle(document.body).direction), dir);
        shots[dir] = {};
        for (const tick of await page.$$('[data-tick]')) shots[dir][await tick.getAttribute('data-tick')] = (await tick.screenshot()).toString('base64');
        // the picker's tick is no element: the 15px at the end of its row, which hold the 11px tick with 2px on both sides,
        // without the row's round corners
        const row = await (await page.$('.sheen-picker-option')).boundingBox();
        const pad = await page.$eval('.sheen-picker-option', (el) => parseFloat(getComputedStyle(el).paddingInlineEnd));
        const x = dir === 'rtl' ? row.x + pad : row.x + row.width - pad - 15;
        shots[dir].picker = (await page.screenshot({ clip: { x, y: row.y + 12, width: 15, height: row.height - 24 } })).toString('base64');
      } finally { await page.close(); }
    }
    assert.deepEqual(Object.keys(shots.ltr).sort(), ['check', 'filter', 'picker', 'preset', 'select-many', 'select-one']);
    for (const name of Object.keys(shots.ltr)) assert.equal(shots.rtl[name], shots.ltr[name], `the ${name} tick`);
  });
}
