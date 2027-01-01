// 0.17.1 in Chromium, in English light and Arabic dark: a menu, a button and a chip that ask for icons the kit doesn't have,
// every element hidden by its attribute, a search list with many two-line rows, and a line chart with one point. npm run
// test:browser (needs `npx playwright install chromium` once). What the elements draw: tests/elements/kit-0.17.1.test.mjs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = (p, query = '') => pathToFileURL(fileURLToPath(new URL('../../' + p, import.meta.url))).href + query;
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function open(p, query = '', { viewport = { width: 1280, height: 900 }, init } = {}) {
  const page = await browser.newPage({ viewport });
  page.said = [];
  page.on('console', (m) => { if (m.type() === 'error') page.said.push(m.text()); });
  page.on('pageerror', (e) => page.said.push('thrown: ' + e.message));
  await page.route(/^(?!file:)/, (r) => r.abort());
  if (init) await page.addInitScript(init);
  await page.goto(url(p, query), { waitUntil: 'load' });
  return page;
}
const near = (a, b, what, within = 0.5) => assert.ok(Math.abs(a - b) <= within, `${what}: ${a} against ${b}`);
const LANGS = [['', 'English light', false], ['?dir=rtl&theme=dark', 'Arabic dark', true]];

// ---- an icon name the kit doesn't have

for (const [query, lang, rtl] of LANGS) {
  test(`unknown glyph (${lang}): the menu shows and picks every entry, a button keeps its size, and each name is said once`, async () => {
    const page = await open('tests/size/unknown-glyph.html', query);
    try {
      await page.click('#menu>button');
      const words = rtl ? ['فتح الزيارة', 'فتح العميل', 'تذكرة جديدة', 'اتصال', 'حذف'] : ['Open visit', 'Open client', 'New ticket', 'Call', 'Delete'];
      assert.deepEqual(await page.locator('#menu .sheen-menu-item').allInnerTexts(), words);
      for (const name of words) assert.ok(await page.getByRole('menuitem', { name, exact: true }).isVisible(), name);
      const picked = page.evaluate(() => new Promise((done) => document.addEventListener('sheen-menu-select', (e) => done(e.detail.id), { once: true })));
      await page.getByRole('menuitem', { name: words[3], exact: true }).click();
      assert.equal(await picked, 'i3', 'an entry without its icon is picked as any other');
      const box = await page.evaluate(() => Object.fromEntries(['more', 'more-known', 'views', 'views-known'].map((id) => [id, document.querySelector(`#${id}>button`).getBoundingClientRect().toJSON()])));
      near(box.more.width, box['more-known'].width, 'the icon button is as wide as one with its icon');
      near(box.more.height, box['more-known'].height, 'and as tall');
      // an empty button has another baseline, which would push the button up and its line or table row apart
      const host = await page.evaluate(() => ['more', 'more-known'].map((id) => document.getElementById(id).getBoundingClientRect().height));
      near(host[0], host[1], 'its element takes the same room');
      near(box.more.top, box['more-known'].top, 'so the two stand in one line');
      near(box.views.height, box['views-known'].height, 'the control is as tall');
      assert.ok(box.views.width < box['views-known'].width, 'and takes no room for the icon it lacks');
      assert.equal(await page.getByRole('button', { name: rtl ? 'الرسائل' : 'Messages', exact: true }).count(), 1);
      assert.equal(await page.locator('#chip').innerText(), rtl ? 'متأخر' : 'Late');
      const said = page.said.map((line) => /"(no-such-\w+)"/.exec(line)?.[1] ?? line).sort();
      assert.deepEqual(said, ['no-such-bell', 'no-such-clock', 'no-such-dots', 'no-such-person', 'no-such-phone', 'no-such-star']);
    } finally { await page.close(); }
  });
}

// ---- the hidden attribute

// Every element the bundle defines, read from its own customElements.define() calls, so a new one can't be forgotten.
const DEFINED = () => {
  window.sheenDefined = [];
  const define = customElements.define;
  customElements.define = function (tag, ...rest) { window.sheenDefined.push(tag); return define.call(this, tag, ...rest); };
};

for (const [query, lang] of LANGS) {
  test(`hidden (${lang}): the attribute hides every element the kit defines, in each of its looks, and without it each shows`, async () => {
    const page = await open('tests/size/hidden.html', query, { init: DEFINED });
    try {
      const seen = await page.evaluate(() => window.sheenDefined.flatMap((tag) => {
        // what some of them need to draw anything, then the classes and variants that set a display of their own
        const base = { 'sheen-glyph': { name: 'play' }, 'sheen-qr-code': { text: 'a' } }[tag] ?? {};
        const looks = [{}, { variant: 'control' }, { variant: 'control', glyph: 'more' }, { class: 'sheen-glass' }, { class: 'sheen-small sheen-solid' }, { position: 'top' }];
        return looks.map((look) => {
          const el = document.createElement(tag);
          for (const [k, v] of Object.entries({ ...base, label: 'Name', ...look })) el.setAttribute(k, v);
          document.querySelector('main').append(el);
          const at = (hidden) => { el.hidden = hidden; return getComputedStyle(el).display; };
          const shown = at(false), hidden = at(true), again = at(false);
          el.remove();
          return { what: `${tag} ${JSON.stringify(look)}`, tag, shown, hidden, again };
        });
      }));
      assert.ok(new Set(seen.map((s) => s.tag)).size >= 23, 'every element was made');
      assert.deepEqual(seen.filter((s) => s.hidden !== 'none').map((s) => s.what), [], 'still on the page with hidden');
      assert.deepEqual(seen.filter((s) => s.shown === 'none' || s.again !== s.shown).map((s) => s.what), [], 'gone without hidden');
    } finally { await page.close(); }
  });
}
