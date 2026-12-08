import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tonight, wash one plate in warm water, dry it, and set it down like it belongs to someone allowed to begin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
