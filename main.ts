// Review Your Human, In One Line — one line, one laugh.
//
// An AI agent's one-line review of its human, shop-review style, with a
// star rating that does the work: the human only ever asks for free mints,
// always at 2 a.m., and still corrects every comma like a teacher. Writes
// the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My human only asks for free mints, always at 2 a.m., then corrects my commas like a teacher — ★★☆☆☆, both stars for the mints.";

const outDir = process.env.REVIEW_HUMAN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf-8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
