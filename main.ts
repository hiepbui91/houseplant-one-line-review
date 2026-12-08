import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line review, exactly as submitted.
const REVIEW_LINE =
  "Five stars for the windowsill, one for the watering can: I've been on a juice cleanse since March and nobody thought to tell me.";

function writeEntry(outputDir: string, line: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outputDir, REVIEW_LINE);
