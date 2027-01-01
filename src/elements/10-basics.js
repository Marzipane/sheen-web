// <sheen-glyph name="play" size="20" label="Play">
//   A sheen glyph. Without label it is decorative (aria-hidden); with label it is an image with that name. A name the kit
//   doesn't have draws nothing, and a label is still read out (0.17.1).
class SheenGlyph extends HTMLElement {
  static get observedAttributes() { return ['name', 'size', 'label']; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    var name = this.getAttribute('name');
    if (!name) return;
    var label = this.getAttribute('label'), svg = glyphOrNone(name, this.getAttribute('size') || 20, label);
    var said = !svg && label ? h('span', { class: 'sheen-visually-hidden', role: 'img', 'aria-label': label }) : null;
    this.replaceChildren.apply(this, [svg, said].filter(Boolean));
  }
}
define('sheen-glyph', SheenGlyph);

// <sheen-progress-ring value="0.42" size="56" label="Rendering" show-value indeterminate>
//   A round progress indicator. value is 0..1; without value (or with indeterminate) it spins (it holds still under
//   reduced motion). role=progressbar with aria-valuenow 0..100; label names it for screen readers.
class SheenProgressRing extends HTMLElement {
  static get observedAttributes() { return ['value', 'size', 'label', 'indeterminate', 'show-value']; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  get value() { var v = parseFloat(this.getAttribute('value')); return isNaN(v) ? null : clamp(v, 0, 1); }
  set value(v) { this.setAttribute('value', String(v)); }
  render() {
    var size = parseFloat(this.getAttribute('size')) || 48, stroke = Math.max(3, size / 12), r = (size - stroke) / 2;
    var circ = 2 * Math.PI * r, v = this.value, spin = v == null || this.hasAttribute('indeterminate');
    this.setAttribute('role', 'progressbar');
    this.setAttribute('aria-valuemin', '0');
    this.setAttribute('aria-valuemax', '100');
    if (spin) this.removeAttribute('aria-valuenow'); else this.setAttribute('aria-valuenow', String(Math.round(v * 100)));
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.classList.toggle('sheen-spin', spin);
    this.style.setProperty('--sheen-ring-size', size + 'px');
    var dash = spin ? circ * 0.28 : circ * v;
    this.innerHTML = '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle class="sheen-ring-track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"/>' +
      '<circle class="sheen-ring-value" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke +
      '" stroke-dasharray="' + dash + ' ' + circ + '"/></svg>';
    if (this.hasAttribute('show-value') && !spin) {
      this.appendChild(h('span', { class: 'sheen-ring-text sheen-num', 'aria-hidden': 'true', text: Math.round(v * 100) + '%' }));
    }
  }
}
define('sheen-progress-ring', SheenProgressRing);

// <sheen-drop-zone accept="video/*,.mkv" multiple label="Drop a video here" hint="or press Enter to choose a file">
//   A large target for dropping files or choosing them (Enter, Space or a click opens the file chooser). Fires
//   "sheen-files" with detail.files (an array of File). Children are kept and shown under the words.
class SheenDropZone extends HTMLElement {
  connectedCallback() {
    if (this.input) return;
    var self = this;
    this.input = h('input', { type: 'file', class: 'sheen-visually-hidden', tabindex: '-1', 'aria-hidden': 'true' });
    if (this.getAttribute('accept')) this.input.setAttribute('accept', this.getAttribute('accept'));
    if (this.hasAttribute('multiple')) this.input.multiple = true;
    this.input.addEventListener('change', function () { self.take(self.input.files); self.input.value = ''; });
    var extra = Array.prototype.slice.call(this.childNodes);
    var face = h('div', { class: 'sheen-drop-face' },
      glyphOrNone(this.getAttribute('glyph') || 'upload', 30),
      h('span', { class: 'sheen-drop-label', text: this.getAttribute('label') || '' }),
      this.getAttribute('hint') ? h('span', { class: 'sheen-drop-hint', text: this.getAttribute('hint') }) : null);
    extra.forEach(function (n) { face.appendChild(n); });
    this.replaceChildren(face, this.input);
    this.setAttribute('role', 'button');
    this.setAttribute('tabindex', this.getAttribute('tabindex') || '0');
    this.setAttribute('aria-label', [this.getAttribute('label'), this.getAttribute('hint')].filter(Boolean).join(', '));
    this.addEventListener('click', function (e) { if (e.target !== self.input && !self.hasAttribute('disabled')) self.input.click(); });
    this.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !self.hasAttribute('disabled')) { e.preventDefault(); self.input.click(); }
    });
    this.addEventListener('dragover', function (e) { e.preventDefault(); self.classList.add('sheen-over'); });
    this.addEventListener('dragleave', function () { self.classList.remove('sheen-over'); });
    this.addEventListener('drop', function (e) {
      e.preventDefault();
      self.classList.remove('sheen-over');
      if (!self.hasAttribute('disabled') && e.dataTransfer) self.take(e.dataTransfer.files);
    });
  }
  take(list) {
    var files = Array.prototype.slice.call(list || []);
    if (!this.hasAttribute('multiple')) files = files.slice(0, 1);
    if (files.length) emit(this, 'sheen-files', { files: files });
  }
}
define('sheen-drop-zone', SheenDropZone);

// <sheen-toaster close-label="Dismiss" max="3">  — an aria-live region that queues toasts.
//   toaster.show({title, message, tone: 'info'|'success'|'warning'|'danger', timeout: ms (0 = stays),
//                 action: {label, onClick}}) → id;  toaster.dismiss(id).
//   sheenElements.toast(options) uses the first <sheen-toaster> on the page (and adds one if there is none).
//   Pointer over a toast or focus inside it pauses its timer. At most max are shown; the rest wait their turn.
//   position="top" moves to the start edge of an open <sheen-side-panel> and back when it closes (0.15.0, CSS only).
//   position="top" keeps clear of the page head (0.16.3): each new toast puts the toaster under the head actions it
//   would touch, as the page stands at that moment (see place()).
class SheenToaster extends HTMLElement {
  connectedCallback() {
    var self = this;
    // where focus was before it went into a toast: closing a toast that holds focus gives it back there (0.7.0)
    if (!this.onFocus) this.onFocus = function (e) { if (e.target && e.target.nodeType === 1 && !self.contains(e.target)) self.back = e.target; };
    document.addEventListener('focusin', this.onFocus);
    this.setAttribute('role', 'region');
    this.setAttribute('aria-live', 'polite');
    if (!this.getAttribute('aria-label') && this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.queue = this.queue || [];
  }
  show(opts) {
    opts = opts || {};
    this.queue = this.queue || [];
    var id = uid('toast'), item = { id: id, opts: opts };
    this.queue.push(item);
    this.pump();
    return id;
  }
  pump() {
    var max = parseInt(this.getAttribute('max'), 10) || 3;
    while (this.querySelectorAll('.sheen-toast').length < max && this.queue.length) this.mount(this.queue.shift());
  }
  mount(item) {
    var self = this, o = item.opts, tone = o.tone || 'info', top = this.getAttribute('position') === 'top';
    // A glyph (0.7.0) replaces the tone's dot. At the top, as Flutter sheen's toast: the action is a link, a press on the
    // toast closes it, and its close button shows only while it has keyboard focus. Esc on any toast closes it. A danger
    // toast's action (Retry) is a small button there too (0.14.0), as the app mockups draw a step that failed.
    var link = top && tone !== 'danger';
    var mark = o.glyph ? glyphOrNone(o.glyph, 18) : null;
    if (mark) mark.classList.add('sheen-toast-glyph'); else mark = h('span', { class: 'sheen-toast-dot', 'aria-hidden': 'true' });
    var node = h('div', { class: 'sheen-toast sheen-glass sheen-toast-' + tone, id: item.id, role: tone === 'danger' ? 'alert' : 'status' },
      mark,
      h('div', { class: 'sheen-toast-text' },
        o.title ? h('b', { text: o.title }) : null,
        o.message ? h('span', { class: 'sheen-secondary', text: o.message }) : null),
      o.action ? h('button', { type: 'button', class: link ? 'sheen-link-button' : 'sheen-button sheen-small', text: o.action.label,
        onclick: function () { try { o.action.onClick(); } finally { self.dismiss(item.id); } } }) : null,
      h('button', { type: 'button', class: 'sheen-icon-button sheen-toast-close' + (top ? ' sheen-focus-only' : ''), 'aria-label': this.getAttribute('close-label') || '',
        onclick: function () { self.dismiss(item.id); } }, glyph('close', 18)));
    if (top) node.addEventListener('click', function (e) { if (!e.target.closest('button')) self.dismiss(item.id); });
    node.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); self.dismiss(item.id); } });
    this.appendChild(node);
    this.place();
    var timeout = o.timeout == null ? 5000 : o.timeout;
    if (timeout > 0) {
      var left = timeout, started = Date.now(), timer = null;
      var run = function () { started = Date.now(); timer = setTimeout(function () { self.dismiss(item.id); }, left); };
      var hold = function () { clearTimeout(timer); left -= Date.now() - started; };
      node.addEventListener('pointerenter', hold);
      node.addEventListener('pointerleave', run);
      node.addEventListener('focusin', hold);
      node.addEventListener('focusout', run);
      run();
    }
  }
  // 0.16.3: where a top toaster stands, worked out each time a toast comes, from the page as it is then (scrolled or not,
  // at any width). From the toaster's own top (--sheen-toaster-top), it moves --sheen-space-m under the actions of each
  // page head its toasts would reach: a .sheen-page-head whose actions (.sheen-page-head-actions with something drawn)
  // are in the window, across the toaster's width, taken from the top down. A move that would take the toasts out of the
  // bottom of the window is left out, so a head below the fold, or a second head low in the window, never pushes them
  // off screen. The answer is --sheen-toaster-under-head on the toaster, which 28-toaster-head.css reads; with no move
  // the property goes and the toaster sits at its own top. A scroll or a resize while the toasts are up leaves them where
  // they are; the next toast places them again.
  place() {
    if (this.getAttribute('position') !== 'top') return;
    this.style.removeProperty('--sheen-toaster-under-head');
    var own = this.getBoundingClientRect(), style = getComputedStyle(this);
    var gap = parseFloat(style.getPropertyValue('--sheen-space-m')) || 0, top = parseFloat(style.top);
    if (!own.height || isNaN(top)) return;
    var view = window.innerHeight, y = own.top, heads = [];
    Array.prototype.forEach.call(document.querySelectorAll('.sheen-page-head-actions'), function (el) {
      var actions = el.getBoundingClientRect(), head = (el.closest('.sheen-page-head') || el).getBoundingClientRect();
      if (actions.height > 0 && actions.bottom > 0 && actions.top < view && head.right > own.left && head.left < own.right) {
        heads.push({ top: head.top, bottom: actions.bottom });
      }
    });
    heads.sort(function (a, b) { return a.top - b.top; });
    heads.forEach(function (r) {
      var under = r.bottom + gap;
      if (y < under && y + own.height + gap > r.top && under + own.height <= view) y = under;
    });
    // the toaster's top is from its containing block, which is the window unless a parent makes another one
    if (y > own.top) this.style.setProperty('--sheen-toaster-under-head', (y - (own.top - top)) + 'px');
  }
  disconnectedCallback() { if (this.onFocus) document.removeEventListener('focusin', this.onFocus); }
  dismiss(id) {
    var node = this.querySelector('#' + id), held = !!node && node.contains(document.activeElement);
    this.queue = (this.queue || []).filter(function (q) { return q.id !== id; });
    if (node) node.remove();
    if (held && this.back && this.back.isConnected) this.back.focus();
    this.pump();
  }
}
define('sheen-toaster', SheenToaster);
