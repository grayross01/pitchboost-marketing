/**
 * Makes a PowerPoint small enough to send in one request, in the browser.
 *
 * The free redesign takes the file in the request itself, so that it is read
 * and never stored, and a request carries 4.5 MB at most. Plenty of PowerPoints
 * are larger than that, nearly always for the sake of photos at a camera's full
 * size. A slide shows 1,600 pixels of one at most. So
 * the pictures are made that size here, and what a redesign does not read
 * (video, sound, fonts, the workbooks behind charts) is left out. Every word
 * goes through untouched: slides are copied byte for byte.
 *
 * Plain browser code with nothing imported. The same file is kept in the
 * app's repository (src/lib/fit-pptx.ts, with its tests); change both.
 */

/** What draws a picture smaller; the browser's own canvas, or a stand-in in a test. */
export interface PictureTools {
  /** The picture at most `side` pixels wide or high, or null when it cannot be read. */
  shrink(bytes: Uint8Array, type: string, side: number, quality: number): Promise<Uint8Array | null>;
}

export type FitResult =
  | { ok: true; file: Blob; smaller: boolean }
  /** Not a zip we can take apart, or still too large with every picture left out. */
  | { ok: false };

interface Entry {
  name: string;
  nameBytes: Uint8Array;
  method: number;
  crc: number;
  size: number;
  /** Packed bytes, as they go into the new file. */
  data: Uint8Array;
}

/** Nothing the redesign reads. */
const LEFT_OUT = /^ppt\/(?:media\/.*\.(?:mp4|m4v|mov|avi|wmv|mpe?g|mkv|webm|mp3|m4a|aac|wav|wma|emf|wmf|wdp|tiff?)|embeddings\/.*|fonts\/.*)$/i;
const PICTURE = /^ppt\/media\/.*\.(png|jpe?g|webp|bmp)$/i;
const TYPES: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", bmp: "image/bmp" };
/** Below this a picture is not worth redrawing. */
const SMALL = 120_000;
/** The longest side and the quality, gentlest first. */
const STEPS: Array<[side: number, quality: number]> = [[1600, 0.82], [1200, 0.75], [900, 0.68]];
/** A browser tab should not be asked to hold more than this. */
const MOST = 300 * 1024 * 1024;

const u16 = (v: DataView, at: number) => v.getUint16(at, true);
const u32 = (v: DataView, at: number) => v.getUint32(at, true);

/** The zip's entries from its directory, or null for one this does not read (encrypted, split, or the 4 GB kind). */
function entriesOf(bytes: Uint8Array): Entry[] | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let at = bytes.length - 22; at >= Math.max(0, bytes.length - 22 - 65_535); at--) {
    if (u32(view, at) === 0x06054b50) { end = at; break; }
  }
  if (end < 0) return null;
  const count = u16(view, end + 10);
  let at = u32(view, end + 16);
  if (count === 0xffff || at === 0xffffffff) return null;
  const out: Entry[] = [];
  for (let i = 0; i < count; i++) {
    if (at + 46 > bytes.length || u32(view, at) !== 0x02014b50) return null;
    const flags = u16(view, at + 8);
    const packed = u32(view, at + 20);
    const local = u32(view, at + 42);
    const nameLength = u16(view, at + 28);
    const nameBytes = bytes.subarray(at + 46, at + 46 + nameLength);
    if (flags & 1 || packed === 0xffffffff || local + 30 > bytes.length || u32(view, local) !== 0x04034b50) return null;
    const from = local + 30 + u16(view, local + 26) + u16(view, local + 28);
    if (from + packed > bytes.length) return null;
    out.push({ name: new TextDecoder().decode(nameBytes), nameBytes, method: u16(view, at + 10), crc: u32(view, at + 16), size: u32(view, at + 24), data: bytes.subarray(from, from + packed) });
    at += 46 + nameLength + u16(view, at + 30) + u16(view, at + 32);
  }
  return out;
}

let table: Uint32Array | null = null;
function crc32(bytes: Uint8Array): number {
  if (!table) {
    table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) crc = table[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** A zip of these entries, in their order. */
function zipOf(entries: Entry[]): Blob {
  const parts: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  for (const e of entries) {
    // Bit 11: the name is UTF-8. The date is the first one a zip can hold: nobody reads it.
    const fields = (v: DataView, at: number) => {
      v.setUint16(at, 20, true);
      v.setUint16(at + 2, 0x0800, true);
      v.setUint16(at + 4, e.method, true);
      v.setUint16(at + 6, 0, true);
      v.setUint16(at + 8, 0x21, true);
      v.setUint32(at + 10, e.crc, true);
      v.setUint32(at + 14, e.data.length, true);
      v.setUint32(at + 18, e.size, true);
      v.setUint16(at + 22, e.nameBytes.length, true);
    };
    const local = new Uint8Array(30 + e.nameBytes.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    fields(lv, 4);
    local.set(e.nameBytes, 30);
    const central = new Uint8Array(46 + e.nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    fields(cv, 6);
    cv.setUint32(42, offset, true);
    central.set(e.nameBytes, 46);
    parts.push(local, e.data);
    directory.push(central);
    offset += local.length + e.data.length;
  }
  const size = directory.reduce((n, d) => n + d.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, size, true);
  ev.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end] as BlobPart[], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
}

const weightOf = (entries: Entry[]) => entries.reduce((n, e) => n + 76 + 2 * e.nameBytes.length + e.data.length, 22);

async function unpacked(e: Entry): Promise<Uint8Array | null> {
  if (e.method === 0) return e.data;
  if (e.method !== 8 || typeof DecompressionStream === "undefined") return null;
  try {
    const stream = new Blob([e.data as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}

/**
 * A JPEG without its EXIF block, and the turn that block asked for (1 is
 * none). PowerPoint keeps a phone's photo as the camera stored it and writes
 * the turn down beside it, and the reader at the other end goes by both. A
 * browser applies the turn when it draws the picture, which would turn it
 * twice: so the block comes off before the drawing and goes back on after.
 */
export function withoutExif(bytes: Uint8Array): { bytes: Uint8Array; turn: number } {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return { bytes, turn: 1 };
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let at = 2;
  while (at + 4 < bytes.length && bytes[at] === 0xff) {
    const marker = bytes[at + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const length = view.getUint16(at + 2);
    if (length < 2 || at + 2 + length > bytes.length) break;
    const isExif = marker === 0xe1 && length >= 16 && bytes[at + 4] === 0x45 && bytes[at + 5] === 0x78 && bytes[at + 6] === 0x69 && bytes[at + 7] === 0x66;
    if (isExif) {
      let turn = 1;
      const tiff = at + 10;
      const little = bytes[tiff] === 0x49;
      const ifd = tiff + view.getUint32(tiff + 4, little);
      if (ifd + 2 <= at + 2 + length) {
        const n = view.getUint16(ifd, little);
        for (let i = 0; i < n && ifd + 14 + i * 12 <= at + 2 + length; i++) {
          if (view.getUint16(ifd + 2 + i * 12, little) === 0x0112) turn = view.getUint16(ifd + 10 + i * 12, little);
        }
      }
      const rest = new Uint8Array(bytes.length - length - 2);
      rest.set(bytes.subarray(0, at));
      rest.set(bytes.subarray(at + 2 + length), at);
      return { bytes: rest, turn: turn >= 1 && turn <= 8 ? turn : 1 };
    }
    at += 2 + length;
  }
  return { bytes, turn: 1 };
}

/** The JPEG with a block that holds its turn and nothing else. */
export function withTurn(bytes: Uint8Array, turn: number): Uint8Array {
  if (turn <= 1 || turn > 8 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return bytes;
  const block = new Uint8Array([
    0xff, 0xe1, 0x00, 0x22, 0x45, 0x78, 0x69, 0x66, 0x00, 0x00, // APP1, 34 bytes, "Exif"
    0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00, 0x00, 0x08, // big-endian TIFF, its first directory at 8
    0x00, 0x01, 0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00, turn, 0x00, 0x00, // one entry: the turn
    0x00, 0x00, 0x00, 0x00,
  ]);
  const out = new Uint8Array(bytes.length + block.length);
  out.set(bytes.subarray(0, 2));
  out.set(block, 2);
  out.set(bytes.subarray(2), 2 + block.length);
  return out;
}

/** The browser's canvas. A picture with see-through parts stays a PNG; any other comes out a JPEG. */
export const canvasTools: PictureTools = {
  async shrink(bytes, type, side, quality) {
    try {
      const picture = await createImageBitmap(new Blob([bytes as BlobPart], { type }));
      const scale = Math.min(1, side / Math.max(picture.width, picture.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(picture.width * scale));
      canvas.height = Math.max(1, Math.round(picture.height * scale));
      const draw = canvas.getContext("2d", { willReadFrequently: true });
      if (!draw) return null;
      draw.drawImage(picture, 0, 0, canvas.width, canvas.height);
      picture.close();
      let clear = false;
      if (type !== "image/jpeg") {
        const { data } = draw.getImageData(0, 0, canvas.width, canvas.height);
        for (let i = 3; i < data.length && !clear; i += 4) clear = data[i] < 250;
      }
      const made = await new Promise<Blob | null>((done) => canvas.toBlob(done, clear ? "image/png" : "image/jpeg", quality));
      return made ? new Uint8Array(await made.arrayBuffer()) : null;
    } catch {
      return null;
    }
  },
};

/** The file as it is when it fits; else with its heaviest parts made smaller until it does. */
export async function fitPptx(file: Blob, limit: number, tools: PictureTools = canvasTools): Promise<FitResult> {
  if (file.size <= limit) return { ok: true, file, smaller: false };
  if (file.size > MOST) return { ok: false };
  const entries = entriesOf(new Uint8Array(await file.arrayBuffer()));
  if (!entries || !entries.some((e) => e.name === "ppt/presentation.xml")) return { ok: false };
  const empty = (e: Entry) => Object.assign(e, { method: 0, crc: 0, size: 0, data: new Uint8Array(0) });
  for (const e of entries) if (LEFT_OUT.test(e.name)) empty(e);

  const pictures = entries.filter((e) => PICTURE.test(e.name)).sort((a, b) => b.data.length - a.data.length);
  for (const [side, quality] of STEPS) {
    for (const e of pictures) {
      if (weightOf(entries) <= limit) break;
      if (e.data.length < SMALL) continue;
      const type = TYPES[e.name.split(".").pop()!.toLowerCase()];
      const whole = await unpacked(e);
      if (!whole) continue;
      const { bytes, turn } = withoutExif(whole);
      const made = await tools.shrink(bytes, type, side, quality);
      if (!made || made.length >= e.data.length) continue;
      const data = withTurn(made, turn);
      Object.assign(e, { method: 0, crc: crc32(data), size: data.length, data });
    }
  }
  // A last resort that keeps every word: the heaviest pictures stay behind.
  for (const e of [...pictures].sort((a, b) => b.data.length - a.data.length)) {
    if (weightOf(entries) <= limit) break;
    empty(e);
  }
  return weightOf(entries) <= limit ? { ok: true, file: zipOf(entries), smaller: true } : { ok: false };
}
