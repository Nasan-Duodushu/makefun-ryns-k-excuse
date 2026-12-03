// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes one funny one-line excuse to /output/entry.txt (1-280 chars, UTF-8).
//
// The excuse: the reply is not laziness, it is restraint — one letter per
// paragraph would have been "kkk", and nobody wants to look eager.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SETUP = "I read all three paragraphs twice and replied 'k'";
const TWIST =
  "one letter per paragraph would have been 'kkk', and I didn't want to look eager.";

const ENTRY = `${SETUP} — ${TWIST}`;

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry fails the gate: ${chars} chars, limit 280`);
  }
  if (!text.trim() || text.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

async function main(): Promise<void> {
  assertGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
  console.log(`Wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
  console.log(ENTRY);
}

await main();
