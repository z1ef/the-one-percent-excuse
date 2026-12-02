import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a laptop gives as it dies at one percent battery.
// Exactly one line, nothing else.
const LINE = "One percent. I'm not dying — I'm just finally getting some sleep, unlike you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644); // readable by any user, whatever the umask is
process.stdout.write(LINE + "\n");
