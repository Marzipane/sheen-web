/*! sheen-web typing | MIT | https://github.com/Marzipane/sheen-web */
export const TYPING_PAUSE_MS = 250;
// Typing that asks something (0.17.0): a search box, a lookup, a field whose value a server answers. One pause and one way
// with input methods for them all. This file is also the module dist/sheen-typing.mjs (build.mjs), for a page's own code
// and its tests:
//   import { TYPING_PAUSE_MS, searchAsYouType } from '@marzipane/sheen-web/dist/sheen-typing.mjs';
// TYPING_PAUSE_MS: how long the typing pauses before it asks, tokens.json's time.typingPause (--sheen-time-typing-pause).

// An element's own pause: its delay attribute in ms, or the default when it has none or a wrong one.
function typingPause(el) {
  var d = parseFloat(el.getAttribute('delay'));
  return isFinite(d) && d >= 0 ? d : TYPING_PAUSE_MS;
}

// Whether a keydown belongs to an input method: Enter there ends the word and asks for nothing.
function ofInputMethod(e) { return e.isComposing || e.keyCode === 229; }

// Calls typed() after each change a person makes in the field. While an input method composes a word nothing is called; the
// finished word is one change. A script that changes or moves the field in the middle of a word ends it with no
// compositionend; leaving the field, or a key of no input method, shows that it is over. Returns a function that stops it.
function whenTyped(field, typed) {
  var composing = false;
  function onStart() { composing = true; }
  function onEnd() { composing = false; typed(); }
  function onInput(e) { if (!composing && !e.isComposing) typed(); }
  function onOver(e) { if (composing && !ofInputMethod(e)) onEnd(); }
  field.addEventListener('compositionstart', onStart);
  field.addEventListener('compositionend', onEnd);
  field.addEventListener('blur', onOver);
  field.addEventListener('keydown', onOver);
  field.addEventListener('input', onInput);
  return function () {
    field.removeEventListener('compositionstart', onStart);
    field.removeEventListener('compositionend', onEnd);
    field.removeEventListener('blur', onOver);
    field.removeEventListener('keydown', onOver);
    field.removeEventListener('input', onInput);
  };
}

// A search box that searches as the person types: search(text) once the typing pauses (options.pause ms, TYPING_PAUSE_MS by
// default), and at once on Enter and on the field's own clear button. The text comes as typed, spaces included. Returns a
// function that stops it: the pause that is out ends without a search.
function searchAsYouType(field, search, options) {
  var pause = options && options.pause != null ? options.pause : TYPING_PAUSE_MS;
  var timer = null, entered = null;
  function now() {
    clearTimeout(timer);
    timer = null;
    search(field.value);
  }
  var stopTyped = whenTyped(field, function () {
    entered = null;
    clearTimeout(timer);
    timer = setTimeout(now, pause);
  });
  function onKey(e) {
    if (e.key !== 'Enter' || ofInputMethod(e)) return;
    now();
    entered = field.value; // read after the search, which may trim or empty the field
  }
  // Chromium and Safari fire "search" on a type="search" field for its clear button, and for Enter too, which has just asked
  // for the same text.
  function onSearch() {
    var asked = entered === field.value;
    entered = null;
    if (!asked) now();
  }
  field.addEventListener('keydown', onKey);
  field.addEventListener('search', onSearch);
  return function () {
    clearTimeout(timer);
    stopTyped();
    field.removeEventListener('keydown', onKey);
    field.removeEventListener('search', onSearch);
  };
}

export { searchAsYouType };
