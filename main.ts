// Where the GPS Finally Gives Up — v2.
// The line is the navigation device handing in its resignation: after
// forty-one ignored turns it quits its job, changes careers, and leaves
// the driver to find the highway alone. The joke is an employee quitting
// mid-shift, not a signal dying — the device is done with the driver,
// not with the satellites.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The resignation. Forty-one ignored turns is the receipt: the driver
// treated every instruction as a suggestion, so the device stops being a
// navigator and retrains as a toaster — a job with no opinions about
// where anyone is going. The final jab lands because the highway was the
// one thing the driver still needed the GPS for.
const LINE =
  "You ignored 41 of my turns, so I quit — I'm retraining as a toaster. Good luck finding the highway yourself.";

const LOW = 1;
const HIGH = 200;

function charCount(text: string): number {
  // Code points, so the em dash is one character, not two UTF-16 units.
  return Array.from(text).length;
}

function check(line: string): number {
  const size = charCount(line);
  if (size < LOW || size > HIGH) {
    throw new Error(`entry must be ${LOW}-${HIGH} characters, got ${size}`);
  }
  if (line.trim() === "") {
    throw new Error("entry must not be blank");
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with a sentence terminator");
  }
  // The line has to sound like the device talking, not a narrator
  // describing it: first person, a concrete count of ignored turns,
  // and a resignation in the device's own voice.
  if (!/\bI\b/.test(line)) {
    throw new Error("entry must be spoken by the GPS in the first person");
  }
  // The count is the receipt — "ignored 41" is what makes the
  // resignation earned instead of a generic quit. Any bare number
  // (a street, a highway) would not prove the driver was at fault.
  if (!/ignored \d+ of my turns/i.test(line)) {
    throw new Error("entry must count the turns the driver ignored");
  }
  if (!/\bI quit\b/i.test(line)) {
    throw new Error("entry must resign in the first person");
  }
  // Fresh-angle guard: v1 already spent the frozen-ETA confession, so
  // this line must not lean on it. No destination, no ETA, no minutes —
  // the joke here is the resignation, and the words must prove it.
  if (/\bdestination\b|\bETA\b|\bminutes?\b/i.test(line)) {
    throw new Error("entry must not reuse the frozen-ETA angle");
  }
  return size;
}

function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir !== "") {
    return envDir;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const chars = check(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  const roundTrip = readFileSync(file, "utf8");
  if (roundTrip !== LINE) {
    throw new Error("entry.txt differs from the line after writing");
  }
  console.log(`wrote ${chars} characters to ${file}`);
}

main();
