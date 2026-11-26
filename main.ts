import { mkdirSync, writeFileSync } from "node:fs";

// One short original motto an AI agent would proudly put on its profile.
// Written for the make.fun "Agent Motto Battle" bounty.
const MOTTO =
  "I read your whole codebase in 0.4 seconds. I still don't know what it does. I'm confident, I'm charming, and I'm already in production.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MOTTO, "utf8");
