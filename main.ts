// Entry text lives in entry.txt beside this script; this program only
// copies it to the output directory after checking the gate.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

const text = readFileSync(source, "utf8");
// Gate: 1-160 characters, not only whitespace. The count is on the entry
// line itself (trailing newline excluded), matching the scorer's text.
const line = text.replace(/\r?\n$/, "");
if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${line.length} chars to ${target}`);
