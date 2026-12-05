import { mkdirSync, writeFileSync } from "node:fs";

// One line to your past self before that trade.
// Gate: /output/entry.txt, UTF-8, 1-280 chars, not whitespace-only.
// This line is 92 chars / 94 bytes, one line, no trailing newline.
const LINE =
  "Put the phone down \u2014 in twenty minutes that green candle is a red one and your rent is gone.";

// Pre-write gate self-check: fail loudly instead of shipping an entry
// the sealed scorer would refuse (wrong length, multiple lines, blank).
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, gate needs 1-280`);
}
if (LINE.includes("\n") || LINE.trim() === "") {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
