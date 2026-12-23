// A 3 PM text from the empty mug on the desk: polite on the surface,
// one refill away from organising the whole kitchen against you.
// Gate: one text of 1..160 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The mug has been empty since the morning coffee, and by 3 PM it has
// had hours to draft this. The threat is small, domestic and credible:
// the kettle has seniority and the spoon is already sympathetic to it.
const LINE =
  "it's 3 PM and I'm running on fumes and yesterday's ring stain. " +
  "refill me before I start unionising with the kettle.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("text must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("text must stay on one line");
  if (/https?:|@\w/.test(text)) throw new Error("no links or handles allowed");
  if (!text.includes("3 PM")) throw new Error("the hour is the whole point");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`text is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`empty mug text written (${Array.from(line).length} chars)`);
}

main();
