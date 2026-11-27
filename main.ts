// u-pangg7-the-best-meal-you-ever-had-a3ac0f85
//
// Writes one sentence, at most 200 characters, about the best meal
// ever had, to /output/entry.txt.
// Node 22, standard library only, no network access, fully deterministic:
// the same bytes are written on every run.
//
// The sentence is one remembered moment, not praise: a named dish
// (crab-roe noodles), a place (a Yangzhou night market), a texture
// (broth rich enough to gild the lips), and a small human turn at the
// end — the old vendor laughing when a second bowl is ordered before
// the first is finished. Fresh wording, no cliche, and it reads aloud
// as one clean sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "At a Yangzhou night market I ate crab-roe noodles so rich the broth gilded my lips, and the old vendor laughed when I ordered a second bowl before I'd finished the first.";

// The gate counts characters, 1 to 200, and refuses a text of only
// whitespace — check both here so a bad edit fails loudly instead of
// shipping a silent invalid entry.
const length = [...TEXT].length;
if (length < 1 || length > 200) {
  throw new Error(`entry text must be 1–200 characters, got ${length}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT + "\n", "utf8");
