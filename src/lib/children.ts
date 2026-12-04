'use client';

import { useSyncExternalStore } from 'react';
import {
  cleanName,
  FIRST_CHILD,
  freeAvatar,
  MAX_CHILDREN,
  mergeChildren,
  parseChildren,
  sameChildren,
  type Child,
} from '@/lib/children-registry';

/**
 * Several children on one device, without touching the code that reads the
 * progress: the usual keys (`mounas_learned`, `mounas_calcul`, …) always hold
 * the child who is playing. Changing child puts those keys away under
 * `mounas_kid:<id>:<key>` and brings the other child's back.
 *
 * - `mounas_children` — { v, active, list }: the children and who is playing.
 * - `mounas_kid:<id>:<key>` — a child's keys while another one plays.
 * - sessionStorage `mounas_who` — set once « Qui joue ? » was answered since
 *   the app was opened.
 *
 * A family from before several children loses nothing: its keys are already
 * in place, they simply become the first child's (FIRST_CHILD). Running this
 * twice changes nothing.
 */

const LS_CHILDREN = 'mounas_children';
const SS_WHO = 'mounas_who';
const CHANGE = 'mounas-children';

/** What belongs to one child. Everything else (child mode, login, visit source) belongs to the device. */
export const CHILD_KEYS = [
  'mounas_days',
  'mounas_seen_words',
  'mounas_learned',
  'mounas_missions',
  'mounas_review',
  'mounas_calcul',
  'mounas_calcul_saisie',
  'mounas_child_profile',
  'mounas_child_day',
  'mounas_last_difficulty',
  'mounas_last_theme',
  'mounas_phrases',
  'mounas_dictee_words',
  'mounas_words_per_day',
  'mounas_echecs',
  'mounas_echecs_tissus',
  'mounas_echecs_conteur',
];
const COMPLETED_PREFIX = 'mounas_completed_';
const stash = (id: string) => `mounas_kid:${id}:`;

type Store = { active: string; list: Child[] };

function profileFirstName(): string {
  try {
    return cleanName(JSON.parse(window.localStorage.getItem('mounas_child_profile') ?? 'null')?.name);
  } catch {
    return '';
  }
}

function read(): Store {
  try {
    const saved = JSON.parse(window.localStorage.getItem(LS_CHILDREN) ?? 'null');
    const list = parseChildren(saved?.list);
    if (list.length > 0) {
      const active = list.some((c) => c.id === saved.active) ? (saved.active as string) : list[0].id;
      return { active, list };
    }
  } catch {
    // unreadable or no storage: one child, as before
  }
  // Before several children: whoever played here is the first child. An
  // `updated` of 1 lets a name chosen on purpose, here or elsewhere, win.
  const name = profileFirstName();
  return { active: FIRST_CHILD, list: [{ id: FIRST_CHILD, name, avatar: 'lion', created: 0, updated: name ? 1 : 0 }] };
}

function write(store: Store): void {
  try {
    window.localStorage.setItem(LS_CHILDREN, JSON.stringify({ v: 1, ...store }));
  } catch {
    // storage unavailable
  }
  cache = null;
  window.dispatchEvent(new Event(CHANGE));
}

/** The keys of the child who is playing, as they are in storage right now. */
function playingKeys(ls: Storage): string[] {
  const keys: string[] = [];
  for (let i = 0; i < ls.length; i++) {
    const k = ls.key(i);
    if (k && (CHILD_KEYS.includes(k) || k.startsWith(COMPLETED_PREFIX))) keys.push(k);
  }
  return keys;
}

function stashedKeys(ls: Storage, id: string): string[] {
  const prefix = stash(id);
  const keys: string[] = [];
  for (let i = 0; i < ls.length; i++) {
    const k = ls.key(i);
    if (k?.startsWith(prefix)) keys.push(k);
  }
  return keys;
}

/**
 * Makes `id` the child who plays. False when storage refuses (full, private
 * mode): nothing has moved then. The caller reloads the page, so every screen
 * reads the new child's progress.
 */
function swapTo(id: string, store: Store): boolean {
  if (id === store.active) return true;
  try {
    const ls = window.localStorage;
    const from = stash(store.active);
    // 1. Put the playing child's keys away (a copy first: nothing is lost if this stops halfway).
    for (const k of stashedKeys(ls, store.active)) ls.removeItem(k);
    const mine = playingKeys(ls);
    for (const k of mine) ls.setItem(from + k, ls.getItem(k) ?? '');
    // 2. From here the usual keys are `id`'s.
    ls.setItem(LS_CHILDREN, JSON.stringify({ v: 1, active: id, list: store.list }));
    for (const k of mine) ls.removeItem(k);
    // 3. Bring the other child's keys back.
    const to = stash(id);
    for (const k of stashedKeys(ls, id)) {
      ls.setItem(k.slice(to.length), ls.getItem(k) ?? '');
      ls.removeItem(k);
    }
    cache = null;
    return true;
  } catch {
    return false;
  }
}

export function activeChildId(): string {
  return typeof window === 'undefined' ? FIRST_CHILD : read().active;
}

export function listChildren(): Child[] {
  return typeof window === 'undefined' ? [] : read().list;
}

/** Changes the child who plays; the page must be reloaded after a `true`. */
export function switchChild(id: string): boolean {
  const store = read();
  if (!store.list.some((c) => c.id === id)) return false;
  // Written even when nothing moves, so a family's first choice is kept.
  if (id === store.active) {
    write(store);
    return true;
  }
  return swapTo(id, store);
}

/** A new child, who becomes the one playing (with nothing done yet). Null at the limit or without storage. */
export function addChild(name: string): Child | null {
  const store = read();
  if (store.list.length >= MAX_CHILDREN) return null;
  const now = Date.now();
  const child: Child = {
    id: `k${now.toString(36).slice(-6)}${Math.floor(Math.random() * 36 ** 3).toString(36)}`.slice(0, 12),
    name: cleanName(name),
    avatar: freeAvatar(store.list),
    created: now,
    updated: now,
  };
  const next: Store = { active: store.active, list: [...store.list, child] };
  if (!swapTo(child.id, next)) return null;
  write({ active: child.id, list: next.list });
  return child;
}

export function updateChild(id: string, patch: { name?: string; avatar?: string }): void {
  const store = read();
  write({
    active: store.active,
    list: store.list.map((c) =>
      c.id === id ? { ...c, ...(patch.name !== undefined ? { name: cleanName(patch.name) } : {}), ...(patch.avatar ? { avatar: patch.avatar } : {}), updated: Date.now() } : c,
    ),
  });
}

/** What another device knows (through the account): children are added, names and avatars follow the latest change. */
export function mergeRemoteChildren(remote: Child[]): Child[] {
  const store = read();
  const list = mergeChildren(store.list, remote);
  if (!sameChildren(list, store.list)) write({ active: store.active, list });
  return list;
}

/* ── « Qui joue ? »: asked once each time the app is opened, when there are several children ── */

export function whoAnswered(): boolean {
  try {
    return window.sessionStorage.getItem(SS_WHO) === '1';
  } catch {
    return true; // no session storage: never block the app on the question
  }
}

export function answerWho(): void {
  try {
    window.sessionStorage.setItem(SS_WHO, '1');
  } catch {
    // asked again next page: acceptable
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function askWhoAgain(): void {
  try {
    window.sessionStorage.removeItem(SS_WHO);
  } catch {
    // nothing to forget
  }
  window.dispatchEvent(new Event(CHANGE));
}

/* ── React ── */

function subscribe(onChange: () => void) {
  const changed = () => {
    cache = null;
    onChange();
  };
  window.addEventListener(CHANGE, changed);
  window.addEventListener('storage', changed);
  return () => {
    window.removeEventListener(CHANGE, changed);
    window.removeEventListener('storage', changed);
  };
}

// One string, so React can compare it between renders.
let cache: string | null = null;
const snapshot = () => (cache ??= JSON.stringify({ ...read(), asked: !whoAnswered() }));
const SERVER = JSON.stringify({ active: FIRST_CHILD, list: [], asked: false });

/** `list` is empty on the server and until hydrated; `asked`: « Qui joue ? » is still to be answered. */
export function useChildren(): Store & { asked: boolean; current: Child | null } {
  const state = JSON.parse(useSyncExternalStore(subscribe, snapshot, () => SERVER)) as Store & { asked: boolean };
  return { ...state, current: state.list.find((c) => c.id === state.active) ?? null };
}
