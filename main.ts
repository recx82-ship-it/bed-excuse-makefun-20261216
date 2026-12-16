// The Funniest One-Line Excuse Your Bed Gave
// Node standard library only. Writes one line, in the bed's own voice,
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 280;
// Sharpened: frame "five more minutes" as a signed lease renewal so
// the bed sounds smugly legal, not just stubborn.
// Final polish: end on a second twist — the bed refuses early
// checkout because the sleeper already "prepaid in drool."
const line =
  "I didn't trap you — at 3 a.m. you whispered 'five more minutes' and renewed your lease, so I'm honouring the contract: no early checkout, you prepaid in drool.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line with no newlines.");
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be empty or only whitespace.");
}
if ([...line].length > LIMIT) {
  throw new Error(`Entry is ${[...line].length} characters; limit is ${LIMIT}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${[...line].length}/${LIMIT} characters to /output/entry.txt`);
console.log(line);
