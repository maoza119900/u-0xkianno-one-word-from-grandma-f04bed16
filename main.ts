// One Word From Grandma — entry program.
//
// Writes exactly one word, the word our grandma would text about AI,
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The word is a fixed constant. No clock, no randomness, no network,
// no file reads: two runs produce byte-identical output.
//
// Gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8 text
// of 1 to 30 characters, not only white space. This program checks that
// gate on its own output before writing it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word grandma would text about AI: "robot", the way she would
// actually spell it — the classic grandma typo, warm and a little baffled.
// One word, five letters, no punctuation tricks: exactly what the brief asks.
const WORD = "Robit";

// Self-check the gate before writing anything.
if (WORD.length < 1 || WORD.length > 30) {
  throw new Error(`gate: word must be 1-30 characters, got ${WORD.length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("gate: word must not be only white space");
}
if (WORD.trim().split(/\s+/).length !== 1) {
  throw new Error("gate: entry must be exactly one word");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${WORD}\n`, "utf8");
