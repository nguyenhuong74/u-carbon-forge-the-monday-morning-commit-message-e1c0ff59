// The Monday Morning Commit Message
// Writes one single-sentence git commit message to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = dirname(OUTPUT_PATH);

// The one commit message: a late-Friday "quick fix" that waited out the
// weekend and took production down first thing Monday morning.
const ENTRY =
  "fix: prod broke Monday morning because Friday's 5:59pm 'quick fix' spent the whole weekend plotting its revenge";

function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One sentence: exactly one sentence-terminating period at the end is
  // allowed, and no other sentence breaks inside the line.
  const inner = text.endsWith(".") ? text.slice(0, -1) : text;
  if (/[.!?]/.test(inner)) {
    throw new Error("entry must be a single sentence");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
