// 0.16.3 in Chromium: a top toaster keeps clear of the page head, and a select with wrap shows a long value whole. Both
// are layout, so they run here and not in jsdom. npm run test:browser (needs `npx playwright install chromium` once).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const url = (p, query = '') => pathToFileURL(fileURLToPath(new URL('../../' + p, import.meta.url))).href + query;
let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

async function open(p, query, viewport = { width: 1280, height: 900 }) {
  const page = await browser.newPage({ viewport });
  await page.route(/^(?!file:)/, (r) => r.abort());
  await page.goto(url(p, query), { waitUntil: 'load' });
  return page;
}

const VARIANTS = [['English light', ''], ['Arabic dark', '&dir=rtl&theme=dark']];
const WIDTHS = [600, 1024, 1280, 1440, 1920, 2560];

// Where the toast stays once it has slid in, the head's controls, the app bar and the measures the rule reads, in px.
async function toastPlace(page) {
  await page.waitForSelector('.sheen-toast');
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  return page.evaluate(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, right: r.right, bottom: r.bottom }; };
    const toaster = document.querySelector('sheen-toaster');
    // a custom property's length, as the toaster reads it
    const px = (name) => { const s = document.createElement('div'); s.style.cssText = `position:absolute;inline-size:var(${name})`; toaster.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w; };
    const actions = document.querySelector('.sheen-page-head-actions');
    const panel = [...document.querySelectorAll('sheen-side-panel')].find((p) => !p.hidden);
    return {
      toast: box(toaster.querySelector('.sheen-toast')),
      controls: [...actions.children].filter((el) => el.getClientRects().length).map(box),
      actions: actions.children.length ? box(actions) : null,
      bar: box(document.querySelector('header')),
      panel: panel ? box(panel) : null,
      end: px('--sheen-toaster-end'),
      min: px('--sheen-space-min'),
      m: px('--sheen-space-m'),
      vw: window.innerWidth,
      wide: document.documentElement.scrollWidth,
      rtl: getComputedStyle(document.documentElement).direction === 'rtl',
    };
  });
}

// How far apart two boxes are: the larger of the gaps on the four sides, negative when they overlap.
const apart = (a, b) => Math.max(b.x - a.right, a.x - b.right, b.y - a.bottom, a.y - b.bottom);

for (const [name, query] of VARIANTS) {
  for (const width of WIDTHS) {
    test(`toaster under a page head, ${name}, ${width}px: the two-line toast keeps --sheen-space-m under the head's buttons and •••`, async () => {
      const page = await open('tests/size/toaster-head.html', '?x=1' + query, { width, height: 1000 });
      try {
        const s = await toastPlace(page);
        assert.ok(s.controls.length === 3, 'two buttons and the •••');
        for (const c of s.controls) assert.ok(apart(s.toast, c) >= s.min, `toast ${JSON.stringify(s.toast)} and ${JSON.stringify(c)}`);
        // the toast sits --sheen-space-m under the actions, never closer to the bar than the toaster's own top
        const want = Math.max(s.bar.bottom + s.m, s.actions.bottom + s.m);
        assert.ok(Math.abs(s.toast.y - want) < 0.5, `${s.toast.y} against ${want}`);
        // still at the end edge, whole in the window, and the page gets no sideways scroll
        if (s.rtl) assert.ok(Math.abs(s.toast.x - s.end) < 0.5, `${s.toast.x}`);
        else assert.ok(Math.abs(s.vw - s.toast.right - s.end) < 0.5, `${s.toast.right}`);
        assert.ok(s.toast.x >= 0 && s.toast.right <= s.vw);
        assert.ok(s.wide <= s.vw, `${s.wide} against ${s.vw}`);
      } finally { await page.close(); }
    });
  }

  test(`toaster with no head buttons, ${name}: the toast keeps its place under the app bar, as before`, async () => {
    const page = await open('tests/size/toaster-head.html', '?actions=none' + query, { width: 1440, height: 1000 });
    try {
      const s = await toastPlace(page);
      assert.equal(s.controls.length, 0);
      assert.ok(Math.abs(s.toast.y - (s.bar.bottom + s.m)) < 0.5, `${s.toast.y} against ${s.bar.bottom + s.m}`);
    } finally { await page.close(); }
  });

  test(`toaster beside an open side panel, ${name}: the toast sits at the panel's start edge and under the head's buttons`, async () => {
    const page = await open('tests/size/toaster-head.html', '?open=default' + query, { width: 1440, height: 1000 });
    try {
      const s = await toastPlace(page);
      assert.ok(s.panel, 'the panel is open');
      // beside the panel (0.15.0): the toaster's end gap before the panel's start edge
      if (s.rtl) assert.ok(Math.abs(s.toast.x - s.panel.right - s.end) < 0.5, `${s.toast.x} and ${s.panel.right}`);
      else assert.ok(Math.abs(s.panel.x - s.toast.right - s.end) < 0.5, `${s.toast.right} and ${s.panel.x}`);
      for (const c of s.controls) assert.ok(apart(s.toast, c) >= s.min, `toast ${JSON.stringify(s.toast)} and ${JSON.stringify(c)}`);
      assert.ok(Math.abs(s.toast.y - Math.max(s.bar.bottom + s.m, s.actions.bottom + s.m)) < 0.5);
    } finally { await page.close(); }
  });

  test(`toaster over a scrolled page, ${name}: the toast keeps clear of the head and stays under the app bar`, async () => {
    const page = await open('tests/size/toaster-head.html', '?scroll=40' + query, { width: 1440, height: 1000 });
    try {
      assert.ok(await page.evaluate(() => document.querySelector('main').scrollTop) > 0, 'the content area scrolled');
      const s = await toastPlace(page);
      for (const c of s.controls) assert.ok(apart(s.toast, c) >= s.min, `toast ${JSON.stringify(s.toast)} and ${JSON.stringify(c)}`);
      // it takes the scrolled head's place, never above the toaster's own top
      assert.ok(Math.abs(s.toast.y - Math.max(s.bar.bottom + s.m, s.actions.bottom + s.m)) < 0.5, `${s.toast.y} and ${s.actions.bottom}`);
    } finally { await page.close(); }
  });
}

// The docs pages load the minified bundle (docs/sheen.min.css): the same rules hold there.
for (const [name, query] of [['English', '?state=toast&lang=en'], ['Arabic dark', '?state=toast&lang=ar&theme=dark']]) {
  test(`docs/app-page.html, ${name}: its top toast keeps clear of the page head's Add and •••`, async () => {
    const page = await open('docs/app-page.html', query, { width: 1440, height: 900 });
    try {
      await page.waitForSelector('.sheen-toast');
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
      const s = await page.evaluate(() => {
        const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, right: r.right, bottom: r.bottom }; };
        return { toast: box(document.querySelector('.sheen-toast')), controls: [...document.querySelector('.sheen-page-head-actions').children].map(box) };
      });
      assert.equal(s.controls.length, 2);
      for (const c of s.controls) assert.ok(apart(s.toast, c) >= 8, `toast ${JSON.stringify(s.toast)} and ${JSON.stringify(c)}`);
    } finally { await page.close(); }
  });
}

test('docs/elements.html: the select with wrap shows its long value whole', async () => {
  const page = await open('docs/elements.html');
  try {
    await page.waitForFunction(() => document.querySelector('sheen-select[wrap] .sheen-select-value'));
    const v = await page.evaluate(() => {
      const host = document.querySelector('sheen-select[wrap]');
      const el = host.querySelector('.sheen-select-value');
      // a field as narrow as a record form's column, whatever room the docs grid gives it
      host.style.inlineSize = '200px';
      const out = { text: el.textContent, fits: el.scrollWidth <= el.clientWidth };
      // the same field without wrap cuts it: the example needs the option
      host.removeAttribute('wrap');
      out.cutWithout = el.scrollWidth > el.clientWidth;
      host.setAttribute('wrap', '');
      return out;
    });
    assert.equal(v.text, '7 days, to a different reviewer than the first one');
    assert.ok(v.fits, 'whole with wrap');
    assert.ok(v.cutWithout, 'cut without wrap');
  } finally { await page.close(); }
});

// Each probed select: its box, its words and whether they fit, the lines they take, the chevron and the trigger.
async function selects(page) {
  await page.waitForFunction(() => customElements.get('sheen-select') && document.querySelectorAll('.sheen-select-trigger').length >= 6);
  return page.evaluate(() => {
    const out = {};
    for (const host of document.querySelectorAll('sheen-select[data-probe]')) {
      const words = host.querySelector('.sheen-select-value, .sheen-select-placeholder');
      const range = document.createRange();
      range.selectNodeContents(words);
      const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
      const r = host.getBoundingClientRect(), w = words.getBoundingClientRect();
      const chevron = host.querySelector('.sheen-select-chevron').getBoundingClientRect();
      const trigger = host.querySelector('.sheen-select-trigger').getBoundingClientRect();
      const c = getComputedStyle(host);
      out[host.dataset.probe] = {
        text: words.textContent, fits: words.scrollWidth <= words.clientWidth, lines,
        height: r.height, middle: r.top + r.height / 2, chevronMiddle: chevron.top + chevron.height / 2,
        start: { words: [w.left, w.right], trigger: [trigger.left, trigger.right] },
        padding: [c.paddingBlockStart, c.paddingInlineStart], weight: getComputedStyle(words).fontWeight,
        overflow: getComputedStyle(words).textOverflow,
      };
    }
    out.rtl = getComputedStyle(document.documentElement).direction === 'rtl';
    out.words = W;
    return out;
  });
}

for (const [name, query] of [['English light', '?lang=en&theme=light'], ['Arabic dark', '?lang=ar&theme=dark']]) {
  test(`select wrap, ${name}: a long value runs onto more lines and shows whole, the chevron on the field's middle`, async () => {
    const page = await open('tests/size/select-wrap.html', query);
    try {
      const s = await selects(page);
      for (const probe of ['wrap', 'wrap-control']) {
        const f = s[probe];
        assert.equal(f.text, s.words.long, probe);
        assert.ok(f.fits, `${probe}: the value is not cut`);
        assert.ok(f.lines >= 2, `${probe}: ${f.lines} lines`);
        assert.ok(f.height > s.short.height, `${probe}: the field grows (${f.height} over ${s.short.height})`);
        assert.ok(Math.abs(f.chevronMiddle - f.middle) < 0.5, `${probe}: chevron ${f.chevronMiddle}, field ${f.middle}`);
        // the words start on the reading side of the trigger: left in English, right in Arabic
        const [wl, wr] = f.start.words, [tl, tr] = f.start.trigger;
        assert.ok(s.rtl ? Math.abs(wr - tr) < 0.5 : Math.abs(wl - tl) < 0.5, `${probe}: ${wl}-${wr} in ${tl}-${tr}`);
      }
      assert.equal(s['wrap-control'].weight, '700', 'a Filters panel control keeps its bold value');
      // the field keeps its padding; a long placeholder shows whole too
      assert.deepEqual(s.wrap.padding, s.cut.padding);
      assert.equal(s['wrap-placeholder'].text, s.words.none);
      assert.ok(s['wrap-placeholder'].fits && s['wrap-placeholder'].lines >= 2, 'the placeholder is whole');
    } finally { await page.close(); }
  });

  test(`select without wrap, ${name}: the value stays on one line and a long one ends in an ellipsis, as before`, async () => {
    const page = await open('tests/size/select-wrap.html', query);
    try {
      const s = await selects(page);
      assert.equal(s.cut.lines, 1);
      assert.equal(s.cut.fits, false, 'the long value is cut');
      assert.equal(s.cut.overflow, 'ellipsis');
      assert.equal(s.cut.height, s.short.height, 'the field keeps its one-line height');
      // a value that fits looks the same with wrap and without
      assert.equal(s['wrap-short'].lines, 1);
      assert.equal(s['wrap-short'].height, s.short.height);
    } finally { await page.close(); }
  });
}
