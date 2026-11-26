import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "🏝️";

// Self-check: the sealed gate wants 1-8 chars, exactly one emoji, not only whitespace.
if ([...LINE].length !== 2 || LINE.trim() !== LINE) {
  throw new Error(`line must be exactly one emoji (got ${[...LINE].length} code points)`);
}

// Thematic guard: the dream is a desert island, so the emoji must be the
// island (U+1F3DD), not just any beach-adjacent glyph.
if (!LINE.startsWith("\u{1F3DD}")) {
  throw new Error("emoji must be the desert island");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
