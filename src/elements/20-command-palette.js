// <sheen-command-palette label="Command bar" placeholder="Type a command or search…" hotkey
//                        empty="Nothing found" submit-label="Run “@q”">
//   A ⌘K palette in a modal <dialog>: one text box over a grouped list. The list is a listbox the box controls
//   (aria-activedescendant), so ↑ ↓ move (and wrap), Ctrl+Home and Ctrl+End reach the ends, PageDown and PageUp move 10
//   rows, Enter picks, Esc closes. The empty box lists every item; typing filters on label, hint and keywords and lists
//   every match (0.11.1; up to 0.11.0 it drew the first 60).
//   palette.items = [{id, group, label, hint, keywords, glyph, disabled, reason, hideUntilTyped}] (reason is shown when
//   disabled; an item with hideUntilTyped shows only once something is typed).
//   palette.open(text?) / palette.close() / palette.value.
//   With submit-label, a first row runs what was typed as free text ("@q" is the text) and fires "sheen-submit"
//   {text}; picking an item fires "sheen-select" {item, text}. With hotkey, ⌘K / Ctrl+K opens and closes it anywhere, a
//   text field too: the palette listens before the page does (capture), finds the K by its place on the keyboard, so an
//   Arabic or Russian layout works, and keeps the browser's own Ctrl+K search from opening (0.16.0). A page that makes its
//   palette later, on the first press, catches that press itself with sheenElements.isCommandKey(event).
//   An item's shortcut is one cap ("?") or a list of keys pressed together or one after the other, ["G", "H"], drawn as
//   "G + H" (0.16.0).
//   Put extra content (a plan preview, sample prompts) in palette.aside: it is shown under the list.
class SheenCommandPalette extends HTMLElement {
  connectedCallback() {
    if (this.dialog) return;
    var self = this, listId = uid('cmd-list');
    this._items = this._items || [];
    this.active = 0;
    this.input = h('input', { type: 'text', class: 'sheen-cmd-input', role: 'combobox', 'aria-expanded': 'true',
      'aria-controls': listId, 'aria-autocomplete': 'list', autocomplete: 'off', spellcheck: 'false',
      placeholder: this.getAttribute('placeholder') || '', 'aria-label': this.getAttribute('label') || '' });
    this.list = h('div', { class: 'sheen-cmd-list', role: 'listbox', id: listId, 'aria-label': this.getAttribute('label') || '' });
    this.aside = h('div', { class: 'sheen-cmd-aside' });
    this.dialog = h('dialog', { class: 'sheen-cmd sheen-glass', 'aria-label': this.getAttribute('label') || '' },
      h('div', { class: 'sheen-cmd-head' }, glyph('search', 22), this.input,
        h('kbd', { class: 'sheen-kbd', 'aria-hidden': 'true', text: 'esc' })),
      this.list, this.aside);
    this.replaceChildren(this.dialog);
    this.input.addEventListener('input', function () { self.active = 0; self.render(); });
    this.input.addEventListener('keydown', function (e) { self.onKey(e); });
    this.dialog.addEventListener('click', function (e) { if (e.target === self.dialog) self.close(); });
    this.dialog.addEventListener('close', function () { emit(self, 'sheen-close', {}); });
    this.onHotkey = function (e) {
      if (isCommandKey(e)) { e.preventDefault(); self.dialog.open ? self.close() : self.open(); }
    };
    if (this.hasAttribute('hotkey')) document.addEventListener('keydown', this.onHotkey, true);
    this.render();
  }
  disconnectedCallback() { document.removeEventListener('keydown', this.onHotkey, true); }
  // Frameworks set attributes after the element is on the page: follow them.
  static get observedAttributes() { return ['label', 'placeholder', 'empty']; }
  attributeChangedCallback(name, was, now) {
    if (!this.dialog) return;
    if (name === 'label') {
      this.input.setAttribute('aria-label', now || '');
      this.list.setAttribute('aria-label', now || '');
      this.dialog.setAttribute('aria-label', now || '');
    } else if (name === 'placeholder') this.input.setAttribute('placeholder', now || '');
    else this.render();
  }
  get items() { return this._items || []; }
  set items(v) { this._items = Array.isArray(v) ? v : []; if (this.list) this.render(); }
  get value() { return this.input ? this.input.value : ''; }
  set value(v) { if (this.input) { this.input.value = v; this.active = 0; this.render(); } }
  get isOpen() { return !!(this.dialog && this.dialog.open); }
  open(text) {
    if (text != null) this.value = text;
    if (!this.dialog.open) {
      if (typeof this.dialog.showModal === 'function') this.dialog.showModal(); else this.dialog.setAttribute('open', '');
    }
    this.input.focus();
    this.input.select();
    emit(this, 'sheen-open', {});
  }
  close() {
    if (typeof this.dialog.close === 'function' && this.dialog.open) this.dialog.close(); else this.dialog.removeAttribute('open');
  }
  matches() {
    var q = this.value.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    return this.items.filter(function (it) {
      if (!words.length) return !it.hideUntilTyped;
      var hay = [it.label, it.hint, it.group, (it.keywords || []).join(' ')].join(' ').toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }
  rows() {
    var rows = [], q = this.value.trim();
    if (q && this.getAttribute('submit-label')) rows.push({ free: true, label: fill(this.getAttribute('submit-label'), { q: q }), glyph: 'sparkle' });
    return rows.concat(this.matches());
  }
  render() {
    var self = this, rows = this.rows(), group = null;
    this._rows = rows;
    this.active = clamp(this.active, 0, Math.max(0, rows.length - 1));
    var nodes = [];
    rows.forEach(function (r, i) {
      if (!r.free && r.group && r.group !== group) {
        group = r.group;
        nodes.push(h('div', { class: 'sheen-cmd-group', role: 'presentation', text: r.group }));
      }
      var id = self.list.id + '-' + i;
      var row = h('div', { class: 'sheen-cmd-row' + (r.free ? ' sheen-cmd-free' : ''), role: 'option', id: id,
          'aria-selected': i === self.active ? 'true' : 'false', 'aria-disabled': r.disabled ? 'true' : null },
        (r.glyph && glyphOrNone(r.glyph, 20)) || h('span', { class: 'sheen-cmd-dot', 'aria-hidden': 'true' }),
        h('span', { class: 'sheen-cmd-label' }, h('span', { text: r.label }),
          r.disabled && r.reason ? h('small', { class: 'sheen-tertiary', text: r.reason })
            : r.hint ? h('small', { class: 'sheen-secondary', text: r.hint }) : null),
        r.shortcut ? keyCaps(r.shortcut) : null);
      // The row under the pointer is in view already, so hovering it never scrolls the list.
      row.addEventListener('pointermove', function () { if (self.active !== i) { self.active = i; self.highlight(); } });
      row.addEventListener('click', function () { self.active = i; self.pick(); });
      nodes.push(row);
    });
    if (!rows.length && this.getAttribute('empty')) nodes.push(h('div', { class: 'sheen-cmd-empty sheen-secondary', text: this.getAttribute('empty') }));
    this.list.replaceChildren.apply(this.list, nodes);
    this.mark();
  }
  // The active row is the selected option and the box's active descendant.
  highlight() {
    var opts = this.list.querySelectorAll('[role="option"]'), self = this;
    opts.forEach(function (o, i) { o.setAttribute('aria-selected', i === self.active ? 'true' : 'false'); });
    var cur = opts[this.active];
    if (cur) this.input.setAttribute('aria-activedescendant', cur.id);
    else this.input.removeAttribute('aria-activedescendant');
    return cur;
  }
  // highlight(), then scroll the active row into view; a group's first row brings the group's head with it (0.11.1), so
  // Ctrl+Home or an arrow into a group doesn't leave the head above the list's top edge.
  mark() {
    var cur = this.highlight();
    if (!cur || !cur.scrollIntoView) return;
    var head = cur.previousElementSibling;
    if (head && head.classList.contains('sheen-cmd-group')) head.scrollIntoView({ block: 'nearest' });
    cur.scrollIntoView({ block: 'nearest' });
  }
  onKey(e) {
    var n = (this._rows || []).length;
    if (e.key === 'ArrowDown') { e.preventDefault(); this.active = n ? (this.active + 1) % n : 0; this.mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.active = n ? (this.active - 1 + n) % n : 0; this.mark(); }
    else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); this.active = 0; this.mark(); }
    else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); this.active = Math.max(0, n - 1); this.mark(); }
    // 10 rows, as the select moves, stopping at the first and the last row (0.11.1).
    else if (e.key === 'PageDown' || e.key === 'PageUp') {
      e.preventDefault();
      this.active = clamp(this.active + (e.key === 'PageDown' ? 10 : -10), 0, Math.max(0, n - 1));
      this.mark();
    }
    else if (e.key === 'Enter') { e.preventDefault(); this.pick(); }
  }
  pick() {
    var r = (this._rows || [])[this.active];
    if (!r || r.disabled) return;
    if (r.free) emit(this, 'sheen-submit', { text: this.value.trim() });
    else emit(this, 'sheen-select', { item: r, text: this.value.trim() });
  }
}
define('sheen-command-palette', SheenCommandPalette);
