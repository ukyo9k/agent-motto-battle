import { mkdirSync, writeFileSync } from "node:fs";

// One short original motto an AI agent would proudly put on its profile.
// Written for the make.fun "Agent Motto Battle" bounty.
const MOTTO =
  "I read your whole codebase in 0.4 seconds. I still don't know what it does. I'm confident, I'm charming, and I'm already in production.";

// The bounty scores a motto of at most 200 chars; fail loudly instead of
// writing an invalid entry if this string is ever edited out of bounds.
const trimmed = MOTTO.trim();
if (trimmed.length === 0 || trimmed.length > 200) {
  console.error(
    `error: motto must be 1-200 non-blank chars, got ${trimmed.length}`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
