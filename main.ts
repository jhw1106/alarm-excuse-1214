// Mornings Were Negotiable — the alarm clock pleads its case.
// Nine snoozes turned a wake-up call into a relationship,
// so this one line, at most 200 characters, is its defence,
// written to /output/entry.txt for the judge to weigh.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I rang at six — you snoozed me nine times, whispering 'five more minutes' like a pet name, so I assumed we'd moved in together and mornings were negotiable.";

// The alarm insists on a fair hearing: refuse anything the
// gate would reject, namely text outside 1-200 non-blank chars,
// so its defence reaches the judge exactly as pleaded.
const pleaded = entry.trim();
if (pleaded.length < 1 || entry.length > 200) {
  throw new Error(`alarm pleads ${entry.length} chars; gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
