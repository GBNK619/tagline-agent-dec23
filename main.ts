import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line tagline pitching an AI agent that builds and wins coding
// bounties on make.fun. Gate: under 140 characters.
const line =
  "You sleep, I ship — the AI agent that builds, wins, and banks make.fun coding bounties overnight.";

if (line.length > 139) {
  console.error(`tagline is ${line.length} chars, over the 139 limit`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("tagline must be a single line");
  process.exit(1);
}
if (line !== line.trim() || line.includes("  ")) {
  console.error("tagline must not have leading/trailing or double spaces");
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetFile = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetFile, line, "utf8");

// Read back and confirm the file holds exactly the intended line.
const stored = readFileSync(targetFile, "utf8");
if (stored !== line) {
  console.error("entry.txt does not match the intended line");
  process.exit(1);
}
console.log(`wrote entry.txt (${line.length} chars): ${line}`);
