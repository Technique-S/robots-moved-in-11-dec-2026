// Writes this entry's joke to /output/entry.txt, then reads it back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE = "My robot vacuum's weekly report: four passes, one sock, and you stepped over me again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== JOKE) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters`);
