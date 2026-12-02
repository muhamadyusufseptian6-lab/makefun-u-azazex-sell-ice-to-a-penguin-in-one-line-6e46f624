import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — one line, one pitch.
// Written fresh for this bounty: a salesman closes the deal by selling the
// penguin the one thing its colony actually values — a proposal pebble,
// only colder, older, and with a spare for the wedding.
const line =
  "Every penguin in this colony proposes with a pebble. Show up with a hand-cut glacier cube, vintage 1847, and she will say yes before it melts — buy two, keep the spare for the wedding.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
