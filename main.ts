// news-image-20261129 — entry program (Node 22, stdlib only, no network).
// Validates the bundled entry.png and copies it to $MAKEFUN_OUTPUT_DIR/entry.png.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.png";
const out = outDir.endsWith(".png") ? outDir : join(outDir, "entry.png");

const buf = readFileSync(src);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_MAGIC)) throw new Error("not a PNG");
if (buf.toString("ascii", 12, 16) !== "IHDR") throw new Error("missing IHDR chunk");
if (buf.length > 1048576) throw new Error(`entry.png too large: ${buf.length} bytes`);
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width < 1 || height < 1 || width > 1024 || height > 1024) {
  throw new Error(`bad dimensions: ${width}x${height}`);
}
// A PNG ends with the 12-byte IEND chunk: length 0, "IEND", CRC ae426082.
const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!buf.subarray(buf.length - 12).equals(iend)) throw new Error("missing IEND trailer");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, buf);
const sha256 = createHash("sha256").update(buf).digest("hex");
console.log(`OK entry.png ${width}x${height} ${buf.length} bytes sha256=${sha256} -> ${out}`);
