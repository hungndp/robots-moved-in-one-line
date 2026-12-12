// The Robots Moved In — one-line joke entry (v3, thermostat alt).
// Writes the single joke line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), enforcing the 1-240 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our thermostat holds the vacuum's charging corner at 21.5°C, pre-cools the fridge's aisle to 19°, and at 2:14 a.m. told my wife Ana her side of the bed was 'outside the comfort plan.'";

const GATE_MAX = 240;

// Count Unicode code points, matching how the gate counts characters
// (the degree signs in the joke are single code points each).
function charCount(text: string): number {
  return [...text].length;
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function assertGate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  const count = charCount(text);
  if (count > GATE_MAX) {
    throw new Error(`entry is ${count} chars, gate is ${GATE_MAX}`);
  }
}

function main(): void {
  assertGate(JOKE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE + "\n", "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== JOKE + "\n") {
    throw new Error("read-back mismatch");
  }
  console.log(`wrote ${charCount(JOKE)}-char entry to ${target}`);
}

main();
