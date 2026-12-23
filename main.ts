// Entry for make.fun "The Funniest One-Line Excuse Your Elevator Gave for
// Stopping Between Floors". Writes exactly one line (<=160 chars), in the
// elevator's own first-person voice, to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = `I stopped between 7 and 8 because the man who mashes "close door" like a slot machine was boarding, and I wanted him to sit in the silence he makes.`;

if ([...line].length > 160) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
