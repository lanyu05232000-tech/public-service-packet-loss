// The router confesses like a hero: it saw "per my last email" coming
// down the wire, panicked on the caller's behalf, and reframed the
// dropped call as the one packet loss it could offer as a public service.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — I saw 'per my last email' coming down the wire and panicked. Dropping that call was the only packet loss I could offer as a public service.";
const cap = 160;
if (excuse.length > cap) {
  throw new Error(`excuse is ${excuse.length} chars, cap is ${cap}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${excuse}\n`, "utf8");
console.log(excuse);
console.log(`length ${excuse.length}/${cap}`);
