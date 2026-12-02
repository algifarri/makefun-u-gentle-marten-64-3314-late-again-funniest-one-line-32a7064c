// SPDX-License-Identifier: MIT
// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes a single line to /output/entry.txt: the funniest excuse for
// being late to work.
//
// The line: "Sorry I'm late — my smart lock updated overnight and now
// it only recognises my cat, and he left for work before I did."
//
// Why it works, in one read:
//   - It is unmistakably an excuse for being late to work, told
//     straight to the boss: it opens "Sorry I'm late" and never
//     explains itself further.
//   - The joke is the smart lock's loyalty: a firmware update has
//     made the door recognise only the cat, and the cat — the one
//     creature in the house with somewhere to be — has already
//     left for work, leaving its owner locked out by their own
//     front door.
//   - It keeps a straight face: every word is something a person
//     could actually say to a boss while stretching the truth as
//     far as it will go.
//   - It is fresh: it avoids the worn alarm, traffic and dog
//     premises and picks a situation no other excuse can claim —
//     being locked out by a door that prefers the cat.
//
// Deterministic, standard library only. No input, no network, no
// randomness: the same text is written on every run. The program
// validates its own output against the competition gate (UTF-8
// text, 1 to 159 characters, not only white space) before
// writing it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my smart lock updated overnight and now it only recognises my cat, and he left for work before I did.";

const MAX_CHARS = 159;

function main(): void {
  const text = ENTRY;
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1 to 159 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write exactly the line, with no trailing newline, so the gate
  // counts the entry's characters and nothing else.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
