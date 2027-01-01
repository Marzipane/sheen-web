// Builds dist/ from tokens/tokens.json and src/: node build.mjs [--check]
// - dist/sheen.css      tokens as CSS custom properties + every stylesheet in src/css, in name order
// - dist/sheen.min.css  the same without comments and spare whitespace
// - dist/sheen.js       src/js/sheen.js (and .min.js)
// - dist/sheen-typing.mjs  src/elements/05-typing.js as a module, with its types from src/types (0.17.0)
// - dist/sheen-elements.d.ts  the glyphs' names as the type GlyphName (0.17.1)
// With --check, nothing is written: it fails when dist/ is out of date (CI runs this).
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';

const tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const colorVars = (set) => Object.entries(set).map(([k, v]) => `--sheen-${kebab(k)}:${v};`).join('');
const numVars = (group, set, unit = 'px') => Object.entries(set).map(([k, v]) => `--sheen-${group}-${kebab(k)}:${v}${unit};`).join('');
// 0.8.0: Flutter sheen's SheenTint (the avatar fills), --sheen-tint-<name>. The same in light and dark, so set once on :root.
const tintVars = Object.entries(tokens.tint).map(([k, v]) => `--sheen-tint-${kebab(k)}:${v};`).join('');
// 0.17.0: a QR code's two colours, --sheen-qr-module and --sheen-qr-ground, the same in light and dark as well.
const qrVars = Object.entries(tokens.qr).map(([k, v]) => `--sheen-qr-${kebab(k)}:${v};`).join('');

// each spring also gives its duration alone, --sheen-motion-<spring>-duration (0.7.1), for a delay that waits out its
// transition (the sidebar drawer hides once it has slid out)
const motionVars = ({ springs, durationsMs, easing, pressScale }) =>
  Object.entries(springs).map(([k, v]) => `--sheen-motion-${k}:${v.durationMs}ms ${v.linear};--sheen-motion-${k}-duration:${v.durationMs}ms;`).join('') +
  Object.entries(durationsMs).map(([k, v]) => `--sheen-motion-${kebab(k)}:${v}ms;`).join('') +
  Object.entries(easing).map(([k, v]) => `--sheen-motion-${kebab(k)}:${v};`).join('') +
  `--sheen-motion-press-scale:${pressScale};`;
// Less motion: every spring becomes the plain cross-fade time and a pressed element stays its size.
const reducedMotionVars = ({ springs, durationsMs }) =>
  Object.keys(springs).map((k) => `--sheen-motion-${k}:${durationsMs.reducedFade}ms linear;--sheen-motion-${k}-duration:${durationsMs.reducedFade}ms;`).join('') + '--sheen-motion-press-scale:1;';

const tokenCss = `/* sheen-web tokens, generated from tokens/tokens.json (Flutter sheen ${tokens.flutterVersion}) */
:root{${colorVars(tokens.color.light)}${tintVars}${qrVars}${numVars('space', tokens.space)}${numVars('radius', tokens.radius)}${numVars('width', tokens.width)}${numVars('breakpoint', tokens.breakpoint)}${numVars('place', tokens.place, 'vh')}${numVars('time', tokens.time, 'ms')}${numVars('weight', tokens.weight, '')}${numVars('size', tokens.size)}${motionVars(tokens.motion)}color-scheme:light}
@media (prefers-reduced-motion:reduce){:root{${reducedMotionVars(tokens.motion)}}}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${colorVars(tokens.color.dark)}color-scheme:dark}}
:root[data-theme="dark"]{${colorVars(tokens.color.dark)}color-scheme:dark}
:root[data-theme="light"]{${colorVars(tokens.color.light)}color-scheme:light}
`;

// Breakpoints (0.14.0): a media or container query can't read a custom property, so a query in src/css that names one,
// @media (max-width:var(--sheen-breakpoint-narrow)), gets the token's value here. A name tokens.json lacks stops the build.
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const breakpoints = (f, text) => text.replace(/@(?:media|container)[^{]*/g, (query) => query.replace(/var\(--sheen-breakpoint-([a-z-]+)\)/g, (_, name) => {
  const px = tokens.breakpoint[camel(name)];
  if (px == null) throw new Error(`${f}: no breakpoint token "${name}" in tokens/tokens.json`);
  return px + 'px';
}));
const parts = readdirSync('src/css').filter((f) => f.endsWith('.css')).sort();
// Flags (0.16.0): each glyphs/flags/<code>.svg becomes .sheen-flag-<code>{background-image:url("data:…")} at the end of
// dist/sheen.css, so a flag needs no script and no file of its own (27-flag.css draws the box).
const svgData = (svg) => svg.trim().replace(/\s*\n\s*/g, ' ').replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23')
  .replace(/</g, '%3C').replace(/>/g, '%3E');
const flagCss = '/* flags, from glyphs/flags (build.mjs) */\n' + readdirSync('glyphs/flags').filter((f) => f.endsWith('.svg')).sort()
  .map((f) => `.sheen-flag-${f.slice(0, -4)}{background-image:url("data:image/svg+xml,${svgData(readFileSync('glyphs/flags/' + f, 'utf8'))}")}`)
  .join('\n') + '\n';
const css = tokenCss + parts.map((f) => `/* ${f} */\n` + breakpoints(f, readFileSync('src/css/' + f, 'utf8'))).join('\n') + '\n' + flagCss;
const minCss = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/:\s+/g, ':').replace(/;}/g, '}').trim();
const js = readFileSync('src/js/sheen.js', 'utf8');
const minJs = js.replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*\n/g, '\n').trim();

// icons: the Flutter sheen glyphs (icons/stroke, icons/filled, copied from Marzipane/sheen tool/icons) as a PHP map
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
const iconMap = (dir) => readdirSync(dir).filter((f) => f.endsWith('.svg')).sort()
  .map((f) => `    '${f.slice(0, -4)}' => '${inner(readFileSync(dir + '/' + f, 'utf8')).replace(/'/g, "\\'")}',`).join('\n');
const iconsPhp = `<?php\n\n// GENERATED by build.mjs from icons/ (the Flutter sheen glyphs). Do not edit by hand.\n\nreturn [\n  'stroke' => [\n${iconMap('icons/stroke')}\n  ],\n  'filled' => [\n${iconMap('icons/filled')}\n  ],\n];\n`;

// sheen elements (0.3.0): framework-free custom elements for app UIs (media, timeline, command palette, toasts, tour…).
// dist/sheen-elements.js = the glyph map (the sheen icons in icons/stroke + the media glyphs in glyphs/media) + every
// file in src/elements, in name order, inside one IIFE. Additive: dist/sheen.js is unchanged. TINTS (0.8.0): the tint
// names in SheenTint.all order (tokens.json "tint"), for <sheen-avatar>. TYPING_PAUSE_MS (0.17.0): tokens.json
// time.typingPause.
const svgBody = (svg) => inner(svg).replace(/\s*\n\s*/g, '');
const glyphs = {};
for (const dir of ['icons/stroke', 'glyphs/media', 'glyphs/app']) {
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.svg')).sort()) glyphs[f.slice(0, -4)] = svgBody(readFileSync(dir + '/' + f, 'utf8'));
}
// 0.7.0: the filled Flutter sheen icons (icons/filled) as "<name>-fill"; glyph() draws them filled, not stroked
const filled = {};
for (const f of readdirSync('icons/filled').filter((x) => x.endsWith('.svg')).sort()) {
  glyphs[f.slice(0, -4) + '-fill'] = svgBody(readFileSync('icons/filled/' + f, 'utf8'));
  filled[f.slice(0, -4) + '-fill'] = 1;
}
const elementFiles = existsSync('src/elements') ? readdirSync('src/elements').filter((f) => f.endsWith('.js')).sort() : [];
const elementsJs = `/*! sheen-web elements | MIT | https://github.com/Marzipane/sheen-web */
(function () {
'use strict';
if (typeof window === 'undefined' || window.sheenElements) return;
var GLYPHS = ${JSON.stringify(glyphs)};
var FILLED = ${JSON.stringify(filled)};
var TINTS = ${JSON.stringify(Object.keys(tokens.tint))};
var TYPING_PAUSE_MS = ${tokens.time.typingPause};
` + elementFiles.map((f) => `// ---- ${f}\n` + readFileSync('src/elements/' + f, 'utf8')).join('\n') + `
})();
`;
// 0.17.0: the typing of a search box as a module, the same source the elements carry, so a page's own code and its tests
// import the pause and the input method's handling where the elements aren't loaded.
const typingModule = `/*! sheen-web typing | MIT | https://github.com/Marzipane/sheen-web */
export const TYPING_PAUSE_MS = ${tokens.time.typingPause};
${readFileSync('src/elements/05-typing.js', 'utf8')}
export { searchAsYouType };
`;
// 0.17.1: the names of GLYPHS as a type, so a page's wrong name doesn't build. Only the type: a page that declares
// window.sheenElements for itself keeps its own words for it.
const elementsTypes = `/*! sheen-web elements | MIT | https://github.com/Marzipane/sheen-web */

/** A glyph the elements have: what <sheen-glyph name>, a menu entry's glyph and sheenElements.glyph() take. */
export type GlyphName =
${Object.keys(glyphs).sort().map((name) => `  | '${name}'`).join('\n')};
`;
const minElementsJs = elementsJs.replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*\n/g, '\n').trim();

const out = { 'dist/sheen.css': css, 'dist/sheen.min.css': minCss + '\n', 'dist/sheen.js': js, 'dist/sheen.min.js': minJs + '\n', 'resources/icons.php': iconsPhp,
  'dist/sheen-elements.js': elementsJs, 'dist/sheen-elements.min.js': minElementsJs + '\n',
  'dist/sheen-elements.d.ts': elementsTypes,
  'dist/sheen-typing.mjs': typingModule, 'dist/sheen-typing.d.mts': readFileSync('src/types/sheen-typing.d.mts', 'utf8') };
if (process.argv.includes('--check')) {
  const stale = Object.entries(out).filter(([p, s]) => !existsSync(p) || readFileSync(p, 'utf8') !== s).map(([p]) => p);
  if (stale.length) {
    console.error('dist/ is out of date, run node build.mjs: ' + stale.join(', '));
    process.exit(1);
  }
  console.log('dist/ is up to date');
} else {
  for (const [p, s] of Object.entries(out)) writeFileSync(p, s);
  console.log('built ' + Object.keys(out).join(', ') + ` (${(minCss.length / 1024).toFixed(1)} kB css min)`);
}
