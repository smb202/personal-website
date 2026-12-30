/**
 * Fuzzy name matching for the screening demo.
 * 1. Write both names in one standard spelling.
 * 2. Count the letters that must change to turn one into the other (Levenshtein distance).
 * 3. Turn that count into a score: 100 means identical, 0 means nothing in common.
 */

/** Russian and Uzbek Cyrillic letters in Latin script. */
const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l",
  м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh",
  щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h",
};

/** Spellings that stand for the same sound, applied in this order. */
const SPELLING_RULES: readonly (readonly [RegExp, string])[] = [
  [/tsch/g, "ch"], // German: Tschitschikow
  [/sch/g, "sh"], // German: Puschkin
  [/w/g, "v"], // German and Polish: Basarow
  [/[ij](?=[aou])/g, "y"], // Ilja, Ilia, Ilya
  [/\b[jy]e/g, "e"], // Jewgeni, Yevgeny, Evgeny
  [/(?:iy|yi|ii|ij|y)\b/g, "i"], // Evgeniy, Evgeny, Evgeni
  [/kh/g, "h"], // Khasan, Hasan
  [/\bx/g, "h"], // Uzbek: Xasan
  [/q/g, "k"], // Uzbek: Qodir, Kodir
  [/zh/g, "j"], // Russian and Uzbek: Zhamshid, Jamshid
];

const CARONS: Record<string, string> = { č: "ch", š: "sh", ž: "zh" };

/** Lower case, no punctuation, single spaces. Keeps the original letters. */
export function tidyName(name: string): string {
  return name
    .normalize("NFC")
    .toLowerCase()
    .replace(/['’‘ʻʼ`´.]/g, "")
    .replace(/[^\p{L}\p{M}]+/gu, " ")
    .trim();
}

/** The name in Latin letters and one standard spelling. */
export function standardizeName(name: string): string {
  const latin = Array.from(tidyName(name), (letter) => CYRILLIC[letter] ?? CARONS[letter] ?? letter)
    .join("")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  return SPELLING_RULES.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), latin);
}

/** Fewest single-letter insertions, deletions and replacements that turn a into b. */
export function letterDistance(a: string, b: string): number {
  const from = Array.from(a);
  const to = Array.from(b);
  const firstRow = Array.from({ length: to.length + 1 }, (_, i) => i);
  const lastRow = from.reduce(
    (previous, letter, i) =>
      to.reduce<number[]>(
        (row, target, j) => [
          ...row,
          Math.min(previous[j + 1] + 1, row[j] + 1, previous[j] + (letter === target ? 0 : 1)),
        ],
        [i + 1],
      ),
    firstRow,
  );
  return lastRow[to.length];
}

/** "a b c" also as "b c a" and "c a b", so "Last First" matches "First Last". */
function wordOrders(name: string): string[] {
  const words = name.split(" ");
  return words.map((_, i) => [...words.slice(i), ...words.slice(0, i)].join(" "));
}

/** Similarity of two names from 0 to 100. */
export function scoreNames(a: string, b: string, useStandardSpelling = true): number {
  const prepare = useStandardSpelling ? standardizeName : tidyName;
  const [left, right] = [prepare(a), prepare(b)];
  if (!left || !right) return 0;
  const longest = Math.max(Array.from(left).length, Array.from(right).length);
  const distance = Math.min(
    ...wordOrders(left).flatMap((l) => wordOrders(right).map((r) => letterDistance(l, r))),
  );
  return Math.round((1 - distance / longest) * 100);
}

export type Match = { name: string; score: number };

/** Every listed name with its score, closest first. */
export function rankMatches(query: string, listed: readonly string[], useStandardSpelling = true): Match[] {
  return listed
    .map((name) => ({ name, score: scoreNames(query, name, useStandardSpelling) }))
    .sort((a, b) => b.score - a.score);
}
