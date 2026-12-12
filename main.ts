// One Line: The Moon's Review of Earth — make.fun entry.
// Angle: a review, not a poem — tides pulled, light borrowed, and the
// one species that finally stared back, then ghosted. Star rating lands it.
// Writes one original line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I pull your tides, borrow your light, watched you learn to stare back — then you planted a flag in me and stopped calling. Two stars.`;

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-140`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: a Moon-specific observation plus the review verdict.
if (!LINE.includes("tides") || !LINE.endsWith("Two stars.")) {
  throw new Error("Moon line lost its tides or its star rating");
}
console.log("Voice check passed: tides first, verdict last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
