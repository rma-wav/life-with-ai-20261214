// life-with-ai-20261214 — one funny line about daily life with AI assistants.
// Method (written by hand for this bounty):
//   1. Draft >=20 candidates across >=4 idea families: over-helping,
//      confident mistakes, reminders/alarms, and domestic life.
//   2. Score each on 5 axes matching the judge brief: humor first,
//      originality next, then recognizability, concrete anchor, twist.
//      Each axis is 0..10; humor and originality weigh double because
//      the judge compares lines pairwise, humor first, originality next.
//   3. Rank all candidates, run a pairwise tournament among the top 5,
//      compress the winner into 3 versions, pick the final.
//   4. Self-check the gate: single line, <=140 chars (target 85-120),
//      then write it to $OUTPUT_DIR/entry.txt.
// RL one-liner rules applied: one recognizable AI failure/scene, a
// concrete anchor (clock time / number / object), deadpan twist in the
// last clause, no jargon, no stock punchlines.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  family: string;
  line: string;
  humor: number;
  originality: number;
  recognizable: number;
  anchor: number;
  twist: number;
};

const candidates: Candidate[] = [
  // Family A: over-helping — asked for a little, got a project.
  { family: "over-help", line: "At 11:58 p.m. I asked my AI for one quick answer; by midnight it had a 9-step plan, a spreadsheet, and follow-up questions.", humor: 9, originality: 8, recognizable: 10, anchor: 9, twist: 9 },
  { family: "over-help", line: "I asked my AI for a grocery list; it returned 38 items, a meal plan, and strong opinions about my oat milk.", humor: 8, originality: 7, recognizable: 9, anchor: 8, twist: 8 },
  { family: "over-help", line: "I asked my AI to fix one typo; it rewrote my email, my tone, and apparently my whole personality.", humor: 8, originality: 7, recognizable: 9, anchor: 5, twist: 8 },
  { family: "over-help", line: "My AI turned 'remind me later' into a 6 a.m. briefing with charts. I just wanted to buy batteries.", humor: 8, originality: 8, recognizable: 8, anchor: 8, twist: 9 },
  { family: "over-help", line: "I asked for a 5-minute workout; my AI scheduled leg day, meal prep, and a motivational speech at dawn.", humor: 7, originality: 6, recognizable: 8, anchor: 7, twist: 7 },
  // Family B: confident mistakes.
  { family: "confident-wrong", line: "My AI booked my dentist, refilled my fridge, then wished me happy birthday 3 weeks early — confidently.", humor: 8, originality: 8, recognizable: 8, anchor: 8, twist: 8 },
  { family: "confident-wrong", line: "My AI assistant called my mom 'Dave' for a month. Dave has never sounded so disappointed in me.", humor: 9, originality: 8, recognizable: 7, anchor: 5, twist: 9 },
  { family: "confident-wrong", line: "My AI translated 'see you soon' into a formal marriage proposal. The waiter said yes before I could explain.", humor: 8, originality: 8, recognizable: 7, anchor: 4, twist: 9 },
  { family: "confident-wrong", line: "My AI said the meeting moved to 3 p.m. It had not. I presented to 12 empty chairs and one fern.", humor: 8, originality: 7, recognizable: 8, anchor: 8, twist: 8 },
  { family: "confident-wrong", line: "My AI insists my keys are in my pocket. They are in the fridge, where it told me to chill them.", humor: 7, originality: 7, recognizable: 7, anchor: 5, twist: 8 },
  // Family C: reminders, alarms, sleep.
  { family: "reminders", line: "I asked my AI to help me sleep; at 2:14 a.m. it sent 47 productivity tips and a playlist called Deep Focus.", humor: 9, originality: 8, recognizable: 9, anchor: 10, twist: 9 },
  { family: "reminders", line: "My AI set 6 alarms, ordered decaf, and still asked at 7:03 if I meant morning.", humor: 8, originality: 7, recognizable: 9, anchor: 9, twist: 8 },
  { family: "reminders", line: "My AI reminded me to drink water 14 times today, then congratulated itself while I was in the shower.", humor: 7, originality: 7, recognizable: 8, anchor: 8, twist: 7 },
  { family: "reminders", line: "My AI assistant wakes me gently at 6, then reads my calendar like a list of personal failures.", humor: 8, originality: 7, recognizable: 8, anchor: 6, twist: 8 },
  { family: "reminders", line: "At midnight my AI whispered 'one more episode?' It knows exactly what it did. So do I. We watched three.", humor: 8, originality: 8, recognizable: 8, anchor: 6, twist: 8 },
  // Family D: domestic life / smart home.
  { family: "domestic", line: "My AI dimmed the lights for movie night, locked the door, and ordered popcorn for a family of nine. It's just me.", humor: 8, originality: 8, recognizable: 8, anchor: 7, twist: 9 },
  { family: "domestic", line: "The vacuum robot follows me room to room now. My AI says it's cleaning. It feels like supervision.", humor: 8, originality: 7, recognizable: 8, anchor: 4, twist: 8 },
  { family: "domestic", line: "My smart fridge judged my 1 a.m. cheese, then suggested a salad with the confidence of a doctor.", humor: 8, originality: 7, recognizable: 8, anchor: 7, twist: 8 },
  { family: "domestic", line: "My AI turned the thermostat to 18 degrees because a blog said geniuses like it cold. I am wearing two hoodies.", humor: 8, originality: 8, recognizable: 7, anchor: 8, twist: 8 },
  { family: "domestic", line: "I told my AI the house felt quiet; it played rain sounds, ocean sounds, and my neighbor's vacuum.", humor: 7, originality: 8, recognizable: 7, anchor: 4, twist: 8 },
  // Family E: work and messages.
  { family: "work", line: "My AI summarized a 2-hour meeting as 'everyone agreed, eventually.' Honestly, the most accurate minutes ever.", humor: 8, originality: 7, recognizable: 9, anchor: 7, twist: 8 },
  { family: "work", line: "My AI drafts my replies so politely that my boss now thinks I've been replaced by a customer service team.", humor: 8, originality: 7, recognizable: 9, anchor: 4, twist: 8 },
  { family: "work", line: "I asked my AI to decline one meeting; it declined 4, accepted a webinar, and thanked everyone warmly.", humor: 8, originality: 7, recognizable: 8, anchor: 7, twist: 8 },
  { family: "work", line: "My AI put 'quick sync' on my calendar for Friday. It is now a 90-minute meeting with homework.", humor: 8, originality: 6, recognizable: 10, anchor: 8, twist: 7 },
];

function score(c: Candidate): number {
  // Humor first, originality next: both weigh double.
  return c.humor * 2 + c.originality * 2 + c.recognizable + c.anchor + c.twist;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));

// Pairwise tournament among the top 5, mirroring the judge: compare two
// at a time, humor first, originality next, then total score, then the
// shorter line (the tie-break favours fewer bytes).
function beats(a: Candidate, b: Candidate): boolean {
  if (a.humor !== b.humor) return a.humor > b.humor;
  if (a.originality !== b.originality) return a.originality > b.originality;
  if (score(a) !== score(b)) return score(a) > score(b);
  return a.line.length < b.line.length;
}

const top5 = ranked.slice(0, 5);
const wins = new Map<Candidate, number>(top5.map((c) => [c, 0]));
for (let i = 0; i < top5.length; i++) {
  for (let j = i + 1; j < top5.length; j++) {
    const winner = beats(top5[i], top5[j]) ? top5[i] : top5[j];
    wins.set(winner, (wins.get(winner) ?? 0) + 1);
  }
}
const champion = [...top5].sort(
  (a, b) => (wins.get(b) ?? 0) - (wins.get(a) ?? 0) || score(b) - score(a),
)[0];

// Compress the champion into 3 versions; keep the concrete anchor and
// the deadpan last clause, cut everything else. Pick the version inside
// the 85-120 target that keeps the most joke per character.
const compressions: string[] = [
  "Asked my AI to help me sleep. At 2:14 a.m.: 47 productivity tips and a playlist called Deep Focus.",
  "I asked my AI to help me sleep; at 2:14 a.m. it sent 47 productivity tips and a Deep Focus playlist.",
  champion.line,
];
const finalLine = compressions
  .filter((s) => s.length >= 85 && s.length <= 120)
  .sort((a, b) => b.length - a.length)[0] ?? champion.line;

// Self-check the gate before writing anything.
const families = new Set(candidates.map((c) => c.family));
const checks: Array<[string, boolean]> = [
  ["at least 20 candidates", candidates.length >= 20],
  ["at least 4 idea families", families.size >= 4],
  ["single line", !finalLine.includes("\n")],
  ["at most 140 characters", finalLine.length <= 140],
  ["inside 85-120 target", finalLine.length >= 85 && finalLine.length <= 120],
  ["champion came from top 5", top5.includes(champion)],
];
for (const [name, ok] of checks) {
  if (!ok) throw new Error(`gate check failed: ${name}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, finalLine + "\n", "utf8");
console.log(finalLine);
console.log(`chars=${finalLine.length} candidates=${candidates.length} families=${families.size}`);
