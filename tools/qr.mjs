// A small QR code encoder, so the member app can be reached from a printed sheet.
// Byte mode, error correction level M, versions 1-6 (up to 106 bytes), with
// the eight masks tried and the least penalised one kept. It follows
// ISO/IEC 18004; the finished symbol becomes a single SVG path.

const EC_CODEWORDS = {
  1: [10], 2: [16], 3: [26], 4: [18, 18], 5: [24, 24], 6: [16, 16, 16, 16],
};

const REMAINDER_BITS = [0, 0, 7, 7, 7, 7, 7];
const ALIGNMENT = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

// Galois field GF(256), polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1).
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
(function () {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();

function rsGenerator(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= EXP[(LOG[poly[j]] + i) % 255];
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, degree) {
  const gen = rsGenerator(degree);
  const out = data.concat(new Array(degree).fill(0));
  for (let i = 0; i < data.length; i++) {
    const factor = out[i];
    if (!factor) continue;
    const log = LOG[factor];
    for (let j = 0; j < gen.length; j++) out[i + j] ^= EXP[(log + LOG[gen[j]]) % 255];
  }
  return out.slice(data.length);
}

// Finder patterns, their separators, timing, alignment and the format areas.
const isReserved = (version, size, r, c) => {
  if ((r < 9 && c < 9) || (r < 9 && c >= size - 8) || (r >= size - 8 && c < 9)) return true;
  if (r === 6 || c === 6) return true;
  for (const ar of ALIGNMENT[version]) {
    for (const ac of ALIGNMENT[version]) {
      const corner = (ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 9) || (ar >= size - 9 && ac <= 8);
      if (!corner && Math.abs(r - ar) <= 2 && Math.abs(c - ac) <= 2) return true;
    }
  }
  return false;
};

function dataCodewords(version) {
  const size = version * 4 + 17;
  let modules = 0;
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!isReserved(version, size, r, c)) modules++;
  return Math.floor(modules / 8) - EC_CODEWORDS[version].reduce((a, b) => a + b, 0);
}

const MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

// BCH error correction used by the format and version information.
function bch(value, poly, degree) {
  let rem = value;
  for (let i = 0; i < degree; i++) rem = (rem << 1) ^ ((rem >>> (degree - 1)) * poly);
  return (value << degree) | rem;
}

export function qrMatrix(text) {
  const bytes = [...Buffer.from(String(text), "utf8")];
  let version = 0;
  for (let v = 1; v <= 6; v++) if (12 + bytes.length * 8 <= dataCodewords(v) * 8) { version = v; break; }
  if (!version) throw new Error("qr: text too long for versions 1-6");

  const size = version * 4 + 17;
  const ecPerBlock = EC_CODEWORDS[version];
  const totalData = dataCodewords(version);

  // Mode 0100, the character count, the bytes, then the terminator and padding.
  const bits = [];
  const push = (value, len) => { for (let i = len - 1; i >= 0; i--) bits.push((value >> i) & 1); };
  push(0b0100, 4);
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);
  const capacity = totalData * 8;
  push(0, Math.min(4, capacity - bits.length));
  push(0, (8 - (bits.length % 8)) % 8);
  while (bits.length < capacity) push(0, 8);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) codewords.push(bits.slice(i, i + 8).reduce((n, b) => (n << 1) | b, 0));

  // Blocks: all but the last few are the shorter size; the last blocks take one more byte.
  const blocks = ecPerBlock.length;
  const shortLen = Math.floor(totalData / blocks);
  const longBlocks = totalData % blocks;
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < blocks; i++) {
    const len = shortLen + (i >= blocks - longBlocks ? 1 : 0);
    const block = codewords.slice(offset, offset + len);
    offset += len;
    dataBlocks.push(block);
    ecBlocks.push(rsRemainder(block, ecPerBlock[i]));
  }
  const stream = [];
  const longest = shortLen + (longBlocks ? 1 : 0);
  for (let i = 0; i < longest; i++) for (const block of dataBlocks) if (i < block.length) stream.push(block[i]);
  for (let i = 0; i < Math.min(...ecPerBlock); i++) for (const block of ecBlocks) stream.push(block[i]);

  const streamBits = [];
  for (const w of stream) for (let i = 7; i >= 0; i--) streamBits.push((w >> i) & 1);
  for (let i = 0; i < REMAINDER_BITS[version]; i++) streamBits.push(0);

  // The order in which the codewords are laid down, two columns at a time.
  const order = [];
  for (let right = size - 1; right >= 1; right -= 2) {
    const col = right === 6 ? 5 : right;
    const upward = ((right + 1) & 2) === 0;
    for (let i = 0; i < size; i++) {
      const row = upward ? size - 1 - i : i;
      for (const c of [col, col - 1]) if (!isReserved(version, size, row, c)) order.push([row, c]);
    }
  }

  const draw = (mask) => {
    const grid = Array.from({ length: size }, () => new Array(size).fill(0));
    const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < size && c < size) grid[r][c] = v ? 1 : 0; };

    // Finders and their separators.
    for (const [r0, c0] of [[0, 0], [0, size - 7], [size - 7, 0]]) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
          set(r0 + r, c0 + c, ring !== 2 && ring !== 4);
        }
      }
    }

    // Timing patterns.
    for (let i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }

    // Alignment patterns.
    for (const ar of ALIGNMENT[version]) {
      for (const ac of ALIGNMENT[version]) {
        const corner = (ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 9) || (ar >= size - 9 && ac <= 8);
        if (corner) continue;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
    }

    // Format information, and the dark module.
    const format = bch(mask, 0x537, 10) ^ 0x5412;
    for (let i = 0; i <= 5; i++) set(8, i, (format >> i) & 1);
    set(8, 7, (format >> 6) & 1);
    set(8, 8, (format >> 7) & 1);
    set(7, 8, (format >> 8) & 1);
    for (let i = 9; i < 15; i++) set(14 - i, 8, (format >> i) & 1);
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, (format >> i) & 1);
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, (format >> i) & 1);
    set(size - 8, 8, 1);

    // Version information.
    if (version >= 7) {
      const info = bch(version, 0x1f25, 12);
      for (let i = 0; i < 18; i++) {
        const bit = (info >> i) & 1;
        const a = size - 11 + (i % 3), b = Math.floor(i / 3);
        set(a, b, bit);
        set(b, a, bit);
      }
    }

    // The masked codewords, in zig-zag order.
    order.forEach(([r, c], i) => { grid[r][c] = (streamBits[i] || 0) ^ (MASKS[mask](r, c) ? 1 : 0); });
    return grid;
  };

  const penalty = (grid) => {
    let score = 0;
    const lines = [];
    for (let r = 0; r < size; r++) lines.push(grid[r]);
    for (let c = 0; c < size; c++) lines.push(grid.map((row) => row[c]));
    for (const line of lines) {
      let run = 1;
      for (let i = 1; i < line.length; i++) {
        if (line[i] === line[i - 1]) run++;
        else { if (run >= 5) score += 3 + (run - 5); run = 1; }
      }
      if (run >= 5) score += 3 + (run - 5);
      const found = line.join("").match(/10111010000|00001011101/g);
      if (found) score += 40 * found.length;
    }
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;
      }
    }
    const dark = grid.flat().filter(Boolean).length;
    const total = size * size;
    score += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10;
    return score;
  };

  let best = null;
  for (let mask = 0; mask < 8; mask++) {
    const grid = draw(mask);
    const score = penalty(grid);
    if (!best || score < best.score) best = { score, grid };
  }
  return best.grid;
}

// One SVG path for the whole symbol: dark modules as unit squares.
export function qrSvg(text, module) {
  const grid = qrMatrix(text);
  const size = grid.length;
  const quiet = 4;
  const span = size + quiet * 2;
  const parts = [];
  for (let r = 0; r < size; r++) {
    let c = 0;
    while (c < size) {
      if (!grid[r][c]) { c++; continue; }
      let run = 1;
      while (c + run < size && grid[r][c + run]) run++;
      parts.push("M" + (c + quiet) + " " + (r + quiet) + "h" + run + "v1h-" + run + "z");
      c += run;
    }
  }
  const dim = String(span * module);
  return {
    span,
    svg:
      '<svg class="qr" viewBox="0 0 ' + span + " " + span + '" width="' + dim + '" height="' + dim + '" shape-rendering="crispEdges" role="img" aria-label="QR code">' +
      "<rect width='" + span + "' height='" + span + "' fill='#fffdf6'/>" +
      '<path d="' + parts.join("") + '" fill="#07131c"/>' +
      "</svg>",
  };
}