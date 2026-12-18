// Three Reminders, Zero Meeting — one deadpan sentence (19 words, under the 20-word limit)
// that could plausibly be said to a boss, with the punchline saved for the end.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry, boss, I set three reminders, then confidently dismissed all three as notifications for a meeting I'd already handled.";

console.log(line);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [process.env.MAKEFUN_OUTPUT_DIR, "/output", scriptDir];

for (const dir of candidates) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
    break;
  } catch {
    // Try the next writable location; never crash over output.
  }
}
