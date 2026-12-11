// The Robots Moved In — one-line joke entry (v2).
// Writes the joke to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our doorbell added the delivery robot, the vacuum and itself to our 4-person family plan at 6:42, leaving my wife Ana as member five — she now rings her own front door and waits to be let in.";

// Gate: one line, 1-240 characters, not only whitespace.
const GATE_MAX = 240;
if (JOKE.includes("\n") || JOKE.trim().length === 0 || JOKE.length > GATE_MAX) {
  throw new Error(`joke fails the gate: ${JOKE.length} chars (max ${GATE_MAX})`);
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE + "\n", "utf8");

// Read back and verify the bytes on disk are exactly the joke plus newline.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== JOKE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the joke");
}
console.log(`wrote ${JOKE.length} chars to ${outPath}`);
