// One Line, No Mercy: Roast Your Wi-Fi — make.fun one-line entry.
// Writes the entry line to entry.txt inside the output directory.
// The router is the villain: it only ever dies on the call that matters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My router has a PhD in disappearing: full bars in the kitchen, dial-up in the bedroom, and it only ever dies mid-sentence on the call that matters.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, `${ENTRY}\n`, "utf8");
console.log(`Wrote entry to ${outFile}`);
