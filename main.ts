// Planet Earth v2.0 Patch Notes — make.fun entry
// u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
//
// Writes one patch-note line for Planet Earth v2.0 to /output/entry.txt
// (no trailing newline) and prints it to stdout.
// Node 22+, no dependencies, no network, no clock, no randomness.
//
// The line: the appendix, deprecated like a legacy feature. It never had
// a documented purpose, it occasionally crashes the host without warning,
// and taking it out still needs scheduled downtime — the most honest
// deprecation notice a body part ever got. The joke lands because every
// clause is true: the appendix really is vestigial, appendicitis really
// is a crash with no warning, and surgery really is scheduled downtime.
// Straight changelog voice throughout; no wink, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Deprecated: the appendix. It served no documented purpose, crashed the host without warning, and its removal requires scheduled downtime.";

const outDir =
  process.env.OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT_DIR ||
  "/output";

// Gate self-check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 180 characters, a single line, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// The gate counts characters, but the leaderboard's Size column counts
// bytes; keep both in view and reject control characters outright so the
// line survives transport byte for byte.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (bytes !== chars) {
  console.log(`note: entry is ${chars} characters, ${bytes} bytes`);
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
