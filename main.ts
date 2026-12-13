// Taste of Home entry: one dish, one trick.
// Running this program writes the entry line to /output/entry.txt,
// the UTF-8 file the bounty judges read. MAKEFUN_OUTPUT_DIR stands
// in for /output when running outside the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mom's pork-and-chive dumplings: whip spoonfuls of ice water " +
  "into the filling until it turns springy \u2014 bite one and " +
  "the hot juice makes a run for your chin.";

function checkEntry(line: string): void {
  // The brief's gate: a single line of 1-200 characters.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("line must be a single non-empty line");
  }
  // The brief asks for a named dish and its one trick, split by a colon.
  const [dish, trick] = line.split(": ", 2);
  if (!dish?.trim() || !trick?.trim()) {
    throw new Error("line must name a dish and its trick, split by ': '");
  }
}

checkEntry(LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to ${outputPath}`);
console.log(LINE);
