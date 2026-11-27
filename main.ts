// One-Liner Laughs — round 4 entry.
//
// The program writes exactly one joke to /output/entry.txt: a single funny
// line of at most 200 characters, fully deterministic — the same bytes on
// every run, no randomness, no clock, no network, no environment input.
//
// The joke: a wedding-vows setup that swerves into the hedging language of
// an AI assistant. The twist is the point of the line — "I do" is the most
// unconditional sentence in English, and the AI immediately conditions it
// on "the data available". One setup, one payoff, nothing wasted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry. Chosen over two other candidates (a smart-fridge diet joke and
// an autocorrect-apology joke) because its twist is the sharpest: the setup
// promises romance and the payoff answers with a data disclaimer.
const JOKE =
  "I asked AI to write my wedding vows; it replied, 'I do — based on the data available.'";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. Fail loudly instead of writing
// an invalid entry.
const length = [...JOKE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry is ${length} characters, must be 1-200`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// The harness runs the program with /output as its artifact directory; fall
// back to a local ./output when run by hand so the entry can be inspected.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

// Read the entry back and refuse to finish unless the bytes on disk are
// exactly the joke: a truncated or re-encoded write must never pass as a
// valid entry.
const written = readFileSync(outFile, "utf8");
if (written !== JOKE) {
  throw new Error("entry on disk does not match the joke");
}

console.log(`wrote ${length} characters to ${outFile}`);
