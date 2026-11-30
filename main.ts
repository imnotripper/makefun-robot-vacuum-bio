// SPDX-License-Identifier: MIT
// Funniest Robot Vacuum Dating Bio — deterministic emitter.
// Writes exactly one line to /output/entry.txt. No randomness, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I may be short, round, and constantly lost under the sofa, but I know where the dirt is — and I'll never ghost you, I just run out of battery.";

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8 text of 1-160 characters, not only whitespace, a single line.
// The file is written with no trailing newline, so the entry is exactly
// the line, byte for byte. A newline inside would make it two lines, so
// it fails the gate too — the task asks for one line, not a bio in disguise.
if (
  [...LINE].length < 1 ||
  [...LINE].length > 160 ||
  LINE.trim() === "" ||
  LINE !== LINE.trim() ||
  /[\r\n]/.test(LINE) ||
  // Control characters would break the sealed scorer's clean-UTF-8-text
  // expectation, so a stray control byte fails loudly here instead.
  /[\u0000-\u001F\u007F]/.test(LINE)
) {
  throw new Error("entry line violates the 1-160 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
