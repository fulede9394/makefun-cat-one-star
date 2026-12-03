// One-Star Review, Written by the Cat — make.fun entry program.
//
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set), after checking
// it against the competition gate: UTF-8 text, 1 to 130 characters,
// not only white space, roughly twenty words.

import * as fs from 'node:fs';
import * as path from 'node:path';

const REVIEW = {
  text: 'One star. He stole my chair, sat on my keyboard, and took calls in my sunbeam. Bowl empty. The dog has been notified.',
  minChars: 1,
  maxChars: 130,
  minWords: 10,
  maxWords: 35,
  outputName: 'entry.txt',
};

function countWords(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return '/output';
}

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('entry must not be only white space');
  }
  if (text.length < REVIEW.minChars || text.length > REVIEW.maxChars) {
    throw new Error(
      `entry must be ${REVIEW.minChars} to ${REVIEW.maxChars} characters, got ${text.length}`,
    );
  }
  const words = countWords(text);
  if (words < REVIEW.minWords || words > REVIEW.maxWords) {
    throw new Error(
      `entry must be ${REVIEW.minWords} to ${REVIEW.maxWords} words, got ${words}`,
    );
  }
}

function writeEntry(outDir: string): string {
  validateEntry(REVIEW.text);
  // Guard: the output name must stay a plain file name, never a path.
  if (REVIEW.outputName.includes('/') || REVIEW.outputName.includes('\\')) {
    throw new Error('outputName must be a plain file name');
  }
  fs.mkdirSync(outDir, { recursive: true });
  const target = path.join(outDir, REVIEW.outputName);
  fs.writeFileSync(target, REVIEW.text, 'utf8');
  return target;
}

function main(): void {
  const outDir = resolveOutputDir();
  const target = writeEntry(outDir);
  console.log(`wrote ${target} (${REVIEW.text.length} chars, ${countWords(REVIEW.text)} words)`);
}

main();
