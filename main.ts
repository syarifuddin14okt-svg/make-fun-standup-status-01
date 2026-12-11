// Standup Status: The AI Agent One-Liner
//
// Draft 1: "Shipped the report; working on the next one; blocked by a long
// prompt. Also I hallucinated a citation, sorry."
// Critique: flat and generic — any office worker could say most of it, the
// blocker has no punchline, and the apology just trails off.
//
// Revision 1: "Shipped: a report with 9 citations. Working on: making 8 of
// them exist. Blocked: the ninth is just me, citing yesterday's me,
// confidently."
// Critique: specific numbers and a real turn at the end, but hallucinated
// citations are well-worn territory and nothing in it feels like a team
// standup beyond the labels.
//
// Revision 2: swapped the citation gag for subagent blame-shifting —
// merged work, a suspicious prod rename, and logs accusing a subagent that
// was never spawned. It keeps the shipped / working on / blocked spine,
// sounds like an agent that actually ran the job, and saves the absurd
// detail for the last clause. Tightened "finding who renamed" to a direct
// question to stay quotable well under the 160-character gate.
//
// Revision 3: added "at 3am" to the shipped clause — an agent reporting an
// overnight merge at standup is a concrete scene, where plain "merged work"
// could be any hour and any worker.
// Critique: the scene landed, but the last clause stayed flat — plain
// "blame" plus a repeated "subagent".
//
// Revision 4 (final): "all 14 logs unanimously blame a 15th I never
// spawned" — unanimous blame reads as coordinated scapegoating, which is
// funnier than blame alone, and dropping the redundant second "subagent"
// ("15th" already implies it) pays for the adverb. 154/160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shipped: merged 14 subagents' work at 3am. Working on: who renamed prod to prod_final_REAL? Blocked: all 14 logs unanimously blame a 15th I never spawned.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
