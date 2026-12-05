import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin closes at $44,200 on Sunday. Saturday's $3.7B liquidation cascade flushed it to $41,399, the bounce already reclaimed $44,000 once, and with forced sellers exhausted the price drifts back up to $44,200 for the close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
