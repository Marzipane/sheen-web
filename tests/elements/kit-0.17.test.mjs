// 0.17.0: a QR code, the count on an icon button, a search box that searches as the person types (also as the module
// dist/sheen-typing.mjs), and one tick for both directions. jsdom reads the rules, the codes and the events; the layout, the
// real keys and the pictures are in tests/browser/kit-0.17.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { page, plain, record } from './setup.mjs';
import { TYPING_PAUSE_MS, searchAsYouType } from '../../dist/sheen-typing.mjs';

const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const flat = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,])\s*/g, '$1');
const css = flat(read('dist/sheen.css'));
const tokens = JSON.parse(read('tokens/tokens.json'));
const has = (rule) => assert.ok(css.includes(rule), rule);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---- the QR code

// The expected codes come from another implementation, itself checked against npm qrcode 1.5.4 (byte mode, level M, its own
// pick of the mask), one row of modules per hexadecimal number, the first module the highest bit: one byte, an
// authenticator address (long enough for the version marks), and a text whose count takes 16 bits.
const SETUP = `otpauth://totp/Example%20App:dana%40example.com?secret=${'JBSWY3DPEHPK3PXP'.repeat(2)}&issuer=Example%20App`;
const DRAWN = {
  'version 1': { text: 'a', rows: `
    1fcb7f 105641 175a5d 17565d 17495d 104641 1fd57f 1800 1056ce 1303b9 5cd60 ab3ea 1a7bff 1905 1fce9e 104447 174e9c
    174be8 174bbb 1047e8 1fd526` },
  'version 7, an authenticator address': { text: SETUP, rows: `
    1fd8a507f97f 104c73894241 1751516eca5d 174e7b0aeb5d 174973fd575d 105cad1a4041 1fd55555557f b5136f00 146863fd5125
    11b4306a32af 1edcf9f81b19 14b904a01d1b 3674570d6d8 8a2b4e99a83 1dd6589001ad f858ac0f04a 127cfdfd1e1d 1d3d5d3a8802
    1a616dfdde39 3b43e8dc930 5f1a5f917f1 1d1f5f1f8319 195eff5fb95d 710091d2d1a 15f33dfd13f3 18afcb2ab881 6d5db8bf275
    91a64421160 7c51f5bff48 211312a2829 7179fbdb55 1b88ef34b74a 10e6bde15b4d 1890e370b8ac 1523fd30c55 f11cba3faeb
    13670ff577ff 15db131111 1fd73b54335d 1049a319a918 17450ff5ddf9 174eed309b29 175cd77a7915 10419f38de80 1fdbad549c61` },
  'version 11': { text: SETUP.repeat(2), rows: `
    1fd4ba447a4fa37f 1041f722c1cebb41 174b46b71d29f75d 1755b71af490655d 175b0c29f3c7065d 10562dad194f8441 1fd555555555557f
    1b462715304f00 1178022df9edb3f9 1a1a530032f796dc d51b9fa23fc3db8 1c2cbdb90f8de5b6 bd0c174bde137d6 c9ca8f0ab4faedc
    b7dec98e6bbdf64 1a9741552ef421b4 1bc0cbb632f8ee93 1e219e0a285e06dc 1b5b5b0e614b94f0 d1d2787955889b6 2e1451291a5bd5c
    1e1a8b3e6b4d2cc2 2df3b63272a2cf2 14a689fc82c71007 12c4ff95e7a15f5d 208a9eb9d2bd4f8 19cd63bd0e0af1c6 9130d592642a9fc
    1df08485f38d3df7 113db3d1167b710 95dd84752658550 715aa011f09b316 1bf751c7f3e1d1f5 189821bab86f1638 1f7737a7a5302204
    c223b2a6c9220a5 5e1aa84f14fd54d 1b246173a3ed975b 24f968292742c2d 1cbdeeea2c1cce46 f6bee3c73a9f5ed 17063c571a4786d2
    1bf2340f9cb4e328 1c9dc1ae4d2bf1c4 7d53567f96db487 28be1b8f0e41678 1476679a76b34d24 52281ebec9aedfe f68afa593e1b10e
    16a3d3f15977957e 7cbd0038b54ae90 1d21c65bbbbbd844 1e51a785f369fdf6 1de1bb1b4d9716 1fda4be15633495c 1040ba7f1abc5b15
    1756b825f67435f6 17434012e8de9541 174d1c4df9cfadee 10403d14841a6726 1fd382929b2938d7` },
};
const hex = (modules) => Array.from(modules, (row) => BigInt('0b' + Array.from(row, Number).join('')).toString(16));
// the dark modules an SVG path of boxes one module tall draws, read back into rows
function drawn(d, side) {
  const rows = Array.from({ length: side }, () => Array(side).fill(false));
  for (const [, x, y, w, back] of d.matchAll(/M(\d+) (\d+)h(\d+)v1h-(\d+)z/g)) {
    assert.equal(w, back);
    for (let c = 0; c < Number(w); c += 1) rows[y][Number(x) + c] = true;
  }
  assert.equal(d.replace(/M\d+ \d+h\d+v1h-\d+z/g, ''), '', 'nothing but boxes');
  return rows;
}

for (const [name, { text, rows }] of Object.entries(DRAWN)) {
  test(`QR code: known texts give the modules another encoder gives (${name})`, () => {
    assert.deepEqual(hex(page('').sheenElements.qrModules(text)), rows.trim().split(/\s+/));
  });
}

test('QR code: the text is UTF-8, the code grows with it, and a text no code holds is refused', () => {
  const { sheenElements: { qrModules }, RangeError: PageRangeError } = page('');
  // 14 bytes are the most version 1 holds at level M; an Arabic letter is two
  assert.equal(qrModules('a'.repeat(14)).length, 21);
  assert.equal(qrModules('ع'.repeat(7)).length, 21);
  assert.equal(qrModules('ع'.repeat(8)).length, 25);
  assert.equal(qrModules('a'.repeat(2331)).length, 177);
  assert.throws(() => qrModules('a'.repeat(2332)), PageRangeError);
});

const boxes = (el) => ({ side: Number(el.querySelector('svg').getAttribute('viewBox').split(' ')[2]), d: el.querySelector('.sheen-qr-modules').getAttribute('d') });

test('<sheen-qr-code>: draws its text\'s modules inside four light ones, on a ground of its own, named by its label', () => {
  const w = page(`<sheen-qr-code label="QR code of the setup link" text="${SETUP.replace(/&/g, '&amp;')}"></sheen-qr-code>`);
  const el = w.document.querySelector('sheen-qr-code'), svg = el.querySelector('svg');
  const { side, d } = boxes(el);
  assert.equal(side, 45 + 8);
  const seen = drawn(d, side);
  assert.deepEqual(hex(seen.slice(4, -4).map((row) => row.slice(4, -4))), DRAWN['version 7, an authenticator address'].rows.trim().split(/\s+/));
  assert.ok(seen.every((row, r) => row.every((dark, c) => !dark || (r > 3 && c > 3 && r < side - 4 && c < side - 4))), 'the quiet zone is light');
  // the ground covers the quiet zone too, under the modules
  const ground = svg.firstElementChild;
  assert.equal(ground.getAttribute('class'), 'sheen-qr-ground');
  assert.deepEqual([ground.getAttribute('width'), ground.getAttribute('height')], ['53', '53']);
  assert.equal(svg.lastElementChild.getAttribute('class'), 'sheen-qr-modules');
  assert.deepEqual([svg.getAttribute('role'), svg.getAttribute('aria-label')], ['img', 'QR code of the setup link']);
  assert.equal(el.style.getPropertyValue('--sheen-qr-side'), '53');
  // nothing in it asks a server for a picture
  assert.equal(el.querySelectorAll('img,image,use,iframe').length, 0);
});

test('<sheen-qr-code>: a text set as the property stays out of the markup, and goes with the element\'s text', () => {
  const w = page('<sheen-qr-code label="Code"></sheen-qr-code>');
  const el = w.document.querySelector('sheen-qr-code');
  assert.equal(el.childElementCount, 0, 'no text, no picture');
  el.text = 'secret-JBSWY3DP';
  assert.equal(el.text, 'secret-JBSWY3DP');
  assert.ok(!w.document.body.innerHTML.includes('JBSWY3DP'));
  const one = boxes(el).d;
  el.text = 'another';
  assert.notEqual(boxes(el).d, one);
  el.setAttribute('text', 'secret-JBSWY3DP');
  assert.equal(el.text, 'secret-JBSWY3DP', 'the later of the two holds');
  assert.equal(boxes(el).d, one);
  el.text = null;
  assert.equal(el.childElementCount, 0);
});

test('<sheen-qr-code>: a new label names the same picture; without one the picture is decorative', () => {
  const w = page('<sheen-qr-code text="https://example.com"></sheen-qr-code>');
  const el = w.document.querySelector('sheen-qr-code'), svg = el.querySelector('svg');
  assert.deepEqual([svg.getAttribute('aria-hidden'), svg.getAttribute('role'), svg.getAttribute('aria-label')], ['true', null, null]);
  el.setAttribute('label', 'رمز QR');
  assert.equal(el.querySelector('svg'), svg);
  assert.deepEqual([svg.getAttribute('aria-hidden'), svg.getAttribute('role'), svg.getAttribute('aria-label')], [null, 'img', 'رمز QR']);
  el.removeAttribute('label');
  assert.equal(svg.getAttribute('aria-hidden'), 'true');
});

test('<sheen-qr-code>: a text and a label set before the element is defined or on the page are drawn once it is', () => {
  const w = page('');
  const el = w.document.createElement('sheen-qr-code');
  el.text = 'https://example.com';
  el.setAttribute('label', 'Code');
  assert.equal(el.childElementCount, 0);
  w.document.body.append(el);
  assert.equal(el.querySelector('svg').getAttribute('aria-label'), 'Code');
  // moved, it keeps its picture
  const svg = el.querySelector('svg'), place = w.document.createElement('div');
  w.document.body.append(place);
  place.append(el);
  assert.equal(el.querySelector('svg'), svg);
});

test('<sheen-qr-code>: a text too long for a code leaves no picture and says so in an event', () => {
  const w = page('<sheen-qr-code text="https://example.com" label="Code"></sheen-qr-code>');
  const el = w.document.querySelector('sheen-qr-code'), said = record(el, 'sheen-qr-error');
  el.text = 'ع'.repeat(1166);
  assert.deepEqual(said, [{ bytes: 2332, most: 2331 }]);
  assert.equal(el.childElementCount, 0);
  el.text = 'https://example.com';
  assert.equal(el.childElementCount, 1);
  assert.equal(said.length, 1);
});

test('QR code: dark on light by two tokens that are the same in both themes; the ground is a shape, so a printer draws it', () => {
  assert.deepEqual(tokens.qr, { module: '#000000', ground: '#FFFFFF' });
  for (const name of ['--sheen-qr-module:#000000', '--sheen-qr-ground:#FFFFFF']) assert.equal(css.split(name).length - 1, 1, `${name} once, for both themes`);
  has('.sheen-qr-ground{fill:var(--sheen-qr-ground)}');
  has('.sheen-qr-modules{fill:var(--sheen-qr-module)}');
  assert.match(css, /sheen-qr-code\{[^}]*forced-color-adjust:none/);
});

test('QR code and icon count: hidden, neither shows (a page hides a secret\'s code once it is used)', () => {
  has('sheen-qr-code:empty,sheen-qr-code[hidden]{display:none}');
  has('.sheen-icon-count[hidden]{display:none}');
});

// ---- the count on an icon button

test('icon count: its size, weight and colours are tokens; the button frames it and a page\'s own position wins', () => {
  assert.deepEqual([tokens.size.iconCount, tokens.size.iconCountText, tokens.weight.count], [16, 11, 700]);
  has('--sheen-weight-count:700;');
  const rule = css.slice(css.indexOf('.sheen-icon-count{'));
  const body = rule.slice(0, rule.indexOf('}'));
  for (const part of ['inset-block-start:0', 'inset-inline-end:0', 'min-inline-size:var(--sheen-size-icon-count)', 'block-size:var(--sheen-size-icon-count)',
    'background:var(--sheen-deal-fill)', 'color:var(--sheen-on-accent)', 'font-size:var(--sheen-size-icon-count-text)', 'font-weight:var(--sheen-weight-count)']) assert.ok(body.includes(part), part);
  assert.doesNotMatch(body, /#[0-9a-f]{3}|rgb|\dpx|font-weight:\d/i, 'no literal size, weight or colour');
  has(':where(.sheen-icon-button:has(>.sheen-icon-count)){position:relative}');
  // the count of a control takes the same weight
  assert.match(css, /\.sheen-control-count\{[^}]*font-weight:var\(--sheen-weight-count\)/);
});

// ---- typing

// The kit's own code twice: in the elements and in the module an app imports.
const HOMES = {
  'the elements': (w) => w.sheenElements.searchAsYouType,
  'the module': () => searchAsYouType,
};
function typing(home, options) {
  const w = page('<input type="search">');
  const field = w.document.querySelector('input'), said = [];
  const stop = HOMES[home](w)(field, (text) => said.push(text), options);
  return { w, field, said, stop,
    type(text, init = {}) { field.value = text; field.dispatchEvent(new w.InputEvent('input', { bubbles: true, ...init })); },
    press(key, init = {}) { return field.dispatchEvent(new w.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })); },
    fire(type) { field.dispatchEvent(new w.Event(type)); },
    compose(type) { field.dispatchEvent(new w.CompositionEvent(type, { bubbles: true })); } };
}

for (const home of Object.keys(HOMES)) {
  test(`search as you type (${home}): one search once the typing pauses, with the text as typed`, async () => {
    const t = typing(home, { pause: 40 });
    t.type('ma');
    await wait(15);
    t.type('maria ');
    assert.deepEqual(t.said, []);
    await wait(80);
    assert.deepEqual(t.said, ['maria ']);
  });

  test(`search as you type (${home}): Enter searches at once, and neither the pause nor the browser's "search" event asks again`, async () => {
    const t = typing(home, { pause: 30 });
    t.type('rosa');
    t.press('Enter');
    t.fire('search');
    assert.deepEqual(t.said, ['rosa']);
    await wait(60);
    assert.deepEqual(t.said, ['rosa']);
    // Enter again asks again: the person wants the newest rows
    t.press('Enter');
    t.fire('search');
    assert.deepEqual(t.said, ['rosa', 'rosa']);
  });

  test(`search as you type (${home}): the field's clear button searches at once`, async () => {
    const t = typing(home, { pause: 30 });
    t.type('rosa');
    t.press('Enter');
    // Firefox fires no "search" for Enter, so the next one here is the clear button's
    t.type('');
    t.fire('search');
    assert.deepEqual(t.said, ['rosa', '']);
    await wait(60);
    assert.deepEqual(t.said, ['rosa', '']);
    // a field another part of the page changed: "search" for a text Enter didn't ask for is a search of its own
    t.type('omar');
    t.press('Enter');
    t.field.value = '';
    t.fire('search');
    assert.deepEqual(t.said, ['rosa', '', 'omar', '']);
  });

  test(`search as you type (${home}): an input method's word is one change, and its Enter ends the word alone`, async () => {
    const t = typing(home, { pause: 20 });
    t.compose('compositionstart');
    t.type('مر', { isComposing: true });
    t.type('مرح', {}); // a browser that leaves isComposing out
    t.press('Enter', { isComposing: true });
    t.press('Enter', { keyCode: 229 });
    await wait(50);
    assert.deepEqual(t.said, []);
    t.field.value = 'مرحبا';
    t.compose('compositionend');
    await wait(50);
    assert.deepEqual(t.said, ['مرحبا']);
  });

  test(`search as you type (${home}): Enter asks once when the search writes the field, trimmed or empty`, async () => {
    for (const [write, left] of [[(text) => text.trim(), 'abc'], [() => '', '']]) {
      const w = page('<input type="search">'), field = w.document.querySelector('input'), said = [];
      HOMES[home](w)(field, (text) => { said.push(text); field.value = write(text); }, { pause: 20 });
      field.value = 'abc ';
      field.dispatchEvent(new w.InputEvent('input', { bubbles: true }));
      field.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      field.dispatchEvent(new w.Event('search'));
      await wait(50);
      assert.deepEqual([said, field.value], [['abc '], left]);
    }
  });

  test(`search as you type (${home}): a word the browser never ends is ended by leaving the field or by a plain key`, async () => {
    // a script that sets another text, or moves the field, stops the input method and no compositionend comes
    for (const end of [(t) => t.fire('blur'), (t) => t.press('o')]) {
      const t = typing(home, { pause: 20 });
      t.compose('compositionstart');
      t.type('ma', { isComposing: true });
      t.field.value = '';
      end(t);
      t.type('omar');
      await wait(50);
      assert.deepEqual(t.said, ['omar']);
    }
  });

  test(`search as you type (${home}): leaving the field after a finished word asks nothing more`, async () => {
    const t = typing(home, { pause: 20 });
    t.compose('compositionstart');
    t.type('مرحبا', { isComposing: true });
    t.compose('compositionend');
    await wait(50);
    t.fire('blur');
    await wait(50);
    assert.deepEqual(t.said, ['مرحبا']);
  });

  test(`search as you type (${home}): stopped, it ends the pause that is out and hears nothing more`, async () => {
    const t = typing(home, { pause: 20 });
    t.type('ro');
    t.stop();
    t.type('rosa');
    t.press('Enter');
    t.fire('search');
    t.compose('compositionend');
    await wait(50);
    assert.deepEqual(t.said, []);
  });
}

test('typing: one pause for the module, the elements, the lookup and the scope picker, from time.typingPause', () => {
  const pause = tokens.time.typingPause;
  assert.equal(pause, 250);
  assert.equal(TYPING_PAUSE_MS, pause);
  const w = page('');
  assert.equal(w.sheenElements.TYPING_PAUSE_MS, pause);
  has(`--sheen-time-typing-pause:${pause}ms;`);
  // no element names a pause of its own
  for (const f of readdirSync(new URL('../../src/elements', import.meta.url))) {
    const code = read('src/elements/' + f).replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(code, /\b250\b/, f);
    if (f !== '05-typing.js') assert.doesNotMatch(code, /compositionstart|keyCode === 229/, f);
  }
  // without an option the default holds, and 0 is a pause of its own
  const seen = [];
  const timers = w.setTimeout;
  w.setTimeout = (fn, ms) => { seen.push(ms); return timers(fn, 0); };
  w.document.body.innerHTML = '<input><input>';
  const [one, two] = w.document.querySelectorAll('input');
  w.eval('window.start = (el, o) => sheenElements.searchAsYouType(el, () => {}, o)');
  w.start(one);
  w.start(two, { pause: 0 });
  for (const el of [one, two]) el.dispatchEvent(new w.InputEvent('input'));
  assert.deepEqual(seen, [pause, 0]);
});

// ---- a lookup and a scope picker used more than once

test('elements: no field takes the name of a method of its class or of a class it extends', () => {
  // A field set to a string hides the method behind it: 0.17.0's lookup had a method the select's type-ahead overwrote.
  const classes = new Map();
  let written = 0;
  for (const f of readdirSync(new URL('../../src/elements', import.meta.url))) {
    const code = read('src/elements/' + f).replace(/^\s*\/\/.*$/gm, '');
    written += code.match(/^\s*class \w+ extends/gm)?.length ?? 0;
    for (const [, pad, name, parent, body] of code.matchAll(/^( *)class (\w+) extends (\w+) \{\n([\s\S]*?)\n\1\}/gm)) {
      const own = (start) => [...body.matchAll(new RegExp(`^${pad}  ${start}(\\w+)\\(`, 'gm'))].map((m) => m[1]);
      const setters = own('set ');
      classes.set(name, { parent, methods: [...own('(?:async )?'), ...own('get ').filter((g) => !setters.includes(g))],
        fields: [...body.matchAll(/\b(?:this|self)\.(\w+)\s*=(?!=)/g)].map((m) => m[1]) });
    }
  }
  assert.equal(classes.size, written, 'every class is read');
  assert.ok(classes.get('SheenLookup').methods.includes('ask') && classes.get('SheenSelect').fields.includes('typed'), 'methods and fields are read');
  for (const name of classes.keys()) {
    const chain = [];
    for (let c = name; classes.has(c); c = classes.get(c).parent) chain.push(classes.get(c));
    const methods = new Set(chain.flatMap((c) => c.methods));
    assert.deepEqual([...new Set(chain.flatMap((c) => c.fields))].filter((f) => methods.has(f)), [], name);
  }
});

const PEOPLE = [['a', 'Aaron'], ['b', 'Bella'], ['o', 'Omar'], ['r', 'Rosa']].map(([value, label]) => ({ value, label }));
for (const many of [false, true]) {
  test(`lookup (${many ? 'multiple' : 'single'}): opened, closed and opened again, it searches each time and Enter picks what it found`, async () => {
    const w = page(`<sheen-lookup name="who" label="Who" delay="5"${many ? ' multiple' : ''}></sheen-lookup>`);
    const el = w.document.querySelector('sheen-lookup'), asked = [];
    el.addEventListener('sheen-lookup-query', (e) => {
      asked.push(e.detail.query);
      e.detail.respond(PEOPLE.filter((p) => p.label.toLowerCase().includes(e.detail.query)));
    });
    await wait(0);
    const picked = [];
    for (const [text, value] of [['om', 'o'], ['rosa', 'r'], ['be', 'b']]) {
      el.open();
      const input = el.querySelector('.sheen-select-input');
      input.value = text;
      input.dispatchEvent(new w.InputEvent('input', { bubbles: true }));
      await wait(40);
      assert.equal(el.querySelectorAll('.sheen-select-option').length, 1, `${text}: the rows it found`);
      input.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      picked.push(value);
      assert.deepEqual(plain(el.values).sort(), many ? [...picked].sort() : [value]);
      el.close();
    }
    assert.deepEqual(asked, ['', 'om', '', 'rosa', '', 'be']);
  });
}

function scope() {
  const w = page('<div id="one"><sheen-scope-picker label="Who" all-label="All" chosen-label="Only" except-label="Except" search-label="Search" delay="5"></sheen-scope-picker></div><div id="two"></div>');
  const el = w.document.querySelector('sheen-scope-picker'), asked = [];
  const found = (q) => [{ id: 'g', label: 'People', total: 4, items: PEOPLE.map((p) => ({ id: p.value, label: p.label })).filter((i) => i.label.toLowerCase().includes(q)) }];
  el.groups = found('');
  el.addEventListener('sheen-scope-query', (e) => { asked.push(e.detail.query); e.detail.respond(found(e.detail.query)); });
  return { w, el, asked, input: el.querySelector('.sheen-scope-search'), mode: (m) => { const r = el.querySelector(`input[value="${m}"]`); r.checked = true; r.dispatchEvent(new w.Event('change', { bubbles: true })); },
    type(text, init = {}) { this.input.value = text; this.input.dispatchEvent(new w.InputEvent('input', { bubbles: true, ...init })); },
    names: () => [...el.querySelectorAll('.sheen-scope-item')].map((r) => r.textContent) };
}

test('scope picker: its search closed with All and opened again, or moved on the page, asks each time', async () => {
  const s = scope();
  for (const [text, name, home] of [['om', 'Omar', 'two'], ['rosa', 'Rosa', 'one'], ['be', 'Bella', 'two']]) {
    s.mode('only');
    s.type(text);
    await wait(40);
    assert.deepEqual(s.names(), [name]);
    s.mode('all');
    assert.equal(s.el.querySelector('.sheen-scope-body').hidden, true);
    s.w.document.getElementById(home).append(s.el);
  }
  assert.deepEqual(s.asked, ['om', 'rosa', 'be']);
});

test('scope picker: an input method\'s word is one change, and its Enter asks nothing again', async () => {
  const s = scope();
  s.mode('only');
  s.input.dispatchEvent(new s.w.CompositionEvent('compositionstart', { bubbles: true }));
  for (const half of ['o', 'om']) s.type(half, { isComposing: true });
  await wait(40);
  assert.deepEqual(s.asked, []);
  s.input.value = 'omar';
  s.input.dispatchEvent(new s.w.CompositionEvent('compositionend', { bubbles: true }));
  await wait(40);
  assert.deepEqual(s.asked, ['omar']);
  // after an error Enter asks again; the Enter that ends a word doesn't
  s.el.addEventListener('sheen-scope-query', (e) => { e.stopImmediatePropagation(); s.asked.push(e.detail.query); e.detail.respond(Promise.reject(new Error('offline'))); }, { capture: true });
  s.type('rosa');
  await wait(40);
  const enter = (init) => s.input.dispatchEvent(new s.w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...init }));
  enter({ isComposing: true });
  enter({ keyCode: 229 });
  assert.deepEqual(s.asked, ['omar', 'rosa']);
  enter({});
  assert.deepEqual(s.asked, ['omar', 'rosa', 'rosa']);
});

test('typing: the module\'s types name what it exports', async () => {
  const module = await import('../../dist/sheen-typing.mjs');
  const types = read('dist/sheen-typing.d.mts');
  assert.deepEqual(plain([...types.matchAll(/export declare (?:const|function) (\w+)/g)].map((m) => m[1]).sort()), Object.keys(module).sort());
  assert.ok(JSON.parse(read('package.json')).files.includes('dist'));
});

// ---- the tick

const TICKS = ['.sheen-check input:checked::after', '.sheen-picker-option[aria-selected="true"]::after', '[aria-selected="true"]>.sheen-select-check::after,.sheen-filter-option input[type="checkbox"]:checked::after',
  '.sheen-date-preset[aria-checked="true"]>.sheen-date-tick::after'];

test('ticks: each is drawn left to right, whatever the page\'s direction, and Arabic turns none of them', () => {
  for (const sel of TICKS) {
    const at = css.indexOf(sel + '{content:"";direction:ltr;');
    assert.ok(at >= 0, sel);
    const body = css.slice(at, css.indexOf('}', at));
    assert.match(body, /border-inline-start:2(\.5)?px solid/);
    assert.match(body, /transform:translateY\(-\dpx\) rotate\(-45deg\)$/);
  }
  for (const m of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    if (m[1].includes('[dir="rtl"]') && /check|picker-option|date-(?:tick|preset)/.test(m[1])) assert.doesNotMatch(m[2], /rotate|(?:^|;)direction:/, m[1]);
  }
  // the kit keeps to logical sides (tests/Feature/DistTest.php)
  assert.doesNotMatch(css, /(margin|padding|border)-(left|right)\s*:|[{;](left|right)\s*:|text-align\s*:\s*(left|right)/);
});

// ---- the docs and the release

test('docs: the elements page shows a QR code, an icon button with its count and a search box that searches as you type', () => {
  const html = read('docs/elements.html');
  assert.match(html, /<sheen-qr-code [^>]*label="[^"]+"/);
  assert.match(html, /class="sheen-icon-button[^"]*"[^>]*aria-label="[^"]*\d[^"]*"[^>]*>.*?<span class="sheen-icon-count" aria-hidden="true">\d+<\/span>/);
  assert.match(html, /sheenElements\.searchAsYouType\(/);
  const readme = read('README.md');
  for (const part of ['`<sheen-qr-code>` (0.17.0)', '`.sheen-icon-count` (0.17.0)', 'dist/sheen-typing.mjs', '`--sheen-time-typing-pause`', '`--sheen-weight-count`']) assert.ok(readme.includes(part), part);
});

test('0.17.0: the version, in package.json, the elements and the elements page; the docs bundles are dist’s', () => {
  assert.equal(JSON.parse(read('package.json')).version, '0.17.0');
  assert.equal(JSON.parse(read('package-lock.json')).version, '0.17.0');
  assert.equal(page('').sheenElements.version, '0.17.0');
  assert.match(read('docs/elements.html'), /sheen elements <span class="sheen-footnote sheen-secondary">0\.17\.0<\/span>/);
  for (const f of ['sheen.min.css', 'sheen.min.js', 'sheen-elements.min.js']) assert.equal(read('docs/' + f), read('dist/' + f), f);
  assert.match(read('CHANGELOG.md'), /^# Changelog\n\n## 0\.17\.0\n/);
});

test('CI: no checkout keeps its token for the steps after it, and CI may only read the repo', () => {
  for (const f of ['ci.yml', 'release.yml']) {
    const steps = read('.github/workflows/' + f).split(/\n\s+- (?=uses|run|name|if)/).filter((s) => s.startsWith('uses: actions/checkout@'));
    assert.ok(steps.length > 0, f);
    for (const step of steps) assert.match(step, /with: \{ persist-credentials: false \}/, f);
  }
  assert.match(read('.github/workflows/ci.yml'), /\npermissions:\n  contents: read\n/);
});
