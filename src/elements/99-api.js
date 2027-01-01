// window.sheenElements: the version, the glyphs and a toast shortcut.
//   sheenElements.glyph(name, size?, label?) → <svg>, and throws for a name the kit doesn't have
//   sheenElements.glyphNames() → [names]; dist/sheen-elements.d.ts has them as the type GlyphName (0.17.1)
//   sheenElements.toast({title, message, tone, timeout, action}) → id   (uses or adds a <sheen-toaster>)
//   sheenElements.fmtTime(seconds, precise?) → "1:05"
//   sheenElements.isCommandKey(keydownEvent) → true for Ctrl K or ⌘K, by the key's place, as the palette's hotkey reads
//   it (0.16.0): a page that makes its palette on the first press calls preventDefault() on that press itself.
//   sheenElements.searchAsYouType(field, search, {pause}) → stop (0.17.0): search(text) once the typing pauses, on Enter and
//   on the field's clear button (05-typing.js); sheenElements.TYPING_PAUSE_MS is that pause.
//   sheenElements.qrModules(text) → a QR code's modules, row by row, true for dark (0.17.0, 80-qr-code.js).
//   sheenElements.paintRange(input) sets --sheen-range-fill from the value; every <input class="sheen-range"> on the
//   page is painted this way on its own (when added and on each input), so the filled part follows the thumb.
//   A busy table (0.16.0): while a .sheen-table has aria-busy="true", its rows hold shimmer shapes or old values, so each
//   of its tbody is inert (out of the accessibility tree, out of Tab and presses) until the table is no longer busy. A
//   tbody the page made inert itself stays as the page left it, also when the page sets inert while the table loads: the
//   kit only takes away the inert it set (0.16.1). One polite status line (role status, visually hidden) says the busy
//   table's loading words, its data-loading-label (0.16.1; the table's aria-label stays its name and is never said
//   there), once when a table starts to load, and empties when none is busy. The line joins the page empty and gets its
//   words a frame later, so a screen reader knows the live region before it changes, on the first load too (0.16.1).
function paintRange(r) {
  var min = parseFloat(r.min), max = parseFloat(r.max), v = parseFloat(r.value);
  if (isNaN(min)) min = 0;
  if (isNaN(max)) max = 100;
  r.style.setProperty('--sheen-range-fill', (max > min ? Math.round(clamp((v - min) / (max - min), 0, 1) * 10000) / 100 : 0) + '%');
}
function paintRangesIn(root) {
  if (root.nodeType !== 1) return;
  if (root.matches('input.sheen-range')) paintRange(root);
  Array.prototype.forEach.call(root.querySelectorAll('input.sheen-range'), paintRange);
}
document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('input.sheen-range')) paintRange(e.target); }, true);
if (window.MutationObserver) {
  new MutationObserver(function (list) {
    list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, paintRangesIn); });
  }).observe(document.documentElement, { childList: true, subtree: true });
}
if (document.body) paintRangesIn(document.body);

// busyBodies: the tbody the kit made inert, and only those; busyStatus: the status line, busyStatusReady once the page
// has drawn it with the line in it (busyStatusJoin counts its arrivals, so only the last one's frame makes it ready)
var busyBodies = [], busyStatus = null, busyStatusReady = false, busyStatusJoin = 0, busyObserver = null;
function afterFrame(fn) {
  if (window.requestAnimationFrame) window.requestAnimationFrame(function () { setTimeout(fn, 0); });
  else setTimeout(fn, 0);
}
function syncBusyRows() {
  var busy = Array.prototype.slice.call(document.querySelectorAll('.sheen-table[aria-busy="true"]'));
  var bodies = [];
  busy.forEach(function (t) {
    Array.prototype.forEach.call(t.tBodies, function (b) {
      bodies.push(b);
      if (!b.hasAttribute('inert')) { b.setAttribute('inert', ''); if (busyBodies.indexOf(b) < 0) busyBodies.push(b); }
    });
  });
  busyBodies = busyBodies.filter(function (b) {
    if (b.isConnected && bodies.indexOf(b) >= 0) return true;
    b.removeAttribute('inert');
    return false;
  });
  var words = '';
  for (var i = 0; i < busy.length && !words; i++) words = busy[i].getAttribute('data-loading-label') || '';
  if (!busyStatus) {
    if (!words) return;
    busyStatus = h('div', { role: 'status', class: 'sheen-visually-hidden', 'data-sheen-busy-status': '' });
  }
  if (!busyStatus.isConnected) {
    if (!words) return;
    // A live region speaks when what it holds changes, and a screen reader may miss words that come with the region
    // itself: the line joins the page empty, and the words follow once the page has drawn it.
    busyStatus.textContent = '';
    busyStatusReady = false;
    document.body.appendChild(busyStatus);
    var join = ++busyStatusJoin;
    afterFrame(function () {
      if (join !== busyStatusJoin) return;
      busyStatusReady = true;
      syncBusyTables();
    });
    return;
  }
  if (busyStatusReady && busyStatus.textContent !== words) busyStatus.textContent = words;
}
// The kit's own changes (inert, the status line) come back to the watcher as records: it drops them, so a record of inert
// that reaches it is the page's.
function syncBusyTables() {
  syncBusyRows();
  if (busyObserver) busyObserver.takeRecords();
}
if (window.MutationObserver) {
  busyObserver = new MutationObserver(function (list) {
    list.forEach(function (m) {
      // the page set inert on rows the kit holds: they are the page's now, and stay inert when the load ends
      if (m.attributeName !== 'inert' || !m.target.hasAttribute('inert')) return;
      var at = busyBodies.indexOf(m.target);
      if (at >= 0) busyBodies.splice(at, 1);
    });
    syncBusyTables();
  });
  busyObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-busy', 'data-loading-label', 'inert'] });
}
if (document.body) syncBusyTables();

window.sheenElements = {
  version: VERSION,
  glyph: glyph,
  glyphNames: function () { return Object.keys(GLYPHS).sort(); },
  fmtTime: fmtTime,
  paintRange: paintRange,
  isCommandKey: isCommandKey,
  TYPING_PAUSE_MS: TYPING_PAUSE_MS,
  searchAsYouType: searchAsYouType,
  qrModules: qrModules,
  toast: function (opts) {
    var t = document.querySelector('sheen-toaster');
    if (!t) { t = document.createElement('sheen-toaster'); document.body.appendChild(t); }
    return t.show(opts);
  }
};
