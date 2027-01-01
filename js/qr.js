// Draws a short text (17 characters at most) as the smallest QR code: version 1, error correction L, mask 0.
// Returns 21 rows of 0 and 1.
function qrRows(text) {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > 17) throw new Error("The text is too long for this small QR code.");

  // 1. Data: kind of text (4 bits), length (8 bits), the text, an end mark, and filling up to 19 bytes.
  let bits = `0100${bytes.length.toString(2).padStart(8, "0")}${bytes.map((b) => b.toString(2).padStart(8, "0")).join("")}0000`;
  const words = bits.match(/.{8}/g).map((b) => parseInt(b, 2));
  for (let i = 0; words.length < 19; i += 1) words.push(i % 2 ? 0x11 : 0xec);

  // 2. Seven extra bytes (Reed-Solomon), so that a slightly damaged picture can still be read.
  const multiply = (a, b) => {
    let result = 0;
    for (let x = a, y = b; y; y >>= 1) {
      if (y & 1) result ^= x;
      x = x & 128 ? (x << 1) ^ 0x11d : x << 1;
    }
    return result;
  };
  let divisor = [1];
  for (let i = 0, root = 1; i < 7; i += 1, root = multiply(root, 2)) {
    const next = [...divisor, 0];
    divisor.forEach((value, j) => { next[j + 1] ^= multiply(value, root); });
    divisor = next;
  }
  const rest = [...words, 0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 19; i += 1) {
    const factor = rest[i];
    divisor.forEach((value, j) => { rest[i + j] ^= multiply(value, factor); });
  }
  bits = [...words, ...rest.slice(19)].map((w) => w.toString(2).padStart(8, "0")).join("");

  // 3. The fixed parts: three corner squares, two dotted lines, and the format.
  const rows = Array.from({ length: 21 }, () => Array(21).fill(null));
  for (const [top, left] of [[0, 0], [0, 14], [14, 0]]) {
    for (let r = -1; r < 8; r += 1) {
      for (let c = -1; c < 8; c += 1) {
        if (!rows[top + r] || rows[top + r][left + c] === undefined) continue;
        const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
        rows[top + r][left + c] = ring === 2 || ring === 4 ? 0 : 1;
      }
    }
  }
  for (let i = 8; i < 13; i += 1) rows[6][i] = rows[i][6] = (i + 1) % 2;
  const format = "111011111000100"; // level L with mask 0
  for (let i = 0; i < 15; i += 1) {
    const bit = Number(format[i]);
    if (i < 8) rows[8][i < 6 ? i : i + 1] = bit;
    else rows[i === 8 ? 7 : 14 - i][8] = bit;
    if (i < 7) rows[20 - i][8] = bit;
    else rows[8][6 + i] = bit;
  }
  rows[13][8] = 1;

  // 4. The data goes up and down in columns of two, from right to left.
  let next = 0;
  for (let right = 20, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right = 5; // the dotted line
    for (let step = 0; step < 21; step += 1) {
      const r = up ? 20 - step : step;
      for (const c of [right, right - 1]) {
        if (rows[r][c] !== null) continue;
        rows[r][c] = Number(bits[next]) ^ ((r + c) % 2 === 0 ? 1 : 0);
        next += 1;
      }
    }
  }
  return rows.map((r) => r.join(""));
}

if (typeof module !== "undefined") module.exports = { qrRows };
