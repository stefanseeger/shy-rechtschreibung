/**
 * Pure JavaScript ISO/IEC 18004 QR Code generator (Versions 1–40, Byte mode).
 * Zero external dependencies — renders crisp, offline-capable SVG & PNG QR codes.
 */

// ECC codewords per block for Levels L (0) and M (1), indexed by version 1..40
const ECC_CODEWORDS_PER_BLOCK = [
  // Level L (0)
  [
    -1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18,
    20, 24, 26, 30, 22, 24, 28, 30, 28, 28,
    28, 28, 30, 30, 26, 28, 30, 30, 30, 30,
    30, 30, 30, 30, 30, 30, 30, 30, 30, 30
  ],
  // Level M (1)
  [
    -1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26,
    30, 22, 22, 24, 24, 28, 28, 26, 26, 26,
    26, 28, 28, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28
  ]
];

// Number of error correction blocks for Levels L (0) and M (1), indexed by version 1..40
const NUM_ERROR_CORRECTION_BLOCKS = [
  // Level L (0)
  [
    -1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4,
    4, 4, 4, 4, 6, 6, 6, 6, 7, 8,
    8, 9, 9, 10, 12, 12, 12, 13, 14, 15,
    16, 17, 18, 19, 19, 20, 21, 22, 24, 25
  ],
  // Level M (1)
  [
    -1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5,
    5, 8, 9, 9, 10, 10, 11, 13, 14, 16,
    17, 17, 18, 20, 21, 23, 25, 26, 28, 29,
    31, 33, 35, 37, 38, 40, 43, 45, 47, 49
  ]
];

// Format bits for L (0 -> 01) and M (1 -> 00)
const ECC_FORMAT_BITS = [1, 0];

function getNumRawDataModules(ver) {
  let result = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const numAlign = Math.floor(ver / 7) + 2;
    result -= (25 * numAlign - 10) * numAlign - 55;
    if (ver >= 7) {
      result -= 36;
    }
  }
  return result;
}

function getNumDataCodewords(ver, eccIdx) {
  return (
    Math.floor(getNumRawDataModules(ver) / 8) -
    ECC_CODEWORDS_PER_BLOCK[eccIdx][ver] * NUM_ERROR_CORRECTION_BLOCKS[eccIdx][ver]
  );
}

function getAlignmentPatternPositions(ver) {
  if (ver === 1) return [];
  const numAlign = Math.floor(ver / 7) + 2;
  const step = ver === 32 ? 26 : Math.ceil((ver * 4 + 4) / (numAlign * 2 - 2)) * 2;
  const result = [6];
  for (let pos = ver * 4 + 10; result.length < numAlign; pos -= step) {
    result.splice(1, 0, pos);
  }
  return result;
}

function reedSolomonMultiply(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
}

function reedSolomonComputeDivisor(degree) {
  const result = new Uint8Array(degree);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = reedSolomonMultiply(result[j], root);
      if (j + 1 < degree) {
        result[j] ^= result[j + 1];
      }
    }
    root = reedSolomonMultiply(root, 0x02);
  }
  return result;
}

function reedSolomonComputeRemainder(data, divisor) {
  const result = new Uint8Array(divisor.length);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ result[0];
    result.copyWithin(0, 1);
    result[result.length - 1] = 0;
    for (let j = 0; j < divisor.length; j++) {
      result[j] ^= reedSolomonMultiply(divisor[j], factor);
    }
  }
  return result;
}

function appendBits(val, len, bitBuf) {
  for (let i = len - 1; i >= 0; i--) {
    bitBuf.push((val >>> i) & 1);
  }
}

function addEccAndInterleave(dataBytes, ver, eccIdx) {
  const numBlocks = NUM_ERROR_CORRECTION_BLOCKS[eccIdx][ver];
  const blockEccLen = ECC_CODEWORDS_PER_BLOCK[eccIdx][ver];
  const rawCodewords = Math.floor(getNumRawDataModules(ver) / 8);
  const numShortBlocks = numBlocks - (rawCodewords % numBlocks);
  const shortBlockLen = Math.floor(rawCodewords / numBlocks);

  const blocks = [];
  const rsDiv = reedSolomonComputeDivisor(blockEccLen);
  let k = 0;
  for (let i = 0; i < numBlocks; i++) {
    const dataLen = shortBlockLen - blockEccLen + (i < numShortBlocks ? 0 : 1);
    const dat = dataBytes.subarray(k, k + dataLen);
    k += dataLen;
    const ecc = reedSolomonComputeRemainder(dat, rsDiv);
    if (i < numShortBlocks) {
      const padded = new Uint8Array(dataLen + 1 + blockEccLen);
      padded.set(dat, 0);
      padded.set(ecc, dataLen + 1);
      blocks.push({ buf: padded, isShort: true, dataLen });
    } else {
      const padded = new Uint8Array(dataLen + blockEccLen);
      padded.set(dat, 0);
      padded.set(ecc, dataLen);
      blocks.push({ buf: padded, isShort: false, dataLen });
    }
  }

  const result = new Uint8Array(rawCodewords);
  let outIdx = 0;
  const maxBlockLen = shortBlockLen + (numShortBlocks < numBlocks ? 1 : 0);
  const maxDataLen = shortBlockLen - blockEccLen + 1;
  for (let i = 0; i < maxBlockLen; i++) {
    for (let j = 0; j < numBlocks; j++) {
      if (i === maxDataLen - 1 && blocks[j].isShort) continue;
      if (i < blocks[j].buf.length) {
        result[outIdx++] = blocks[j].buf[i];
      }
    }
  }
  return result;
}

class QrMatrix {
  constructor(ver, eccIdx, allCodewords) {
    this.version = ver;
    this.size = ver * 4 + 17;
    this.eccIdx = eccIdx;
    this.modules = Array.from({ length: this.size }, () => new Uint8Array(this.size));
    this.isFunction = Array.from({ length: this.size }, () => new Uint8Array(this.size));

    this.drawFunctionPatterns();
    this.drawCodewords(allCodewords);

    // Choose best mask (0..7) by ISO/IEC 18004 penalty score
    let bestMask = 0;
    let minPenalty = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      this.applyMask(mask);
      this.drawFormatBits(mask);
      const penalty = this.getPenaltyScore();
      if (penalty < minPenalty) {
        bestMask = mask;
        minPenalty = penalty;
      }
      this.applyMask(mask); // Undo
    }
    this.mask = bestMask;
    this.applyMask(bestMask);
    this.drawFormatBits(bestMask);
  }

  setFunctionModule(x, y, isDark) {
    this.modules[y][x] = isDark ? 1 : 0;
    this.isFunction[y][x] = 1;
  }

  drawFunctionPatterns() {
    // Timing patterns
    for (let i = 0; i < this.size; i++) {
      this.setFunctionModule(6, i, i % 2 === 0);
      this.setFunctionModule(i, 6, i % 2 === 0);
    }

    // Finder patterns (3 corners)
    this.drawFinderPattern(3, 3);
    this.drawFinderPattern(this.size - 4, 3);
    this.drawFinderPattern(3, this.size - 4);

    // Alignment patterns
    const alignPatPos = getAlignmentPatternPositions(this.version);
    const numAlign = alignPatPos.length;
    for (let i = 0; i < numAlign; i++) {
      for (let j = 0; j < numAlign; j++) {
        if (!(i === 0 && j === 0) && !(i === 0 && j === numAlign - 1) && !(i === numAlign - 1 && j === 0)) {
          this.drawAlignmentPattern(alignPatPos[i], alignPatPos[j]);
        }
      }
    }

    // Reserve format & version bits
    this.drawFormatBits(0);
    this.drawVersion();
  }

  drawFinderPattern(cx, cy) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        const xx = cx + dx;
        const yy = cy + dy;
        if (xx >= 0 && xx < this.size && yy >= 0 && yy < this.size) {
          this.setFunctionModule(xx, yy, dist !== 2 && dist !== 4);
        }
      }
    }
  }

  drawAlignmentPattern(cx, cy) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        this.setFunctionModule(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    }
  }

  drawFormatBits(mask) {
    const data = (ECC_FORMAT_BITS[this.eccIdx] << 3) | mask;
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    }
    const bits = ((data << 10) | rem) ^ 0x5412;

    for (let i = 0; i <= 5; i++) this.setFunctionModule(8, i, ((bits >>> i) & 1) !== 0);
    this.setFunctionModule(8, 7, ((bits >>> 6) & 1) !== 0);
    this.setFunctionModule(8, 8, ((bits >>> 7) & 1) !== 0);
    this.setFunctionModule(7, 8, ((bits >>> 8) & 1) !== 0);
    for (let i = 9; i < 15; i++) this.setFunctionModule(14 - i, 8, ((bits >>> i) & 1) !== 0);

    for (let i = 0; i < 8; i++) this.setFunctionModule(this.size - 1 - i, 8, ((bits >>> i) & 1) !== 0);
    for (let i = 8; i < 15; i++) this.setFunctionModule(8, this.size - 15 + i, ((bits >>> i) & 1) !== 0);
    this.setFunctionModule(8, this.size - 8, true); // Always dark module
  }

  drawVersion() {
    if (this.version < 7) return;
    let rem = this.version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    const bits = (this.version << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((bits >>> i) & 1) !== 0;
      const a = this.size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      this.setFunctionModule(a, b, bit);
      this.setFunctionModule(b, a, bit);
    }
  }

  drawCodewords(data) {
    let i = 0;
    for (let right = this.size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < this.size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? this.size - 1 - vert : vert;
          if (!this.isFunction[y][x] && i < data.length * 8) {
            this.modules[y][x] = (data[i >>> 3] >>> (7 - (i & 7))) & 1;
            i++;
          }
        }
      }
    }
  }

  applyMask(mask) {
    for (let y = 0; y < this.size; y++) {
      for (let x = 0; x < this.size; x++) {
        if (this.isFunction[y][x]) continue;
        let invert = false;
        switch (mask) {
          case 0: invert = (x + y) % 2 === 0; break;
          case 1: invert = y % 2 === 0; break;
          case 2: invert = x % 3 === 0; break;
          case 3: invert = (x + y) % 3 === 0; break;
          case 4: invert = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: invert = ((x * y) % 2) + ((x * y) % 3) === 0; break;
          case 6: invert = (((x * y) % 2) + ((x * y) % 3)) % 2 === 0; break;
          case 7: invert = (((x + y) % 2) + ((x * y) % 3)) % 2 === 0; break;
        }
        if (invert) this.modules[y][x] ^= 1;
      }
    }
  }

  getPenaltyScore() {
    let result = 0;
    const n = this.size;

    // 1. Adjacent same-color modules in rows & columns
    for (let y = 0; y < n; y++) {
      let runColor = this.modules[y][0];
      let runLen = 1;
      for (let x = 1; x < n; x++) {
        if (this.modules[y][x] === runColor) {
          runLen++;
          if (runLen === 5) result += 3;
          else if (runLen > 5) result += 1;
        } else {
          runColor = this.modules[y][x];
          runLen = 1;
        }
      }
    }
    for (let x = 0; x < n; x++) {
      let runColor = this.modules[0][x];
      let runLen = 1;
      for (let y = 1; y < n; y++) {
        if (this.modules[y][x] === runColor) {
          runLen++;
          if (runLen === 5) result += 3;
          else if (runLen > 5) result += 1;
        } else {
          runColor = this.modules[y][x];
          runLen = 1;
        }
      }
    }

    // 2. 2x2 blocks of same color
    for (let y = 0; y < n - 1; y++) {
      for (let x = 0; x < n - 1; x++) {
        const c = this.modules[y][x];
        if (c === this.modules[y][x + 1] && c === this.modules[y + 1][x] && c === this.modules[y + 1][x + 1]) {
          result += 3;
        }
      }
    }

    // 3. Finder-like 1:1:3:1:1 patterns (with 4 light modules on either side)
    const finderA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    const finderB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x <= n - 11; x++) {
        let matchA = true;
        let matchB = true;
        for (let k = 0; k < 11; k++) {
          const v = this.modules[y][x + k];
          if (v !== finderA[k]) matchA = false;
          if (v !== finderB[k]) matchB = false;
          if (!matchA && !matchB) break;
        }
        if (matchA || matchB) result += 40;
      }
    }
    for (let x = 0; x < n; x++) {
      for (let y = 0; y <= n - 11; y++) {
        let matchA = true;
        let matchB = true;
        for (let k = 0; k < 11; k++) {
          const v = this.modules[y + k][x];
          if (v !== finderA[k]) matchA = false;
          if (v !== finderB[k]) matchB = false;
          if (!matchA && !matchB) break;
        }
        if (matchA || matchB) result += 40;
      }
    }

    // 4. Balance of dark and light modules
    let dark = 0;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        dark += this.modules[y][x];
      }
    }
    const total = n * n;
    const k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
    if (k > 0) result += k * 10;

    return result;
  }
}

/**
 * Encode a UTF-8 string into a QR Code matrix.
 * Automatically picks ECC M for short/medium URLs (<= 550 bytes) for extra resilience,
 * and ECC L for longer URLs (up to 2,953 bytes, Version 40-L).
 * Returns null if the text exceeds QR Version 40-L capacity.
 */
export function encodeQrCode(text, { preferredEcc = 'auto' } = {}) {
  const bytes = new TextEncoder().encode(String(text || ''));
  let eccIdx = 0; // 0 = L, 1 = M
  if (preferredEcc === 'M') {
    eccIdx = 1;
  } else if (preferredEcc === 'auto') {
    eccIdx = bytes.length <= 550 ? 1 : 0;
  }

  let version = -1;
  for (let v = 1; v <= 40; v++) {
    const countBits = v <= 9 ? 8 : 16;
    const dataBitsNeeded = 4 + countBits + bytes.length * 8;
    const capacityBits = getNumDataCodewords(v, eccIdx) * 8;
    if (dataBitsNeeded <= capacityBits) {
      version = v;
      break;
    }
  }

  // Fallback to Level L if Level M didn't fit
  if (version === -1 && eccIdx === 1) {
    eccIdx = 0;
    for (let v = 1; v <= 40; v++) {
      const countBits = v <= 9 ? 8 : 16;
      const dataBitsNeeded = 4 + countBits + bytes.length * 8;
      const capacityBits = getNumDataCodewords(v, eccIdx) * 8;
      if (dataBitsNeeded <= capacityBits) {
        version = v;
        break;
      }
    }
  }

  if (version === -1) {
    return null;
  }

  const dataCapBytes = getNumDataCodewords(version, eccIdx);
  const dataCapBits = dataCapBytes * 8;
  const bitBuf = [];

  // Mode indicator: Byte mode (0100)
  appendBits(0b0100, 4, bitBuf);
  // Character count indicator
  appendBits(bytes.length, version <= 9 ? 8 : 16, bitBuf);
  // Payload bytes
  for (let i = 0; i < bytes.length; i++) {
    appendBits(bytes[i], 8, bitBuf);
  }
  // Terminator (up to 4 zero bits)
  appendBits(0, Math.min(4, dataCapBits - bitBuf.length), bitBuf);
  // Pad to byte boundary
  while (bitBuf.length % 8 !== 0) {
    bitBuf.push(0);
  }
  // Pad codewords (0xEC, 0x11 alternating)
  let padByte = 0xec;
  while (bitBuf.length < dataCapBits) {
    appendBits(padByte, 8, bitBuf);
    padByte = padByte === 0xec ? 0x11 : 0xec;
  }

  const dataBytes = new Uint8Array(dataCapBytes);
  for (let i = 0; i < bitBuf.length; i++) {
    dataBytes[i >>> 3] |= bitBuf[i] << (7 - (i & 7));
  }

  const allCodewords = addEccAndInterleave(dataBytes, version, eccIdx);
  return new QrMatrix(version, eccIdx, allCodewords);
}

/**
 * Render a QR code as a crisp, self-contained SVG string with a 4-module quiet zone.
 * Uses a single SVG <path> for all dark modules for fast rendering and sharp edges.
 */
export function createQrSvg(text, { quietZone = 4, darkColor = '#1E241C', lightColor = '#FFFFFF', label = 'QR-Code zum Teilen' } = {}) {
  const qr = encodeQrCode(text);
  if (!qr) return null;

  const total = qr.size + quietZone * 2;
  const parts = [];
  for (let y = 0; y < qr.size; y++) {
    const row = qr.modules[y];
    let x = 0;
    while (x < qr.size) {
      if (row[x]) {
        const startX = x;
        while (x < qr.size && row[x]) x++;
        const runLen = x - startX;
        parts.push(`M${startX + quietZone},${y + quietZone}h${runLen}v1h-${runLen}z`);
      } else {
        x++;
      }
    }
  }

  const safeLabel = String(label).replace(/"/g, '&quot;');
  return {
    version: qr.version,
    size: qr.size,
    ecc: qr.eccIdx === 1 ? 'M' : 'L',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${safeLabel}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${lightColor}"/><path d="${parts.join('')}" fill="${darkColor}"/></svg>`
  };
}

/**
 * Download a QR SVG as a high-resolution PNG file using an offscreen canvas.
 */
export function downloadQrPng(qrSvgString, filename = 'entdecker-checker-qr.png', pixelSize = 640) {
  return new Promise((resolve) => {
    try {
      const svgBlob = new Blob([qrSvgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = pixelSize;
          canvas.height = pixelSize;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = false;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, pixelSize, pixelSize);
          ctx.drawImage(img, 0, 0, pixelSize, pixelSize);
          URL.revokeObjectURL(url);
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          resolve(true);
        } catch {
          URL.revokeObjectURL(url);
          resolve(false);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(false);
      };
      img.src = url;
    } catch {
      resolve(false);
    }
  });
}
