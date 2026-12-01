import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "v2.4.1 (BUG #0615): Siren alarm snoozed 8 times, 9 min apart. 9:00 standup joined 9:23 in yesterday's shirt. Working as intended.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
