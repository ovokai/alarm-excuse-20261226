// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Writes one guilty alarm-clock excuse (max 160 characters) to entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I rang beautifully in my dream, hit snooze on myself nine times, and woke to your boss firing us both — sorry, I'm still tired.";

// Guard the contest rules: exactly one line, at most 160 characters.
if (line.includes("\n") || [...line].length > 160) {
  throw new Error(`entry line violates rules: ${[...line].length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
