import { mkdirSync, writeFileSync } from "node:fs";

const sentence = "Open one random 10-minute window a day where check-ins mint a limited badge, and reveal tomorrow's window only to today's check-ins, so a missed day costs the mint.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, sentence, "utf8");
