/**
 * The children of one family account: who they are (first name, avatar), not
 * what they have done. Shared by the browser (src/lib/children.ts) and the
 * server (src/lib/family-progress.ts), which both parse and merge it.
 *
 * One price per family, up to MAX_CHILDREN children (Pam, 19 Nov. 2026).
 *
 * The first child always has the id FIRST_CHILD: it is the child the family
 * had before several children existed, so every device and the server agree
 * on whose the earlier progress is, without talking to each other.
 */

export const MAX_CHILDREN = 4;
export const FIRST_CHILD = 'c1';

export type Child = {
  id: string;
  name: string;
  /** One of AVATARS (its key). */
  avatar: string;
  /** When it was added (ms); 0 for the first child. Keeps the order stable. */
  created: number;
  /** When the name or avatar last changed (ms): the latest wins between devices. */
  updated: number;
};

/** An animal and its colour: what the child taps on « Qui joue ? ». */
export const AVATARS = [
  { key: 'lion', emoji: '🦁', label: 'le lion', color: '#F4A340', ink: '#1A1A1A' },
  { key: 'elephant', emoji: '🐘', label: 'l’éléphant', color: '#2EC4B6', ink: '#1A1A1A' },
  { key: 'gazelle', emoji: '🦌', label: 'la gazelle', color: '#E63946', ink: '#FDF6EC' },
  { key: 'tortue', emoji: '🐢', label: 'la tortue', color: '#2D9B6F', ink: '#FDF6EC' },
  { key: 'perroquet', emoji: '🦜', label: 'le perroquet', color: '#5B1F8C', ink: '#FDF6EC' },
  { key: 'girafe', emoji: '🦒', label: 'la girafe', color: '#F7C26B', ink: '#1A1A1A' },
] as const;

export const avatarOf = (key: string) => AVATARS.find((a) => a.key === key) ?? AVATARS[0];

const ID = /^[a-z0-9]{1,12}$/;
export const isChildId = (v: unknown): v is string => typeof v === 'string' && ID.test(v);

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);

/** A first name as typed: trimmed, one line, 20 characters at most. */
export const cleanName = (v: unknown) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, 20) : '');

function parseChild(v: unknown): Child | null {
  if (!v || typeof v !== 'object') return null;
  const c = v as Record<string, unknown>;
  if (!isChildId(c.id)) return null;
  return {
    id: c.id,
    name: cleanName(c.name),
    avatar: avatarOf(typeof c.avatar === 'string' ? c.avatar : '').key,
    created: c.id === FIRST_CHILD ? 0 : num(c.created),
    updated: num(c.updated),
  };
}

const inOrder = (list: Child[]) => [...list].sort((a, b) => a.created - b.created || a.id.localeCompare(b.id));

/** Whatever comes in (storage, request, Airtable): only well-formed children, one per id, in order. */
export function parseChildren(v: unknown): Child[] {
  if (!Array.isArray(v)) return [];
  const byId = new Map<string, Child>();
  for (const raw of v.slice(0, 20)) {
    const c = parseChild(raw);
    if (c && !byId.has(c.id)) byId.set(c.id, c);
  }
  return inOrder([...byId.values()]);
}

/** Nothing is ever removed: every child of both sides, the latest name and avatar for each. */
export function mergeChildren(a: Child[], b: Child[]): Child[] {
  const byId = new Map(a.map((c) => [c.id, c]));
  for (const c of b) {
    const prev = byId.get(c.id);
    byId.set(c.id, !prev ? c : c.updated > prev.updated ? { ...c, created: Math.min(prev.created, c.created) } : prev);
  }
  return inOrder([...byId.values()]);
}

/** What the server keeps: the first MAX_CHILDREN children, in the order they were added. */
export const capChildren = (list: Child[]) => inOrder(list).slice(0, MAX_CHILDREN);

/** The first avatar no child has yet. */
export function freeAvatar(list: Child[]): string {
  return (AVATARS.find((a) => !list.some((c) => c.avatar === a.key)) ?? AVATARS[list.length % AVATARS.length]).key;
}

export const sameChildren = (a: Child[], b: Child[]) => JSON.stringify(a) === JSON.stringify(b);
