/**
 * « Lire »: the sentence helpers, safe on the server and in the browser.
 * The family's own sentences (« Mon livre ») live in src/lib/lire.ts.
 */
import { syllableSlices } from '@/components/app/SyllableWord';

export type ReadSentence = {
  /** Airtable id of the word, or `livre-<n>` for a sentence from the family's book. */
  id: string;
  text: string;
  /** The word of the activity, coloured by syllable in the sentence. */
  word?: string;
  syllables?: string;
};

/** One piece of the sentence: what is shown, and what is said. */
export type Token = {
  show: string;
  say: string;
  /** Where the activity's word sits inside `show`, cut by syllable. */
  key?: { before: string; slices: string[]; after: string };
};

const fold = (s: string) => s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/**
 * "Papa mange une banane." → 4 tokens. Punctuation stays with its word on
 * screen but is not said; « l’igname » keeps « l’ » before the coloured word.
 */
export function tokenize(text: string, word?: string, syllables?: string): Token[] {
  const target = word ? fold(word.trim()) : '';
  return text
    .replace(/\s+([?!:;»])/g, ' $1')
    .replace(/(«)\s+/g, '$1 ')
    .split(/\s+/)
    .filter(Boolean)
    .map((show) => {
      const say = show.replace(/[«»"“”.,;:!?…() ]/g, '').trim();
      const t: Token = { show, say: say || show };
      if (target) {
        const at = fold(show).indexOf(target);
        const end = at + target.length;
        // Only a whole word: « lune » in « lune. », not in « lunettes ».
        if (at >= 0 && !/[a-z]/.test(fold(show).slice(end, end + 1))) {
          const exact = show.slice(at, end);
          t.key = { before: show.slice(0, at), slices: syllableSlices(exact, syllables ?? ''), after: show.slice(end) };
        }
      }
      return t;
    });
}

/** A sentence short enough for a beginner: 2 to 12 words. */
export function readable(text: string): boolean {
  const n = text.trim().split(/\s+/).filter(Boolean).length;
  return n >= 2 && n <= 12;
}
