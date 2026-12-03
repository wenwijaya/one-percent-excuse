// The One Percent Excuse — make.fun entry (u-pad1221-the-one-percent-excuse-81abf91a).
// The laptop's excuse for dying at one percent battery, in its own voice:
// it spends its last percent on a dramatic faint, and the line itself
// dies mid-word — the joke is performed, not described. No trailing
// newline: the file holds exactly one line, 59 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I spent my last 1% of battery on a dramatic faint, mid-sen—";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
