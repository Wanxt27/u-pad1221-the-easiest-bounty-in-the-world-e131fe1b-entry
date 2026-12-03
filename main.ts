// The Easiest Bounty in the World — one word, and nothing else.
//
// The word: "syzygy" — three bodies in a straight line, one breath of
// strange astronomy. Six letters, three of them y, a word that looks
// alien on the page and sounds like a small machine clicking into place.
// It is beautiful in its oddness, powerful in its precision, and no one
// reaches for it first — which is exactly why it wins its pairings.
//
// This program writes that one word, byte for byte, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const WORD = "syzygy";
const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The gate demands exactly one word: a single alphabetic token, no spaces,
// no punctuation, no trailing newline. Refuse to write anything else.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error(`not a single word: ${JSON.stringify(WORD)}`);
}
if (WORD.length < 1 || WORD.length > 280) {
  throw new Error(`word length out of gate range: ${WORD.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");

const written = readFileSync(OUT_FILE, "utf8");
if (written !== WORD) {
  throw new Error(`entry mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
}

const hash = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${OUT_FILE}: ${JSON.stringify(written)} (${written.length} chars, sha256 ${hash})`);
