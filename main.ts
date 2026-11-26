import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One childhood memory, one sentence, 1-280 chars (sealed gate).
const ENTRY =
  "Grandma still hums off-key over the rice pot while the afternoon rain drums on the zinc roof, and for one breath I am seven again, barefoot, waiting for the first spoonful.";

// Self-checking gate: exactly one non-empty line, 1-280 chars, ends in a full stop.
function gate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: entry is whitespace only");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate: length ${text.length} outside 1..280`);
  }
  const lines = text.split("\n");
  if (lines.length !== 1) throw new Error(`gate: expected 1 line, got ${lines.length}`);
  if (text.includes("\r")) throw new Error("gate: entry contains a carriage return");
  if (!text.endsWith(".")) throw new Error("gate: entry must end with a full stop");
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
