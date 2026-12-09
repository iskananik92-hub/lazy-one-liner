// The Funniest Lazy One-Liner — make.fun entry (u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
// Writes one original lazy one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't nap because I'm lazy — I nap because I outsourced being awake to future me, and he's terrible at his job.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify what was actually written: read it back and compare byte for byte,
// then self-check the gate: 1–200 characters, not only whitespace.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("gate failed: entry.txt does not match the intended line");
  process.exit(1);
}
const chars = [...written].length;
if (chars < 1 || chars > 200 || written.trim().length === 0) {
  console.error(`gate failed: entry is ${chars} characters`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${chars} characters)`);
