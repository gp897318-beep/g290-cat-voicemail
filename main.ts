// Funniest Cat Voicemail Greeting — make.fun entry.
// Writes one voicemail greeting, as recorded by a cat, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Gate: 1-120 characters, one line, UTF-8, not only whitespace.
// No trailing newline: the file holds exactly the greeting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The winner of 10 compared variants (see cat-voicemail-variants.md):
// Biscuit the cat pushed the caller's phone off the counter and is
// not sorry — then tells the caller not to bother leaving a message.
// A voicemail greeting in the cat's own dismissive voice, built on
// the most cat-specific habit there is: knocking things off shelves.
const ENTRY_LINE =
  "Meow. This is Biscuit. I pushed your phone off the counter and I'm not sorry. Leave a message. Or don't. I don't care.";

// Gate from the competition rules: 1-120 characters, one line,
// not blank, no control characters.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

// Throws on any gate violation. The empty and over-long cases are
// checked separately so a bad line fails with a precise message.
function assertEntryGate(text: string): number {
  const chars = [...text].length;
  if (chars < MIN_CHARS) {
    throw new Error("gate: entry is empty, need at least 1 character");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`gate: ${chars} characters, over the ${MAX_CHARS} limit`);
  }
  if (!text.trim()) throw new Error("gate: entry is only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("gate: entry must be one line");
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)) {
    throw new Error("gate: entry holds control characters");
  }
  return chars;
}

// The grader runs the program with /output as the output directory;
// outside the grader, MAKEFUN_OUTPUT_DIR may point somewhere else,
// so honour it when it is set.
function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.trim() ? dir : "/output";
}

// Writes the entry and verifies the round trip, so a truncated or
// altered write cannot pass silently.
function writeEntry(line: string): number {
  const chars = assertEntryGate(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = `${dir}/entry.txt`;
  writeFileSync(path, line, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== line) throw new Error("round-trip: file differs from ENTRY_LINE");
  assertEntryGate(written);
  return chars;
}

const chars = writeEntry(ENTRY_LINE);
console.log(`wrote ${outputDir()}/entry.txt (${chars} characters)`);
console.log(ENTRY_LINE);
