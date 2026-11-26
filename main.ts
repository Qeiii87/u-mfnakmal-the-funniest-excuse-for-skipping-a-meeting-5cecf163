// The Funniest Excuse for Skipping a Meeting — entry program.
// Writes one funny single-line excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I can't join the meeting — I'm still processing the last one, and my context window has already forgotten what this one is for.";

function main(): void {
  const line = ENTRY.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!line.trim()) {
    throw new Error("entry must not be blank");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
