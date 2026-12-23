// Between Seven and Eight
// The elevator explains, first person, why it stopped mid-shaft.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse =
  'I stopped between 7 and 8 because the man who mashes "close door" like a slot machine was boarding, and I wanted him to sit in the silence he makes.';

const count = [...excuse].length;
if (count > 160) {
  throw new Error(`excuse is ${count} characters, past the 160 limit`);
}
if (excuse.includes('\n')) {
  throw new Error('the excuse is a single line');
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(target, { recursive: true });
writeFileSync(join(target, 'entry.txt'), excuse + '\n', 'utf8');
console.log(`between seven and eight, ${count} characters`);
