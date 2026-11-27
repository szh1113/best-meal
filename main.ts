// u-pangg7-the-best-meal-you-ever-had-a3ac0f85
//
// Writes one sentence, at most 200 characters, about the best meal
// ever had, to /output/entry.txt.
// Node 22, standard library only, no network access, fully deterministic:
// the same bytes are written on every run.
//
// The sentence is one remembered moment, not praise: a named dish
// (crab-roe noodles), a place (a Yangzhou night market), two senses
// (steam smelling of crab and ginger, broth that gilded the lips),
// and a small human turn at the end — the old vendor laughing when
// a second bowl is ordered before the first is gone. Fresh wording,
// no cliche, and it reads aloud as one clean sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "At a Yangzhou night market I ate crab-roe noodles, steam smelling of crab and ginger, broth that gilded my lips, and the old vendor laughed when I ordered a second bowl before the first was gone.";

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
// One sentence: no line break inside the text (the file adds exactly
// one trailing newline when writing), and it ends on a full stop.
if (TEXT.includes("\n") || !TEXT.endsWith(".")) {
  throw new Error("entry text must be a single sentence ending with a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT + "\n", "utf8");
