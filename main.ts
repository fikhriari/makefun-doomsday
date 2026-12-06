// Doomsday prediction entry: writes this entrant's one-line doomsday prediction to /output/entry.txt.
// The line pairs a calendar joke with its consequence, so the date and the reason are one idea.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DAY = "1 April 2039";
const REASON =
  "the world ends on April Fools' Day, so nobody evacuates: the four horsemen look like a prank channel.";
const LINE = `${DAY} — ${REASON}`;

// Keep the file inside the 1-200 character gate at submit time, not just by eye.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE);

console.log(`entry.txt written: ${LINE.length} characters`);