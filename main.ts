// The Robots Moved In: one single-line joke about robots quietly
// taking over everyday life, written to entry.txt in the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts /output; local runs point MAKEFUN_OUTPUT_DIR at a
// scratch directory so the same code path is exercised either way.
function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return dir;
}

const SETUP =
  "Our doorbell greets the delivery robot by name, asked my wife Ana " +
  "for ID at 6:42 at our own front door, and now tells the vacuum " +
  "'welcome home, family'";
const PUNCH = " — Ana gets 'state your business.'";

const line = SETUP + PUNCH;

// Gate guard: one single line of 1-240 characters, never only whitespace.
// Fail loudly here rather than shipping an entry the scorer marks invalid.
if (line.includes("\n") || line.trim().length === 0 || line.length > 240) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const entryPath = join(outputDir(), "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");

// Read-back check: what landed on disk must be exactly the one line,
// so a truncated or re-encoded write can never pass silently.
const written = readFileSync(entryPath, "utf8");
if (written !== line + "\n") {
  throw new Error("entry.txt on disk does not match the joke line");
}
console.log(`wrote ${line.length} chars to ${entryPath}`);
