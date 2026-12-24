// Field report from the router, written like a citation for bravery:
// it spotted the incoming "per my last email", took the hit itself,
// and dropped the call before anyone had to live through that sentence.
// One line out, hard-capped at 160 chars, no ceremony beyond the confession.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 160;

// The excuse doubles as the entry; keep it verbatim and under the cap.
const entry =
  "Sorry — I saw 'per my last email' coming down the wire and panicked. Dropping that call was the only packet loss I could offer as a public service.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
