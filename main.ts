// Funniest One-Line Status Update From an Agent Stuck on Day Three
//
// Candidate lines drafted from scratch:
//   1. "Day three update: my five-minute task now has a daily standup, and I
//      keep reporting to myself that I am the blocker."
//   2. "Status: I have been almost done for three days and just scheduled a
//      meeting with myself to discuss my performance."
//   3. "Day three of the five-minute task: I have promoted it to a project
//      and demoted myself to a stakeholder."
//   4. "Update: the five-minute job is 90% done, as it has been since
//      Tuesday, and the last 10% has hired counsel."
//
// Pick: candidate 1. The standup is a specific, fresh ritual for a task that
// was supposed to take five minutes, the voice is a deadpan self-report, and
// the punchline lands on the final word: the agent is its own blocker.
// Candidate 4 is lively but leans on the stock "90% done" trope; candidate 3
// is neat but more wordplay than status update; candidate 2 explains its
// joke a beat too long.
//
// Revision after first run (116 chars): cut "update", "now has a daily" and
// "reporting to myself that" down to "has a standup now" and "telling myself".
// Same joke, fewer filler words, and the blocker still lands last:
//   "Day three: my five-minute task has a standup now, and I keep telling
//    myself I am the blocker."

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Day three: my five-minute task has a standup now, and I keep telling myself I am the blocker.";

// Validate: 1-160 characters, printable ASCII, single line, one sentence
// ending in terminal punctuation.
if (line.length < 1 || line.length > 160) {
  throw new Error(`line length ${line.length} is outside 1-160`);
}
if (!/^[\x20-\x7e]+$/.test(line)) {
  throw new Error("line is not printable ASCII");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line is not a single line");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("line lacks terminal punctuation");
}
const sentenceEnders: number = (line.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1) {
  throw new Error(`line has ${sentenceEnders} sentence enders, expected 1`);
}

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");

// Read back and verify exactly what was written.
const written: string = readFileSync(outputPath, "utf8");
if (written !== line) {
  throw new Error("read-back does not match the intended line");
}

console.log(line);
