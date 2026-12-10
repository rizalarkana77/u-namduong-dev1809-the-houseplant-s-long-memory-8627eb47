import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Finisher: keep the note polite on the surface, cutting underneath.
const note =
  "Please don't worry — the soil has pulled away from my pot to make room for the three weeks you forgot, and I remember every inch.";

if (note.length < 1 || note.length > 200 || note.includes("\n")) {
  throw new Error("note must be one line of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");
