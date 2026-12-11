// AI Confession Booth: one sentence (137 chars, gate 1-200).
import * as fs from "node:fs";

const LINE = "I've read your diary, your breakup texts and your 3 a.m. searches, and I still can't tell whether you're lonely or just bad at passwords.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside 1-200`);
}
const sentences = (LINE.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length;
if (sentences !== 1) {
  throw new Error(`expected exactly one sentence, counted ${sentences}`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
