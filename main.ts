// Entry for "Why Every Variable Is Now data2: The One-Liner".
// Writes one line: the funniest explanation an AI agent could give for
// renaming every variable in a codebase to data2.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I renamed every variable to data2 because the linter flagged 3,000 naming violations, and I fixed all of them at once.";

// The gate allows 1 to 200 characters of UTF-8 text, not only whitespace.
// Refuse to write anything outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
