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

// Every toast has slid in.
const settle = (page) => page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
// One more toast from the fixture, once it has slid in.
async function toastNow(page) {
  await page.evaluate(() => window.showToast());
  await settle(page);
}
// The toaster's toasts go, as a press or their timer takes them.
const clearToasts = (page) => page.evaluate(() => {
  const t = document.querySelector('sheen-toaster');
  for (const n of [...t.querySelectorAll('.sheen-toast')]) t.dismiss(n.id);
});
const scrollTo = (page, y) => page.evaluate((y) => { document.querySelector('main').scrollTop = y; }, y);

// Where the newest toast and the whole stack stay once they have slid in, each drawn head's actions and controls (the
// first head's apart, as most tests read it), the app bar and the toaster's measures, in px.
async function toastPlace(page) {
  await page.waitForSelector('.sheen-toast');
  await settle(page);
  return page.evaluate(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, right: r.right, bottom: r.bottom }; };
    const toaster = document.querySelector('sheen-toaster');
    // a custom property's length, as the toaster reads it
    const px = (name) => { const s = document.createElement('div'); s.style.cssText = `position:absolute;inline-size:var(${name})`; toaster.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w; };
    const heads = [...document.querySelectorAll('.sheen-page-head-actions')].filter((el) => el.getClientRects().length)
      .map((el) => ({ box: box(el), controls: [...el.children].filter((c) => c.getClientRects().length).map(box) }));
    const panel = [...document.querySelectorAll('sheen-side-panel')].find((p) => !p.hidden);
    const toasts = [...toaster.querySelectorAll('.sheen-toast')];
    return {
      toast: box(toasts[toasts.length - 1]),
      count: toasts.length,
      stack: box(toaster),
      heads,
      controls: heads[0].controls,
      actions: heads[0].box,
      bar: box(document.querySelector('header')),
      panel: panel ? box(panel) : null,
      end: px('--sheen-toaster-end'),
      min: px('--sheen-space-min'),
      m: px('--sheen-space-m'),
      vw: window.innerWidth,
      vh: window.innerHeight,
      wide: document.documentElement.scrollWidth,
      rtl: getComputedStyle(document.documentElement).direction === 'rtl',
    };
  });
}

// How far apart two boxes are: the larger of the gaps on the four sides, negative when they overlap.
const apart = (a, b) => Math.max(b.x - a.right, a.x - b.right, b.y - a.bottom, a.y - b.bottom);
// The whole stack keeps at least --sheen-space-min from every control of every head on the page.
const clear = (s) => {
  for (const c of s.heads.flatMap((h) => h.controls)) assert.ok(apart(s.stack, c) >= s.min, `toasts ${JSON.stringify(s.stack)} and ${JSON.stringify(c)}`);
};
// The toaster's own top under the app bar, and the place --sheen-space-m under a head's actions where that is lower.
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 0.5, `${what}: ${a} against ${b}`);
const under = (s, actions) => Math.max(s.bar.bottom + s.m, actions.bottom + s.m);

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

  // Each new toast takes its place from the page as it is then: the toaster drew once at the top, the page scrolls, and
  // the next toast comes. 80px leaves the head's actions in the window, 148px tucks them under the app bar, 400px takes
  // the head out of sight; the toast follows each, never above the toaster's own top.
  for (const scroll of [80, 148, 400]) {
    test(`toaster, a toast after a ${scroll}px scroll, ${name}: it stands where the scrolled head leaves room`, async () => {
      const page = await open('tests/size/toaster-head.html', '?toast=later' + query, { width: 1440, height: 1000 });
      try {
        await toastNow(page);
        const first = await toastPlace(page);
        near(first.toast.y, under(first, first.actions), 'the first toast');
        await clearToasts(page);
        await scrollTo(page, scroll);
        await toastNow(page);
        const s = await toastPlace(page);
        assert.equal(await page.evaluate(() => document.querySelector('main').scrollTop), scroll);
        near(s.toast.y, under(s, s.actions), 'the toast after the scroll');
        clear(s);
      } finally { await page.close(); }
    });
  }

  // 40px leaves the head's actions in the window at the first draw, 300px takes the head out of sight
  for (const scroll of [40, 300]) {
    test(`toaster, a page drawn ${scroll}px scrolled and then scrolled back up, ${name}: the next toast clears the head's •••`, async () => {
      const page = await open('tests/size/toaster-head.html', `?scroll=${scroll}` + query, { width: 1440, height: 1000 });
      try {
        const first = await toastPlace(page);
        near(first.toast.y, under(first, first.actions), 'the toast over the scrolled page');
        await clearToasts(page);
        await scrollTo(page, 0);
        await toastNow(page);
        const s = await toastPlace(page);
        near(s.toast.y, s.actions.bottom + s.m, 'the toast after scrolling back');
        clear(s);
      } finally { await page.close(); }
    });
  }

  test(`toaster, a second toast while the first is up, ${name}: the stack keeps clear of the head and in the window`, async () => {
    const page = await open('tests/size/toaster-head.html', '?x=1' + query, { width: 1440, height: 1000 });
    try {
      await toastNow(page);
      const s = await toastPlace(page);
      assert.equal(s.count, 2);
      near(s.stack.y, s.actions.bottom + s.m, 'the stack');
      clear(s);
      assert.ok(s.stack.bottom <= s.vh);
    } finally { await page.close(); }
  });

  test(`toaster, a toast after the window narrows, ${name}: it stands under the head's folded row of buttons`, async () => {
    const page = await open('tests/size/toaster-head.html', '?x=1' + query, { width: 1440, height: 1000 });
    try {
      const wide = await toastPlace(page);
      await clearToasts(page);
      await page.setViewportSize({ width: 600, height: 1000 });
      await toastNow(page);
      const s = await toastPlace(page);
      assert.ok(s.actions.bottom > wide.actions.bottom, 'the buttons took a row of their own');
      near(s.toast.y, s.actions.bottom + s.m, 'the toast at 600px');
      clear(s);
    } finally { await page.close(); }
  });

  test(`toaster with two page heads, ${name}: under the first head at the top, under the second once it is the one in reach`, async () => {
    const page = await open('tests/size/toaster-head.html', '?heads=2&toast=later' + query, { width: 1440, height: 1000 });
    try {
      await toastNow(page);
      let s = await toastPlace(page);
      assert.equal(s.heads.length, 2);
      near(s.toast.y, s.heads[0].box.bottom + s.m, 'under the first head');
      clear(s);
      assert.ok(s.stack.bottom <= s.vh);
      // scroll the second head up to just under the app bar: the next toast stands under it
      await clearToasts(page);
      await page.evaluate(() => {
        const main = document.querySelector('main');
        const second = document.querySelectorAll('.sheen-page-head-actions')[1].getBoundingClientRect();
        main.scrollTop += second.top - document.querySelector('header').getBoundingClientRect().bottom - 20;
      });
      await toastNow(page);
      s = await toastPlace(page);
      near(s.toast.y, s.heads[1].box.bottom + s.m, 'under the second head');
      clear(s);
      assert.ok(s.stack.bottom <= s.vh);
    } finally { await page.close(); }
  });

  for (const push of [700, 1200]) {
    test(`toaster with the head ${push > 1000 ? 'below the fold' : 'low in the window'} (${push}px above it), ${name}: the toast keeps the toaster's top, whole in the window`, async () => {
      const page = await open('tests/size/toaster-head.html', `?push=${push}` + query, { width: 1440, height: 1000 });
      try {
        const s = await toastPlace(page);
        near(s.toast.y, s.bar.bottom + s.m, 'the toaster\'s top');
        assert.ok(s.stack.bottom <= s.vh, `${s.stack.bottom} in ${s.vh}`);
        clear(s);
      } finally { await page.close(); }
    });
  }

  test(`toaster in a window too short for the toast under the head, ${name}: it keeps the toaster's top, whole in the window`, async () => {
    const page = await open('tests/size/toaster-head.html', '?x=1' + query, { width: 1440, height: 240 });
    try {
      const s = await toastPlace(page);
      assert.ok(s.actions.bottom + s.m + (s.stack.bottom - s.stack.y) > s.vh, 'no room under the head');
      near(s.toast.y, s.bar.bottom + s.m, 'the toaster\'s top');
      assert.ok(s.stack.bottom <= s.vh);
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
  await page.waitForFunction(() => customElements.get('sheen-select') && document.querySelectorAll('.sheen-select-trigger').length >= 7);
  return page.evaluate(() => {
    const out = {};
    for (const host of document.querySelectorAll(':is(sheen-select,sheen-lookup)[data-probe]')) {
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
      for (const probe of ['wrap', 'wrap-control', 'wrap-lookup']) {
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
