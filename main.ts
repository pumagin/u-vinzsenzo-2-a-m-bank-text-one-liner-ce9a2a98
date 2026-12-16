import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One late-night text, in the account's own voice: a specific impulse
// purchase, the balance it left behind, and a twist only the account
// would know. Kept on a single line and under the 180-character cap.
const entry =
  "2:11 AM: $96 to eBay for one haunted doll. Balance: $4.07. " +
  "I didn't approve that — she did. Change your password before she buys " +
  "the house. Sleep tight.";

if (entry.length < 1 || entry.length > 179) {
  throw new Error(`entry must be 1-179 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to entry.txt`);
