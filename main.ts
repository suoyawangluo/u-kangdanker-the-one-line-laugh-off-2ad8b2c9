// The One-Line Laugh-Off — writes one funny line to /output/entry.txt.
// Node standard library only. Gate: 1-200 chars, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My printer only works if I threaten it out loud, which HR has now formally documented.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify the written file is byte-identical to the entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry.txt does not match the entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} chars, verified round-trip)`);
