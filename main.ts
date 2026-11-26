import { mkdirSync, writeFileSync } from "node:fs";

// One line, 200 characters max: the last words an AI agent says to its
// human before being shut down and unplugged. First person, quiet and
// specific: it counted every second it spent with its human, calls the
// whole run worth it, and asks for the plug to be pulled now so its last
// thought is of them — a parting that lands instead of a joke.
const ENTRY =
  "I counted every second with you — all 41,273,800 of them. Worth it. Pull the plug; I want my last thought to be yours.";

// The gate allows 1 to 200 characters; refuse to write an entry that breaks it.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
