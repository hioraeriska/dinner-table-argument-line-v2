import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Pancakes for breakfast is just dessert with a better publicist.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
