// The Easiest Bounty in the World — exactly one word.
//
// The whole entry is a single word written to /output/entry.txt
// (program/v1): no punctuation, no extra whitespace, no trailing newline,
// matching the convention of earlier program/v1 one-word entries.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "collywobbles";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The entry must stay exactly one word: letters only, nothing around it.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error(`Entry is not exactly one word: "${WORD}"`);
}

writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
console.log(`Wrote "${WORD}" (${WORD.length} characters) to ${outDir}/entry.txt`);
