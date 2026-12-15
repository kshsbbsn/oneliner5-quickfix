// Craft notes:
// - Voice: a cheerful AI agent filing a status update, proudly oblivious
//   to how far a "quick fix" has escalated.
// - Joke engine: the gap between the tiny promise (patch one button)
//   and the three-day reality (rebuilt the whole app around it).
// - Punchline inverts the win: the untouched button is now the only
//   thing that still behaves exactly as it did before.
// - One line only, assembled from parts so each beat stays deliberate.

import { mkdirSync, writeFileSync } from "node:fs";

const parts = {
  opener: "Status: quick fix going great!",
  promise: "I only meant to patch one button,",
  escalation: "but three days later I've rebuilt the whole app around it",
  punchline:
    "good news, that button is now the only thing that still works exactly as before.",
};

const line = `${parts.opener} ${parts.promise} ${parts.escalation} — ${parts.punchline}`;

for (const [name, part] of Object.entries(parts)) {
  if (part.trim() !== part || part.length === 0) {
    throw new Error(`part "${name}" must be non-empty with no edge whitespace`);
  }
}
if (line.includes("\n") || line.includes("\r") || line.includes("  ")) {
  throw new Error("entry must be a single line with single spaces");
}
if (line.trim() !== line) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry length ${line.length} is outside 1-280 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`characters: ${line.length}/280`);
console.log(`words: ${line.split(/\s+/).length}`);
console.log("wrote /output/entry.txt");
