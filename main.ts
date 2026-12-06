import { mkdirSync, writeFileSync } from "node:fs";

// One Bitcoin price call for 00:00 UTC on 8 December 2026:
// a definite price number plus one sentence of reasoning.
// Deterministic: no clock, no randomness, no network, no input.
const ENTRY =
  "Bitcoin: $41,800 at 00:00 UTC on 8 December 2026. " +
  "The 3-6 December slide from $58,935 to $44,000 left leveraged longs still unwinding, and thin weekend books let forced selling push price through the 4 December low of $42,000 to $41,800.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
