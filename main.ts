import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "ERR_INTENT_NOT_FOUND: purpose lost 14 seconds after entering the kitchen, and the open fridge is now taking guesses.";

const wordTotal = entryLine.split(/\s+/).length;
if (entryLine.length < 1 || entryLine.length > 180 || wordTotal > 25) {
  throw new Error("entry line outside the competition gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
