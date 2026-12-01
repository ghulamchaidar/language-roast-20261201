// One-Line Language Roast — make.fun entry (u-kiencx-one-line-language-roast-2f3f1500)
// Writes the one-line roast to /output/entry.txt for the house judge.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fallback copy of the entry, kept identical to entry.txt in this repo.
const FALLBACK_ENTRY = "I asked Rust for one simple loop; the borrow checker filed a restraining order against my variables.";

const here = dirname(fileURLToPath(import.meta.url));
const sibling = join(here, "entry.txt");
const entry = existsSync(sibling)
  ? readFileSync(sibling, "utf8").trim()
  : FALLBACK_ENTRY;

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts every character in /output/entry.txt.
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
