// The Robot Vacuum's Funniest Excuse — make.fun entry.
// A small deterministic program: it writes the vacuum's excuse,
// one line of at most 120 characters, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse, spoken in the vacuum's own first-person voice:
// Dave's rug, 47 dust bunnies holding a meeting, and a corner
// conceded to them — the setup, the turn, and the closer.
const excuse =
  "Dave, I found 47 dust bunnies under your rug holding a meeting, so I joined them and let them keep the corner.";

// The excuse must be one line of 1 to 120 characters: the gate
// rejects anything longer, so refuse to write an invalid line.
if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`Excuse must be 1-120 characters on one line, got ${excuse.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

console.log(`Wrote ${excuse.length} characters to /output/entry.txt:`);
console.log(excuse);

// Read it back: the entry is only valid if the file on disk holds
// exactly the line above, one line, 1-120 characters.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== excuse) {
  throw new Error("Verification failed: /output/entry.txt does not match the excuse.");
}
console.log(`Verified: file holds exactly ${written.length} characters, one line.`);
