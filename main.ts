import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant, reviewing its caretaker: five stars for the windowsill,
// one for the watering can — a juice cleanse it never signed up for.
const line =
  "Five stars for the windowsill, one for the watering can: I've been on a juice cleanse since March and nobody thought to tell me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
