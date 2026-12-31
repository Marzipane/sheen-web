// <sheen-qr-code text="https://example.com/setup" label="QR code of the setup link"></sheen-qr-code> (0.17.0)
//   A QR code of a text, drawn here in the browser: the text goes to no server and no image service. ISO/IEC 18004, byte mode
//   (UTF-8), correction level M (15 % of the code may be unreadable), the smallest version that holds the text, with the
//   quiet zone of four light modules readers need around it. The modules are dark on a light ground in both themes, in
//   forced colours and in print (30-qr-code.css).
//   text      what the code holds, an attribute or the property. A text set as the property (el.text = …) stays out of the
//             markup, for a key or another secret.
//   label     the words a screen reader says for the picture; it can't read the text, so a page that asks for a scan also
//             offers the text or a link. Without a label the picture is decorative.
//   A code grows with its text: from 57 modules a side on, the picture grows too, so a module never falls under
//   --sheen-size-qr-module while the place is wide enough. A text over 2331 bytes fits no code: the element stays empty and
//   fires sheen-qr-error {bytes, most}.
//   sheenElements.qrModules(text) → the dark modules, true for dark, row by row, without the quiet zone.
var qrModules = (function () {
  // Correction bytes per block and blocks per code at level M, by version 1 to 40 (the standard's table 9)
  var CORRECTION = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
  var BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37,
    38, 40, 43, 45, 47, 49];
  // level M's two bits in the format information
  var LEVEL_M = 0;
  // the modules a mask turns round, by the standard's eight patterns
  var MASKS = [
    function (r, c) { return (r + c) % 2 === 0; },
    function (r) { return r % 2 === 0; },
    function (r, c) { return c % 3 === 0; },
    function (r, c) { return (r + c) % 3 === 0; },
    function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; },
    function (r, c) { return ((r * c) % 2) + ((r * c) % 3) === 0; },
    function (r, c) { return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; },
    function (r, c) { return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; }
  ];

  // Where the alignment patterns' centres sit, along each side.
  function alignment(version) {
    if (version === 1) return [];
    var count = Math.floor(version / 7) + 2, last = version * 4 + 10;
    var step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (count * 2 - 2)) * 2;
    var centres = [6];
    for (var i = 0; i < count - 1; i++) centres.push(last - step * (count - 2 - i));
    return centres;
  }

  // The modules a version has for data and correction, all but its fixed patterns.
  function roomBits(version) {
    var side = version * 4 + 17, bits = side * side - 3 * 64 - 2 * 15 - 1 - 2 * (side - 16);
    if (version > 1) {
      // each alignment pattern but the three under the finders; those on the timing lines share five modules with them
      var n = alignment(version).length;
      bits -= (n * n - 3) * 25 - 2 * (n - 2) * 5;
    }
    if (version >= 7) bits -= 2 * 18;
    return bits;
  }
  function dataRoom(version) { return Math.floor(roomBits(version) / 8) - CORRECTION[version - 1] * BLOCKS[version - 1]; }

  // Byte mode counts its bytes in 8 bits up to version 9 and in 16 above.
  function countBits(version) { return version < 10 ? 8 : 16; }
  function versionFor(length) {
    for (var version = 1; version <= CORRECTION.length; version++) {
      if (4 + countBits(version) + length * 8 <= dataRoom(version) * 8) return version;
    }
    throw new RangeError('The text is too long for a QR code');
  }

  // The mode, the count and the text, closed and padded as the standard says.
  function dataBytes(text, version) {
    var bits = [], bytes = [], room = dataRoom(version);
    function add(value, length) { for (var i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1); }
    add(4, 4);
    add(text.length, countBits(version));
    text.forEach(function (byte) { add(byte, 8); });
    add(0, Math.min(4, room * 8 - bits.length));
    add(0, (8 - (bits.length % 8)) % 8);
    for (var i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (var pad = 0xec; bytes.length < room; pad ^= 0xec ^ 0x11) bytes.push(pad);
    return bytes;
  }

  // A product in the Reed-Solomon field of 256 numbers, modulo x^8 + x^4 + x^3 + x^2 + 1.
  function times(a, b) {
    var product = 0;
    for (var bit = 7; bit >= 0; bit--) {
      product = (product << 1) ^ ((product >>> 7) * 0x11d);
      product ^= ((b >>> bit) & 1) * a;
    }
    return product;
  }

  // The generator polynomial (x - 1)(x - 2)(x - 4)… of this degree, its leading 1 left out.
  function generator(degree) {
    var terms = [];
    for (var t = 0; t < degree; t++) terms.push(t === degree - 1 ? 1 : 0);
    for (var i = 0, root = 1; i < degree; i++, root = times(root, 2)) {
      for (var j = 0; j < degree; j++) terms[j] = times(terms[j], root) ^ (j + 1 < degree ? terms[j + 1] : 0);
    }
    return terms;
  }
  function remainder(data, divisor) {
    var rest = divisor.map(function () { return 0; });
    data.forEach(function (byte) {
      var factor = byte ^ rest.shift();
      rest.push(0);
      divisor.forEach(function (term, i) { rest[i] ^= times(term, factor); });
    });
    return rest;
  }

  // The blocks with their correction: the first byte of each, then the second, and so on.
  function interleaved(data, version) {
    var count = BLOCKS[version - 1], parity = CORRECTION[version - 1], divisor = generator(parity);
    var short = Math.floor(data.length / count), long = data.length % count, blocks = [], mixed = [], i;
    for (var b = 0, at = 0; b < count; b++) {
      var size = short + (b < count - long ? 0 : 1);
      blocks.push(data.slice(at, at + size));
      at += size;
    }
    var checks = blocks.map(function (block) { return remainder(block, divisor); });
    for (i = 0; i <= short; i++) blocks.forEach(function (block) { if (i < block.length) mixed.push(block[i]); });
    for (i = 0; i < parity; i++) checks.forEach(function (check) { mixed.push(check[i]); });
    return mixed;
  }

  // A value with the check bits of a BCH code behind it.
  function checked(value, checks, polynomial) {
    var rest = value;
    for (var i = 0; i < checks; i++) rest = (rest << 1) ^ ((rest >>> (checks - 1)) * polynomial);
    return (value << checks) | rest;
  }

  function square(side) {
    var rows = [];
    for (var r = 0; r < side; r++) { rows.push([]); for (var c = 0; c < side; c++) rows[r].push(false); }
    return rows;
  }

  // The square of modules: its fixed patterns, then the data around them.
  class Drawing {
    constructor(version) {
      this.side = version * 4 + 17;
      this.dark = square(this.side);
      // the modules of the fixed patterns and of the format: no data goes there and no mask turns them
      this.fixed = square(this.side);
      for (var i = 0; i < this.side; i++) {
        this.set(6, i, 1 - (i % 2));
        this.set(i, 6, 1 - (i % 2));
      }
      var self = this, end = this.side - 4, centres = alignment(version), last = centres.length - 1;
      [[3, 3], [3, end], [end, 3]].forEach(function (at) {
        self.rings(at[0], at[1], 4, function (ring) { return ring !== 2 && ring !== 4; });
      });
      centres.forEach(function (row, r) {
        centres.forEach(function (col, c) {
          var underFinder = (r === 0 && (c === 0 || c === last)) || (r === last && c === 0);
          if (!underFinder) self.rings(row, col, 2, function (ring) { return ring !== 1; });
        });
      });
      this.format(this.dark, 0);
      if (version >= 7) {
        var bits = checked(version, 12, 0x1f25);
        for (var b = 0; b < 18; b++) {
          var near = this.side - 11 + (b % 3);
          this.set(Math.floor(b / 3), near, (bits >>> b) & 1);
          this.set(near, Math.floor(b / 3), (bits >>> b) & 1);
        }
      }
    }

    // One module of the fixed marks: 1 is dark, 0 light.
    set(row, col, bit) {
      this.dark[row][col] = bit === 1;
      this.fixed[row][col] = true;
    }

    // Rings around a centre, cut off at the edges.
    rings(row, col, reach, dark) {
      for (var r = row - reach; r <= row + reach; r++) {
        for (var c = col - reach; c <= col + reach; c++) {
          if (r < 0 || c < 0 || r >= this.side || c >= this.side) continue;
          this.set(r, c, dark(Math.max(Math.abs(r - row), Math.abs(c - col))) ? 1 : 0);
        }
      }
    }

    // The level and the mask, twice, around the finders; and the one module that is always dark.
    format(target, mask) {
      var bits = checked((LEVEL_M << 3) | mask, 10, 0x537) ^ 0x5412, fixed = this.fixed, side = this.side;
      function put(row, col, bit) {
        target[row][col] = bit === 1;
        fixed[row][col] = true;
      }
      for (var i = 0; i < 15; i++) {
        put(i < 6 ? i : i < 8 ? i + 1 : side - 15 + i, 8, (bits >>> i) & 1);
        put(8, i < 8 ? side - 1 - i : i === 8 ? 7 : 14 - i, (bits >>> i) & 1);
      }
      put(side - 8, 8, 1);
    }

    // The bits up and down in columns two wide, from the bottom right corner, past the fixed patterns.
    fill(bytes) {
      var bit = 0;
      for (var right = this.side - 1; right > 0; right -= 2) {
        if (right === 6) right = 5; // the upright timing line has no column pair of its own
        var upward = ((right + 1) & 2) === 0;
        for (var step = 0; step < this.side; step++) {
          var row = upward ? this.side - 1 - step : step;
          for (var col = right; col >= right - 1; col--) {
            if (this.fixed[row][col] || bit >= bytes.length * 8) continue;
            this.dark[row][col] = ((bytes[bit >>> 3] >>> (7 - (bit & 7))) & 1) === 1;
            bit++;
          }
        }
      }
    }

    // A copy with this mask on the data and named in the format.
    masked(mask) {
      var fixed = this.fixed;
      var turned = this.dark.map(function (row, r) {
        return row.map(function (dark, c) { return fixed[r][c] ? dark : dark !== MASKS[mask](r, c); });
      });
      this.format(turned, mask);
      return turned;
    }
  }

  // How hard the code is to read, by the standard's four rules: the mask with the lowest sum is the one to use.
  function penalty(modules) {
    var side = modules.length, sum = 0, count = 0;
    var columns = modules.map(function (_, c) { return modules.map(function (row) { return row[c]; }); });
    modules.concat(columns).forEach(function (line) {
      var length = 0;
      line.forEach(function (dark, i) {
        length = dark === line[i - 1] ? length + 1 : 1;
        if (length === 5) sum += 3;
        else if (length > 5) sum += 1;
      });
      var text = line.map(function (dark) { return dark ? '1' : '0'; }).join('');
      ['10111010000', '00001011101'].forEach(function (finder) {
        for (var at = text.indexOf(finder); at >= 0; at = text.indexOf(finder, at + 1)) sum += 40;
      });
    });
    modules.forEach(function (row, r) {
      row.forEach(function (dark, c) {
        if (dark) count++;
        if (r > 0 && c > 0 && dark === row[c - 1] && dark === modules[r - 1][c] && dark === modules[r - 1][c - 1]) sum += 3;
      });
    });
    return sum + Math.floor(Math.abs((count * 100) / (side * side) - 50) / 5) * 10;
  }

  return function (text) {
    var bytes = Array.from(new TextEncoder().encode(text)), version = versionFor(bytes.length), code = new Drawing(version);
    code.fill(interleaved(dataBytes(bytes, version), version));
    var best = null, least = Infinity;
    MASKS.forEach(function (_, mask) {
      var next = code.masked(mask), hard = penalty(next);
      if (hard < least) { best = next; least = hard; }
    });
    return best;
  };
})();

// The most bytes a code of level M holds, and the light modules around it.
var QR_MOST_BYTES = 2331, QR_QUIET = 4;

// The dark modules as one SVG path, a unit a module and one box per run in a row, inside the quiet zone.
function qrPath(modules) {
  var d = '';
  modules.forEach(function (row, r) {
    for (var c = 0; c < row.length; c++) {
      var from = c;
      while (row[c]) c++;
      if (c > from) d += 'M' + (from + QR_QUIET) + ' ' + (r + QR_QUIET) + 'h' + (c - from) + 'v1h-' + (c - from) + 'z';
    }
  });
  return d;
}

class SheenQrCode extends HTMLElement {
  static get observedAttributes() { return ['text', 'label']; }

  connectedCallback() {
    // A text a framework set before this element was defined sits on the instance: set it again.
    if (Object.prototype.hasOwnProperty.call(this, 'text')) {
      var v = this.text;
      delete this.text;
      this.text = v;
      return;
    }
    this.draw();
  }

  attributeChangedCallback(name) {
    if (name === 'label') { this.name(); return; }
    this._text = null;
    this.draw();
  }

  get text() { return this._text != null ? this._text : this.getAttribute('text') || ''; }
  set text(v) {
    this._text = v == null ? '' : String(v);
    this.draw();
  }

  draw() {
    if (!this.isConnected) return;
    var text = this.text;
    if (this.svg && this.drawn === text) return;
    this.drawn = text;
    this.svg = null;
    this.replaceChildren();
    if (!text) return;
    var bytes = new TextEncoder().encode(text).length;
    if (bytes > QR_MOST_BYTES) { emit(this, 'sheen-qr-error', { bytes: bytes, most: QR_MOST_BYTES }); return; }
    var modules = qrModules(text), side = modules.length + 2 * QR_QUIET;
    this.svg = svgEl('svg', { viewBox: '0 0 ' + side + ' ' + side, 'shape-rendering': 'crispEdges', focusable: 'false' });
    this.svg.appendChild(svgEl('rect', { class: 'sheen-qr-ground', width: side, height: side }));
    this.svg.appendChild(svgEl('path', { class: 'sheen-qr-modules', d: qrPath(modules) }));
    this.style.setProperty('--sheen-qr-side', side);
    this.name();
    this.appendChild(this.svg);
  }

  name() {
    if (!this.svg) return;
    var label = this.getAttribute('label');
    if (label) { this.svg.setAttribute('role', 'img'); this.svg.setAttribute('aria-label', label); this.svg.removeAttribute('aria-hidden'); }
    else { this.svg.setAttribute('aria-hidden', 'true'); this.svg.removeAttribute('role'); this.svg.removeAttribute('aria-label'); }
  }
}
define('sheen-qr-code', SheenQrCode);
