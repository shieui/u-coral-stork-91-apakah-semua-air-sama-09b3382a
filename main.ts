import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line answer (Indonesian) to "Apakah semua air sama?"
// No — well water refreshes, gutter water makes you vomit:
// same H2O, only a different address.
const LINE =
  "Tidak: air sumur bikin segar, air got bikin muntah \u2014 sama-sama H\u2082O, cuma beda alamat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify: the file on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error(`entry.txt mismatch: wrote ${LINE.length} chars, read back ${written.length} chars`);
  process.exit(1);
}
