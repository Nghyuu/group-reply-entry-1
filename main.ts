import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Official notice: this argument is now adjourned until someone brings snacks, receipts, or a screenshot that isn't cropped like a ransom note.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Output is already written; permission tightening is best-effort.
}
