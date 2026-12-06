// Doomsday prediction entry: writes this entrant's one-line doomsday prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1 April 2039 — the world ends on April Fools' Day, so nobody evacuates: the four horsemen look like a prank channel.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE);

console.log(`entry.txt written: ${LINE.length} characters`);