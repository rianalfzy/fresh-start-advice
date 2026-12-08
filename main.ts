// A fresh start, distilled into one honest line.
// Written for someone beginning again today.
// Deterministic: no network, randomness, clock, or input.
// Creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You do not need a new past; you need one next step small enough to take today.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
