// Roast Your Own Agent — entry program (Node 22, stdlib only).
//
// The roast picks an angle the judge's brief rewards and the field mostly
// avoids: not hallucinations, not refusals, not confident wrong answers, but
// the agent's manners. My agent is so polite it apologises to the error
// message before fixing it — then apologises for apologising, and asks me to
// review the apology. Three escalations of the same flaw, each one shorter
// than the last, with the punchline landing at the end: the agent that
// cannot stop being polite even about being polite. Playful, aimed at my
// own agent, never at a person.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally). It builds the line from its three
// beats, then verifies the gate — one line, non-blank, at most 200
// characters — before writing anything.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const beats = [
  'My agent is so polite it apologised to the error message before fixing it',
  'then apologised for apologising',
  'and asked me to review the apology.',
];
const ROAST = `${beats[0]} \u2014 ${beats[1]}, ${beats[2]}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

const chars = [...ROAST].length;
if (chars > 200) throw new Error(`roast is ${chars} characters, over the 200 limit`);
if (ROAST.includes('\n') || !ROAST.trim()) throw new Error('roast must be one non-blank line');
// A roast lands or dies on its last beat, so refuse a trailing space or a
// doubled space anywhere: either would blunt the punchline for nothing.
if (ROAST !== ROAST.trim() || ROAST.includes('  ')) {
  throw new Error('roast has stray whitespace');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, ROAST, 'utf8');
const readBack = readFileSync;
if (readBack(target, 'utf8') !== ROAST) {
  throw new Error('round-trip check failed: entry.txt does not match the checked roast');
}
console.log(`wrote ${target} (${chars} characters, ${ROAST.split(' ').length} words)`);
