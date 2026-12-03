import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Earth: An Alien's Verdict — a fixed, deterministic entry.
// Two sentences, <= 250 chars, written by the builder (not copied).
const ENTRY =
  "The concierge, a man named Dave, charged me 40 credits for a room whose heating unit was a small dog asleep on my face at 3am. One star: checkout took fourteen hours, and nobody on this planet has heard of a refund.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
