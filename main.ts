import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Pancakes for breakfast";
const PAYOFF = "is just dessert with a better publicist.";
const line = `${SETUP} ${PAYOFF}`;

function writeEntry(dir: string, name: string, text: string): void {
  writeFileSync(join(dir, name), text, "utf8");
}

const ENTRY_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeEntry(outDir, ENTRY_FILE, line);
