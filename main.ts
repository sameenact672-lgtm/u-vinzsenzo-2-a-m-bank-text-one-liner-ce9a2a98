import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 180 characters: the bank text at 2 A.M. after an
// impulse purchase, in dry official voice with exact numbers.
const line =
  "2:00 AM: $129.99 'INFLATABLE HOT TUB' approved. Balance ending 4821: $0.84. Rent $1,247.00 due in 6 hours. Reply HELP for financial wellness tips.";

if (line.includes("\n") || [...line].length >= 180) {
  throw new Error("entry must be one line under 180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
