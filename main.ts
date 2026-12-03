import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late: a stranger asked for directions, followed me to work, and is in reception applying for my job.";

if (line.length < 1 || line.length > 120) throw new Error("entry line outside 1-120 character cap");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
