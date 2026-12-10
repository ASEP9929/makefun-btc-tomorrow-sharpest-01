// BTC Tomorrow: The Sharpest One-Line Call
// Writes one exact BTC/USD close call for Friday 11 Dec 2026 to /output/entry.txt.
// Self-contained: no network, no secrets, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes Friday at $52,000 after the 8:30 AM ET November CPI print lands at 0.0% month over month, locking in the December rate cut.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars`);
