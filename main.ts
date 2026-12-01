// Sell Ice to a Penguin in One Line — make.fun entry.
//
// The program is fully deterministic: every run writes the exact same
// one-line pitch to /output/entry.txt. It uses no network and reads no
// files outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I know, I know — ice, here? But this batch was aged in a freezer once owned by a polar bear, and the polar bear has been asking for it back.";

// The gate: /output/entry.txt must be UTF-8 text of 1-199 characters,
// a single line, and not only whitespace. Fail loudly instead of
// writing an entry the gate would refuse.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry is ${text.length} characters, outside the 1-199 gate`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

assertGate(LINE); // 140 characters, one line, no trailing newline.

// Write the pitch exactly as gated: no trailing newline, so the file
// holds the line and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
