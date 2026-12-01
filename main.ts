// The Friday Afternoon Alibi — entry program.
//
// Writes the excuse, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 160 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The alibi, after breaking something on a Friday afternoon: I didn't
// break prod, I gave it the weekend off — it just hasn't come back yet.
// The excuse reframes the breakage as a kindness, and the timing does
// the rest.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't break prod on a Friday, I gave it the weekend off — it just hasn't come back yet.";

// An alibi that is too long is no alibi at all: the gate drops it
// with a 0. Check the length here, loudly, before anything is written.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`alibi is ${LINE.length} characters; allowed 1-160`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
