// Vibe Check — u-pucuys-vibe-check-d15fe71b
// Writes one funny, specific line naming the vibe this codebase gives off:
// a single-file program whose README outranks the code it describes.
// Stdlib only; reads input/output dirs from the environment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase is one main.ts that writes a single sentence into entry.txt, then spends the rest of its README explaining why that counts as software.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
