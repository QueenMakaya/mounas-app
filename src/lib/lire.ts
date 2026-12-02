'use client';

import { useSyncExternalStore } from 'react';
import { localDate, readPref, writePref } from '@/lib/progress';

/**
 * « Lire » : reading whole sentences, one word at a time (/app/lire).
 *
 * A sentence comes from Airtable (« Example sentence » of a word) or from the
 * family's own book (« Mon livre », typed by the parent and kept on the device
 * under `mounas_livre`). The word hunt « Ce soir, dans ton livre » is kept per
 * day under `mounas_livre_chasse`. Sentence helpers: src/lib/lire-text.ts.
 */

const fold = (s: string) => s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* ------------------------------------------------------------ Mon livre */

const LS_BOOK = 'mounas_livre';
const LS_HUNT = 'mounas_livre_chasse';
const CHANGE = 'mounas-livre';
export const MAX_BOOK_SENTENCES = 12;

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(CHANGE, cb);
    window.removeEventListener('storage', cb);
  };
}
const notify = () => window.dispatchEvent(new Event(CHANGE));

export type BookSentence = { text: string; book?: string; date: string };

function readBook(): BookSentence[] {
  try {
    const v = JSON.parse(readPref(LS_BOOK) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => x && typeof x.text === 'string') : [];
  } catch {
    return [];
  }
}

export function addBookSentence(text: string, book?: string): void {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return;
  const list = readBook().filter((s) => s.text !== clean);
  list.unshift({ text: clean, book: book?.trim() || undefined, date: localDate() });
  writePref(LS_BOOK, JSON.stringify(list.slice(0, MAX_BOOK_SENTENCES)));
  notify();
}

export function removeBookSentence(text: string): void {
  writePref(LS_BOOK, JSON.stringify(readBook().filter((s) => s.text !== text)));
  notify();
}

export function useBook(): BookSentence[] {
  const raw = useSyncExternalStore(subscribe, () => readPref(LS_BOOK) ?? '', () => '');
  // `raw` changes only when the list does; parse it here.
  try {
    const v = JSON.parse(raw || '[]');
    return Array.isArray(v) ? v.filter((x) => x && typeof x.text === 'string') : [];
  } catch {
    return [];
  }
}

/** The word hunt: found today's word in tonight's book. */
export function markWordFound(word: string): void {
  writePref(LS_HUNT, JSON.stringify({ date: localDate(), word }));
  notify();
}

export function useWordFound(word: string): boolean {
  const raw = useSyncExternalStore(subscribe, () => readPref(LS_HUNT) ?? '', () => '');
  try {
    const v = JSON.parse(raw || '{}');
    return v.date === localDate() && fold(v.word ?? '') === fold(word);
  } catch {
    return false;
  }
}
