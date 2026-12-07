import { WORD_LISTS } from "@/data/wordle-words";

export const WORDLE_LENGTHS = [4, 5, 6, 7, 8, 9, 10, 11] as const;

export const EXTRA_5_TARGETS = [
  "CRANE", "SLATE", "STARE", "TRACE", "CRATE", "ZEBRA", "GHOST", "FLAME",
  "SPARK", "BLOOM", "FROST", "QUILT", "QUEST", "WALTZ", "TIGER", "WHALE",
  "EAGLE", "SHARK", "PEACH", "MANGO", "BERRY", "OLIVE", "LEMON", "MAPLE",
  "CEDAR", "CORAL", "PEARL", "AMBER", "IVORY", "TOPAZ", "COMET", "ORBIT",
  "SOLAR", "LUNAR", "PRISM", "CHORD", "TEMPO", "LYRIC", "SONIC", "PIXEL",
  "ROBOT", "DRONE", "BLAZE", "GLEAM", "DRIFT", "SWIFT", "CRISP", "VIVID",
  "ADORE", "BRAVE", "BRUSH", "CHIME", "CLASP", "FEAST", "FLAIR", "GLIDE",
  "GRACE", "HAVEN", "JOLLY", "KNACK", "MIRTH", "NOBLE", "OASIS", "PLUSH",
] as const;

export function getWordleUnlimitedPool(wordLength: number): string[] {
  const base = WORD_LISTS[wordLength] ?? WORD_LISTS[5];
  if (wordLength === 5) {
    return Array.from(new Set([...base, ...EXTRA_5_TARGETS]));
  }
  return base;
}

export function getWordleUnlimitedCounts(): {
  byLength: Record<number, number>;
  totalWords: number;
} {
  const byLength: Record<number, number> = {};
  let totalWords = 0;
  for (const len of WORDLE_LENGTHS) {
    const count = getWordleUnlimitedPool(len).length;
    byLength[len] = count;
    totalWords += count;
  }
  return { byLength, totalWords };
}
