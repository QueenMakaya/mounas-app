/**
 * Per-parent progress and usage, in two Airtable tables of the activities
 * base (written by the app only, never by hand):
 *
 *   - Familles (AIRTABLE_FAMILIES_TABLE): one row per parent email, with a
 *     summary Pam can read (last visit, active days, words, missions, calcul) and
 *     "Progression", the JSON snapshot that follows the parent from one
 *     device to another (src/lib/progress-snapshot.ts).
 *   - Journal (AIRTABLE_JOURNAL_TABLE): one row per word done on a day and
 *     per mission tried, linked to the family.
 *
 *   - Enfants (AIRTABLE_CHILDREN_TABLE): one row per child once a family
 *     has several, linked to the family, with the same summary. The first
 *     child's progress stays in the family's row, as before several children
 *     existed (nothing to migrate); the other children's "Progression" is in
 *     their own row. Who the children are (first name, animal) is kept inside
 *     the family's "Progression" JSON, under `children`.
 *     Without that table the app still works: the first child syncs as
 *     before, the others keep their progress on the device.
 *
 * Like src/lib/signups.ts, secrets are read at call-time so the app builds
 * and runs without them: progress then simply stays on the device.
 * The token needs data.records:write on the base.
 */

import { airtableToken } from '@/lib/airtable-token';
import { getMissions } from '@/lib/missions';
import { LEVELS, levelById, timeText } from '@/lib/calcul';
import { mergeSnapshots, parseSnapshot, streakOf, type ProgressEvent, type Snapshot } from '@/lib/progress-snapshot';
import { avatarOf, capChildren, FIRST_CHILD, mergeChildren, parseChildren, sameChildren, type Child } from '@/lib/children-registry';

// Addressed by id, like the Signups table: survives a rename.
const DEFAULT_FAMILIES_TABLE = 'tblAh28wOZWpJgLjV';
const DEFAULT_JOURNAL_TABLE = 'tblhn12RHOb2iV2bC';
// « Enfants », created on 1 Dec. 2026 (see docs/plusieurs-enfants.md).
const DEFAULT_CHILDREN_TABLE = 'tbltILkTYp5LtGt2o';

/** Older day-by-day entries are dropped from the snapshot (the Journal keeps them). */
const KEEP_COMPLETED_DAYS = 45;

type Config = { url: (table: string) => string; headers: Record<string, string>; families: string; journal: string; children: string };

let warned = false;

function config(): Config | null {
  const apiKey = airtableToken();
  const baseId = process.env.AIRTABLE_BASE_ID;
  if (!apiKey || !baseId) {
    if (!warned) {
      console.warn('[progress] Airtable key/base not set: progress stays on the device.');
      warned = true;
    }
    return null;
  }
  return {
    url: (table) => `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(table)}`,
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    families: process.env.AIRTABLE_FAMILIES_TABLE || DEFAULT_FAMILIES_TABLE,
    journal: process.env.AIRTABLE_JOURNAL_TABLE || DEFAULT_JOURNAL_TABLE,
    children: process.env.AIRTABLE_CHILDREN_TABLE || DEFAULT_CHILDREN_TABLE,
  };
}

async function airtable<T>(url: string, init: RequestInit & { headers: Record<string, string> }): Promise<T> {
  const res = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Airtable ${res.status}: ${detail.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}

type FamilyRecord = { id: string; fields: Record<string, unknown> };

async function findFamily(cfg: Config, email: string): Promise<FamilyRecord | null> {
  const formula = `LOWER({Email}) = '${email.toLowerCase().replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  const url = `${cfg.url(cfg.families)}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}`;
  const { records } = await airtable<{ records: FamilyRecord[] }>(url, { headers: cfg.headers });
  return records[0] ?? null;
}

function storedSnapshot(record: FamilyRecord | null): Snapshot {
  const raw = record?.fields.Progression;
  if (typeof raw !== 'string' || !raw) return parseSnapshot(null);
  try {
    return parseSnapshot(JSON.parse(raw));
  } catch {
    console.error('[progress] unreadable Progression JSON on', record?.id);
    return parseSnapshot(null);
  }
}

const quoted = (v: string) => `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

/** The family's children, kept next to the first child's progress. */
function storedChildren(record: FamilyRecord | null): Child[] {
  const raw = record?.fields.Progression;
  if (typeof raw !== 'string' || !raw) return [];
  try {
    return parseChildren(JSON.parse(raw)?.children);
  } catch {
    return [];
  }
}

async function findChild(cfg: Config, email: string, childId: string): Promise<FamilyRecord | null> {
  const formula = `AND(LOWER({Email}) = ${quoted(email.toLowerCase())}, {ID enfant} = ${quoted(childId)})`;
  const url = `${cfg.url(cfg.children)}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}`;
  const { records } = await airtable<{ records: FamilyRecord[] }>(url, { headers: cfg.headers });
  return records[0] ?? null;
}

/** What Pam reads at a glance, for a family (its first child) or for one child. */
function summaryFields(s: Snapshot, today: string): Record<string, unknown> {
  return {
    'Jours actifs': s.days.length,
    Série: streakOf(s.days, today),
    'Mots appris': s.learned.length,
    'Lus seul': s.learned.filter((w) => w.readAlone).length,
    'Missions réussies': Object.values(s.missions).filter((m) => m.solved).length,
    'Derniers mots': [...s.learned]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 10)
      .map((w) => `${w.word} (${w.date})`)
      .join('\n'),
    ...calculFields(s.calcul),
  };
}

/** One child's row in Enfants; `progression`: the row also holds the child's saved progress. */
async function saveChildRow(
  cfg: Config,
  row: FamilyRecord | null,
  family: { id: string; email: string },
  child: Child,
  snapshot: Snapshot,
  today: string,
  progression: boolean,
): Promise<void> {
  const fields: Record<string, unknown> = {
    Enfant: `${child.name || 'Enfant'} · ${family.email}`,
    Prénom: child.name,
    Famille: [family.id],
    Email: family.email,
    'ID enfant': child.id,
    Animal: avatarOf(child.avatar).label,
    'Dernière visite': new Date().toISOString(),
    ...summaryFields(snapshot, today),
    ...(progression ? { Progression: JSON.stringify(snapshot) } : {}),
  };
  if (row) {
    await airtable(`${cfg.url(cfg.children)}/${row.id}`, { method: 'PATCH', headers: cfg.headers, body: JSON.stringify({ fields, typecast: true }) });
  } else {
    await airtable(cfg.url(cfg.children), { method: 'POST', headers: cfg.headers, body: JSON.stringify({ records: [{ fields }], typecast: true }) });
  }
}

let warnedChildren = false;
function warnChildren(error: unknown): void {
  if (warnedChildren) return;
  warnedChildren = true;
  console.warn('[progress] the Enfants table is missing or incomplete: the other children stay on the device.', error);
}

const daysAgo = (today: string, n: number) => {
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
};

/** What `next` adds over what was stored: a word done on a new day, a mission tried again. */
function newEvents(prev: Snapshot, next: Snapshot, since: string): ProgressEvent[] {
  const events: ProgressEvent[] = [];
  const known = new Set(prev.completed);
  const words = new Map(next.learned.map((w) => [w.id, w]));
  for (const key of next.completed) {
    const cut = key.lastIndexOf('_');
    const id = key.slice(0, cut);
    const date = key.slice(cut + 1);
    if (known.has(key) || date < since) continue;
    const w = words.get(id);
    events.push({ kind: 'mot', id, label: w?.word ?? id, date, readAlone: Boolean(w?.readAlone), spelledAlone: Boolean(w?.spelledAlone) });
  }
  for (const [id, m] of Object.entries(next.missions)) {
    const old = prev.missions[id];
    if (m.lastDate < since) continue;
    if (old && old.lastDate === m.lastDate && old.solved === m.solved && old.tries === m.tries && old.hints === m.hints) continue;
    events.push({ kind: 'mission', id, date: m.lastDate, solved: m.solved, tries: m.tries, hints: m.hints });
  }
  return events.slice(0, 50);
}

/** « Le calcul » at a glance for Pam: level, total, the last 7 days and the levels mastered. */
function calculFields(c: Snapshot['calcul']): Record<string, unknown> {
  const stats = Object.values(c.stats);
  const total = stats.reduce((t, s) => t + s.answered, 0);
  if (total === 0) return {};
  const days = Object.entries(c.days)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 7)
    .map(([d, x]) => `${d} : ${x.done} calcul${x.done > 1 ? 's' : ''}, ${x.done ? Math.round((x.ok / x.done) * 100) : 0} % justes`);
  const mastered = LEVELS.filter((l) => c.stats[l.id]?.mastered).map((l) => l.label);
  const page = c.pages[c.level];
  const record = page ? [`Série de 10 (${levelById(c.level).label}) : record ${timeText(page.best)}, première fois ${timeText(page.first)}`] : [];
  return {
    'Niveau calcul': levelById(c.level).label,
    'Calculs faits': total,
    'Calcul · derniers jours': [...days, ...record, ...(mastered.length ? ['', `Maîtrisés : ${mastered.join(', ')}`] : [])].join('\n'),
  };
}

/** What the account holds: the family's children, and one child's progress (null when it can't be read). */
export type Saved = { children: Child[]; snapshot: Snapshot | null };

/** The children and the progress saved for `childId`; null when Airtable isn't set up or can't be reached. */
export async function loadProgress(email: string, childId: string = FIRST_CHILD): Promise<Saved | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    const family = await findFamily(cfg, email);
    const children = storedChildren(family);
    if (childId === FIRST_CHILD) return { children, snapshot: storedSnapshot(family) };
    // A child the account hasn't heard of yet (just added on this device): nothing saved,
    // and the device may send. Saving is what registers the child, within the limit.
    if (!children.some((c) => c.id === childId)) return { children, snapshot: parseSnapshot(null) };
    try {
      return { children, snapshot: storedSnapshot(await findChild(cfg, email, childId)) };
    } catch (error) {
      warnChildren(error);
      return { children, snapshot: null };
    }
  } catch (error) {
    console.error('[progress] load failed:', error);
    return null;
  }
}

/**
 * Merges what the device sends into what is saved for `childId`, saves it,
 * logs what's new in the Journal, and returns the family's children with the
 * merged progress. Null on failure; `snapshot` null when this child's
 * progress can't be saved (unknown child, no Enfants table): it then stays
 * on the device.
 */
export async function saveProgress(
  email: string,
  customerId: string,
  incoming: Snapshot,
  today: string,
  childId: string = FIRST_CHILD,
  incomingChildren: Child[] = [],
  /** Asked only when the family has no row yet: false refuses to create one (account deleted since). */
  mayCreate?: () => Promise<boolean>,
): Promise<Saved | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    const record = await findFamily(cfg, email);
    if (!record && mayCreate && !(await mayCreate())) return null;
    const before = storedChildren(record);
    const children = capChildren(mergeChildren(before, incomingChildren));
    const child = children.find((c) => c.id === childId);
    const several = children.length > 1;
    const keepFrom = daysAgo(today, KEEP_COMPLETED_DAYS);
    const since = daysAgo(today, KEEP_COMPLETED_DAYS - 5);
    const now = new Date().toISOString();
    const withChildren = (s: Snapshot) => JSON.stringify(children.length ? { ...s, children } : s);
    const createFamily = async (fields: Record<string, unknown>) =>
      (
        await airtable<{ records: FamilyRecord[] }>(cfg.url(cfg.families), {
          method: 'POST',
          headers: cfg.headers,
          body: JSON.stringify({ records: [{ fields: { ...fields, 'Première visite': now } }], typecast: true }),
        })
      ).records[0];
    const patchFamily = (id: string, fields: Record<string, unknown>) =>
      airtable<FamilyRecord>(`${cfg.url(cfg.families)}/${id}`, { method: 'PATCH', headers: cfg.headers, body: JSON.stringify({ fields, typecast: true }) });

    // ── The first child: in the family's row, exactly as before several children. ──
    if (childId === FIRST_CHILD) {
      const stored = storedSnapshot(record);
      const merged = mergeSnapshots(stored, incoming);
      merged.completed = merged.completed.filter((k) => k.slice(k.lastIndexOf('_') + 1) >= keepFrom);
      const events = newEvents(stored, merged, since);
      const fields: Record<string, unknown> = {
        Email: email,
        'Client Stripe': customerId,
        'Dernière visite': now,
        ...summaryFields(merged, today),
        Progression: withChildren(merged),
      };
      const saved = record ? await patchFamily(record.id, fields) : await createFamily(fields);
      if (events.length) await logEvents(cfg, saved.id, email, events, several ? child?.name : '');
      // With several children, Pam reads each of them in Enfants: the first one too.
      if (several && child) {
        try {
          await saveChildRow(cfg, await findChild(cfg, email, childId), { id: saved.id, email }, child, merged, today, false);
        } catch (error) {
          warnChildren(error);
        }
      }
      return { children, snapshot: merged };
    }

    // ── Another child: who they are goes in the family's row, what they did in their own. ──
    const base = { Email: email, 'Client Stripe': customerId, 'Dernière visite': now };
    const family = !record
      ? await createFamily({ ...base, Progression: withChildren(parseSnapshot(null)) })
      : sameChildren(before, children)
        ? await patchFamily(record.id, base)
        : await patchFamily(record.id, { ...base, Progression: withChildren(storedSnapshot(record)) });
    try {
      // The family just got another child (or a new first name): the first
      // child's line in Enfants is written now, not only when they next play.
      const first = children.find((c) => c.id === FIRST_CHILD);
      if (first && several && !sameChildren(before, children)) {
        await saveChildRow(cfg, await findChild(cfg, email, FIRST_CHILD), { id: family.id, email }, first, storedSnapshot(record), today, false);
      }
      // Not one of the family's MAX_CHILDREN children: its progress stays on the device.
      if (!child) return { children, snapshot: null };
      const row = await findChild(cfg, email, childId);
      const stored = storedSnapshot(row);
      const merged = mergeSnapshots(stored, incoming);
      merged.completed = merged.completed.filter((k) => k.slice(k.lastIndexOf('_') + 1) >= keepFrom);
      await saveChildRow(cfg, row, { id: family.id, email }, child, merged, today, true);
      const events = newEvents(stored, merged, since);
      if (events.length) await logEvents(cfg, family.id, email, events, child.name);
      return { children, snapshot: merged };
    } catch (error) {
      warnChildren(error);
      return { children, snapshot: null };
    }
  } catch (error) {
    console.error('[progress] save failed:', error);
    return null;
  }
}

/** `childName`: who did it, written after the word once the family has several children. */
async function logEvents(cfg: Config, familyId: string, email: string, events: ProgressEvent[], childName = ''): Promise<void> {
  const by = childName ? ` · ${childName}` : '';
  const titles = events.some((e) => e.kind === 'mission')
    ? new Map((await getMissions()).map((m) => [m.id, m.title]))
    : new Map<string, string>();
  const rows = events.map((e) => ({
    fields: {
      Quoi: `${e.kind === 'mot' ? e.label : titles.get(e.id) || 'Mission'}${by}`,
      Famille: [familyId],
      Email: email,
      Type: e.kind === 'mot' ? 'Mot' : 'Mission',
      ...(e.date ? { Jour: e.date } : {}),
      ID: e.id,
      ...(e.kind === 'mot'
        ? { 'Lu seul': e.readAlone, 'Écrit seul': e.spelledAlone }
        : { Réussie: e.solved, Essais: e.tries, Indices: e.hints }),
    },
  }));
  // Airtable takes 10 records per request.
  for (let i = 0; i < rows.length; i += 10) {
    await airtable(cfg.url(cfg.journal), {
      method: 'POST',
      headers: cfg.headers,
      body: JSON.stringify({ records: rows.slice(i, i + 10), typecast: true }),
    });
  }
}

// ── Account deletion ──

async function rowsOf(cfg: Config, table: string, email: string): Promise<string[]> {
  const formula = `LOWER({Email}) = ${quoted(email.toLowerCase())}`;
  const ids: string[] = [];
  let offset = '';
  do {
    const url = `${cfg.url(table)}?pageSize=100&fields%5B%5D=Email&filterByFormula=${encodeURIComponent(formula)}${offset ? `&offset=${encodeURIComponent(offset)}` : ''}`;
    const page = await airtable<{ records: { id: string }[]; offset?: string }>(url, { headers: cfg.headers });
    ids.push(...page.records.map((r) => r.id));
    offset = page.offset ?? '';
  } while (offset && ids.length < 5000);
  return ids;
}

async function deleteRows(cfg: Config, table: string, ids: string[]): Promise<void> {
  // Airtable deletes 10 records per request.
  for (let i = 0; i < ids.length; i += 10) {
    const query = ids.slice(i, i + 10).map((id) => `records%5B%5D=${encodeURIComponent(id)}`).join('&');
    await airtable(`${cfg.url(table)}?${query}`, { method: 'DELETE', headers: cfg.headers });
  }
}

export type Deleted = { journal: number; children: number; families: number; childrenTableOk: boolean };

/**
 * Deletes everything the app saved for this parent: the Journal lines, the
 * children's rows, then the family's row (last, so a deletion that stops
 * halfway can simply be run again). Null when it could not be done.
 */
export async function deleteFamilyData(email: string): Promise<Deleted | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    const journal = await rowsOf(cfg, cfg.journal, email);
    await deleteRows(cfg, cfg.journal, journal);
    let children: string[] = [];
    let childrenTableOk = true;
    try {
      children = await rowsOf(cfg, cfg.children, email);
      await deleteRows(cfg, cfg.children, children);
    } catch (error) {
      childrenTableOk = false;
      console.error('[progress] could not delete the children rows:', error);
    }
    const families = await rowsOf(cfg, cfg.families, email);
    await deleteRows(cfg, cfg.families, families);
    return { journal: journal.length, children: children.length, families: families.length, childrenTableOk };
  } catch (error) {
    console.error('[progress] account deletion failed:', error);
    return null;
  }
}
