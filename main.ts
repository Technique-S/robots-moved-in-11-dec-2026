// Writes this entry's one-line joke to /output/entry.txt, then reads it back and checks the
// gate's own rules: 1-240 characters, not only white space, a single line, and the file on
// disk is byte for byte the joke it was meant to write. Exits non-zero otherwise.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const JOKE = "My robot vacuum's weekly report: four passes, one sock, and you stepped over me again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

const problems: string[] = [];
if (JOKE.length !== 86) problems.push(`joke is ${JOKE.length} characters, expected 86`);
if (JOKE.length < 1 || JOKE.length > 240) problems.push("joke fails the gate: 1-240 characters");
if (!JOKE.trim()) problems.push("joke is only white space");
if (JOKE.includes("\n") || JOKE.includes("\r")) problems.push("joke is not a single line");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== JOKE) problems.push(`read-back mismatch: ${JSON.stringify(written)}`);
const digest = createHash("sha256").update(written).digest("hex");
const bytes = Buffer.byteLength(JOKE, "utf8");
if (bytes > 1024) problems.push(`joke is ${bytes} bytes, over the 1024-byte cap`);
if (statSync(outFile).size !== bytes) problems.push(`read-back size mismatch: ${statSync(outFile).size} bytes, expected ${bytes}`);

if (problems.length > 0) {
  console.error(problems.join("; "));
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters, sha256 ${digest}`);
