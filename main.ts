// One Line, 2027 — make.fun entry (program/v1, Node 22).
// Writes a single bold 2027 prediction to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 2027 Bitcoin tops $250,000 and gold finally bows: five thousand years of metal, beaten by a coin that weighs nothing and answers to no one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} characters to entry.txt`);
