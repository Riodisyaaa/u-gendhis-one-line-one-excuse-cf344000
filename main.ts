import { mkdirSync, writeFileSync } from "node:fs";

// One funny sentence excusing another delay at a game studio, written
// in the voice of a studio statement quietly falling apart: the final
// boss has unionised and is holding the release date hostage.
// The entry is written exactly, with no trailing newline, so the file
// holds one line of text and nothing else. The output is fully
// deterministic: the same fixed string is written on every run.
const ENTRY =
  "Our biggest game is delayed again because the final boss unionised, and until his demands are met, the release date is being held hostage by negotiations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
