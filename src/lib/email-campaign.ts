/**
 * The daily email run (server only), started by the Vercel cron
 * (vercel.json → /api/cron/emails, every morning):
 *
 * 1. Welcome. Every row added to the Airtable « Accès offerts » table since
 *    WELCOME_SINCE, with « Actif » ticked and « Bienvenue envoyée » empty,
 *    gets the welcome email (how to log in + what is in the app); the run
 *    then writes the date in « Bienvenue envoyée », so it is sent only once.
 *    The /mobile-money form sends its own welcome and fills the date itself.
 *
 * 2. « Découvre l'app ». Every family with access (an active « Accès
 *    offerts » row, or a « Familles » row whose email still has an active
 *    Stripe subscription) gets one email a week, six in all, each about one
 *    part of the app. The first one leaves 3 days after the welcome (or the
 *    first visit). « Relances envoyées » and « Dernière relance » keep count,
 *    on the « Accès offerts » row when there is one, else on « Familles ».
 *
 * « Pas d'emails » ticked on any row of that email (or the unsubscribe link)
 * stops everything. Pam gets a short summary by email (NOTIFY_EMAIL) after
 * any run that sent something.
 *
 * At most EMAIL_DAILY_LIMIT emails a run (default 60): Resend's free plan
 * allows 100 a day, and the login codes need the rest. Whoever is left over
 * is simply sent the next day.
 */

import { airtableToken } from '@/lib/airtable-token';
import { notifyOwner } from '@/lib/email';
import { FEATURE_EMAIL_COUNT, featureSubject, sendFeatureEmail, sendWelcome } from '@/lib/lifecycle-emails';
import { frenchDate } from '@/lib/mobile-money';
import { hasAccess } from '@/lib/subscription';

const DEFAULT_GIFTS_TABLE = 'tbl0xr6jCtLuGrbQA'; // Accès offerts
const DEFAULT_FAMILIES_TABLE = 'tblAh28wOZWpJgLjV'; // Familles

/** Rows added before this moment were set up by hand before the automatic welcome existed. */
const WELCOME_SINCE = '2026-12-04T00:00:00.000Z';
/** Leave Pam time to finish typing a row (name, date…) before the welcome leaves. */
const WELCOME_DELAY_MS = 10 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const FIRST_FEATURE_AFTER_MS = 3 * DAY_MS;
const FEATURE_EVERY_MS = 7 * DAY_MS;
const PAUSE_BETWEEN_SENDS_MS = 600;

export const F = {
  email: 'Email',
  active: 'Actif',
  name: 'Nom',
  expires: 'Expire le',
  offer: 'Offre',
  notes: 'Notes',
  welcomed: 'Bienvenue envoyée',
  sent: 'Relances envoyées',
  lastSent: 'Dernière relance',
  optOut: "Pas d'emails",
  firstVisit: 'Première visite',
} as const;

type Row = { id: string; createdTime: string; fields: Record<string, unknown> };
type Target = { url: string; token: string };

export type PlannedEmail = {
  kind: 'bienvenue' | 'decouvre';
  step?: number;
  email: string;
  subject?: string;
  table: 'Accès offerts' | 'Familles';
};

export type RunReport = {
  dryRun: boolean;
  sent: PlannedEmail[];
  failed: PlannedEmail[];
  skippedNoAccess: number;
  leftForTomorrow: number;
  error?: string;
};

function targets(): { gifts: Target; families: Target } | null {
  const token = airtableToken();
  const baseId = process.env.AIRTABLE_BASE_ID;
  if (!token || !baseId) return null;
  const url = (table: string) => `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(table)}`;
  return {
    gifts: { url: url(process.env.AIRTABLE_GIFTS_TABLE || DEFAULT_GIFTS_TABLE), token },
    families: { url: url(process.env.AIRTABLE_FAMILIES_TABLE || DEFAULT_FAMILIES_TABLE), token },
  };
}

async function listAll(t: Target, fields: string[]): Promise<Row[]> {
  const rows: Row[] = [];
  let offset = '';
  do {
    const params = new URLSearchParams({ pageSize: '100' });
    for (const f of fields) params.append('fields[]', f);
    if (offset) params.set('offset', offset);
    const res = await fetch(`${t.url}?${params}`, {
      headers: { Authorization: `Bearer ${t.token}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Airtable ${res.status}: ${await res.text().catch(() => '')}`);
    const data = (await res.json()) as { records?: Row[]; offset?: string };
    rows.push(...(data.records ?? []));
    offset = data.offset ?? '';
  } while (offset);
  return rows;
}

async function patch(t: Target, id: string, fields: Record<string, unknown>): Promise<void> {
  const res = await fetch(t.url, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${t.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ records: [{ id, fields }] }),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Airtable PATCH ${res.status}: ${await res.text().catch(() => '')}`);
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const time = (v: unknown) => {
  const t = Date.parse(str(v));
  return Number.isFinite(t) ? t : null;
};
const selectName = (v: unknown) => (typeof v === 'string' ? v : str((v as { name?: unknown } | null)?.name));
const emailOf = (row: Row) => str(row.fields[F.email]).toLowerCase();
const looksLikeEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/** Same rule as src/lib/subscription.ts: the last day still counts, wherever the family lives. */
function stillValid(lastDay: unknown, now: number): boolean {
  const day = str(lastDay);
  if (!/^\d{4}-\d{2}-\d{2}/.test(day)) return true;
  return day.slice(0, 10) >= new Date(now - 12 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** « vous » for the Abidjan families, as on /abidjan. */
function usesVous(row: Row): boolean {
  return /abidjan/i.test(selectName(row.fields[F.offer])) || /\/abidjan/i.test(str(row.fields[F.notes]));
}

const firstName = (row: Row) => str(row.fields[F.name]).split(/\s+/)[0] ?? '';

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function runLifecycleEmails({ dryRun = false, now = Date.now() } = {}): Promise<RunReport> {
  const report: RunReport = { dryRun, sent: [], failed: [], skippedNoAccess: 0, leftForTomorrow: 0 };
  const t = targets();
  if (!t) return { ...report, error: 'Airtable env missing (AIRTABLE_API_KEY / AIRTABLE_BASE_ID)' };

  const limit = Math.max(0, Math.floor(Number(process.env.EMAIL_DAILY_LIMIT) || 60));
  const nowIso = new Date(now).toISOString();

  let gifts: Row[];
  let families: Row[];
  try {
    [gifts, families] = await Promise.all([
      listAll(t.gifts, [F.email, F.active, F.name, F.expires, F.offer, F.notes, F.welcomed, F.sent, F.lastSent, F.optOut]),
      listAll(t.families, [F.email, F.firstVisit, F.sent, F.lastSent, F.optOut]),
    ]);
  } catch (err) {
    console.error('[emails] could not read Airtable:', err);
    return { ...report, error: String(err) };
  }

  const optedOut = new Set(
    [...gifts, ...families].filter((r) => r.fields[F.optOut] === true).map(emailOf),
  );
  const canEmail = (e: string) => looksLikeEmail(e) && !optedOut.has(e);
  const activeGifts = gifts.filter((r) => r.fields[F.active] === true && stillValid(r.fields[F.expires], now));

  let budget = limit;
  const take = () => {
    if (budget <= 0) {
      report.leftForTomorrow += 1;
      return false;
    }
    budget -= 1;
    return true;
  };

  async function attempt(planned: PlannedEmail, send: () => Promise<{ ok: boolean }>, record: () => Promise<void>) {
    if (dryRun) {
      report.sent.push(planned);
      return;
    }
    const result = await send().catch(() => ({ ok: false }));
    if (!result.ok) {
      report.failed.push(planned);
      return;
    }
    report.sent.push(planned);
    // The email is gone: if the date cannot be written, say so loudly, it would leave again tomorrow.
    await record().catch((err) => console.error(`[emails] sent to a family but could not record it in Airtable:`, err));
    await pause(PAUSE_BETWEEN_SENDS_MS);
  }

  // 1. Welcome emails, for the rows Pam adds by hand.
  const welcomedNow = new Set<string>();
  for (const row of activeGifts) {
    const email = emailOf(row);
    if (!canEmail(email) || str(row.fields[F.welcomed])) continue;
    const created = Date.parse(row.createdTime);
    if (created < Date.parse(WELCOME_SINCE) || now - created < WELCOME_DELAY_MS) continue;
    if (!take()) continue;
    const expires = str(row.fields[F.expires]);
    welcomedNow.add(email);
    await attempt(
      { kind: 'bienvenue', email, table: 'Accès offerts' },
      () => sendWelcome(email, { name: firstName(row), until: expires ? frenchDate(expires.slice(0, 10)) : null, vous: usesVous(row) }),
      () => patch(t.gifts, row.id, { [F.welcomed]: nowIso }),
    );
  }

  // 2. « Découvre l'app », one a week.
  type Candidate = { row: Row; table: 'Accès offerts' | 'Familles'; start: number; vous: boolean; name: string };
  const candidates = new Map<string, Candidate>();
  for (const row of activeGifts) {
    const email = emailOf(row);
    if (!canEmail(email) || welcomedNow.has(email) || candidates.has(email)) continue;
    const created = Date.parse(row.createdTime);
    const welcomed = time(row.fields[F.welcomed]);
    // A new row still waiting for its welcome: the weekly emails start after it.
    if (!welcomed && created >= Date.parse(WELCOME_SINCE)) {
      welcomedNow.add(email);
      continue;
    }
    candidates.set(email, { row, table: 'Accès offerts', start: welcomed ?? created, vous: usesVous(row), name: firstName(row) });
  }
  for (const row of families) {
    const email = emailOf(row);
    if (!canEmail(email) || welcomedNow.has(email) || candidates.has(email)) continue;
    const start = time(row.fields[F.firstVisit]) ?? Date.parse(row.createdTime);
    candidates.set(email, { row, table: 'Familles', start, vous: false, name: '' });
  }

  for (const [email, c] of candidates) {
    const done = Math.max(0, Math.floor(Number(c.row.fields[F.sent]) || 0));
    if (done >= FEATURE_EMAIL_COUNT) continue;
    const last = time(c.row.fields[F.lastSent]);
    const due = done === 0 ? now - c.start >= FIRST_FEATURE_AFTER_MS : last === null || now - last >= FEATURE_EVERY_MS;
    if (!due) continue;
    // « Familles » only says someone logged in once: check the subscription is still on.
    if (c.table === 'Familles' && !(await hasAccess(email))) {
      report.skippedNoAccess += 1;
      continue;
    }
    if (!take()) continue;
    const step = done + 1;
    const target = c.table === 'Accès offerts' ? t.gifts : t.families;
    await attempt(
      { kind: 'decouvre', step, email, subject: featureSubject(step), table: c.table },
      () => sendFeatureEmail(email, step, { name: c.name, vous: c.vous }),
      () => patch(target, c.row.id, { [F.sent]: step, [F.lastSent]: nowIso }),
    );
  }

  if (!dryRun && (report.sent.length > 0 || report.failed.length > 0)) {
    const welcomes = report.sent.filter((s) => s.kind === 'bienvenue');
    const features = report.sent.filter((s) => s.kind === 'decouvre');
    await notifyOwner(`📬 Emails automatiques : ${welcomes.length} bienvenue(s), ${features.length} « Découvre l'app »`, [
      welcomes.length ? `Bienvenue envoyée à : ${welcomes.map((s) => s.email).join(', ')}` : 'Aucun email de bienvenue aujourd’hui.',
      ...features.map((s) => `« Découvre l'app » n° ${s.step} (${s.subject}) → ${s.email}`),
      report.failed.length
        ? `⚠️ Pas partis (réessayés demain) : ${report.failed.map((s) => s.email).join(', ')}`
        : '',
      report.leftForTomorrow ? `${report.leftForTomorrow} email(s) gardés pour demain (limite du jour atteinte).` : '',
    ].filter(Boolean));
  }

  if (report.leftForTomorrow) console.info(`[emails] daily limit reached: ${report.leftForTomorrow} left for tomorrow`);
  return report;
}

/** After the /mobile-money form sent its own welcome: the daily run must not send another. */
export async function markWelcomed(recordId: string): Promise<void> {
  const t = targets();
  if (!t) return;
  await patch(t.gifts, recordId, { [F.welcomed]: new Date().toISOString() }).catch((err) =>
    console.error('[emails] could not mark the Mobile Money welcome as sent:', err),
  );
}

/** The unsubscribe link: ticks « Pas d'emails » on every row of this email. */
export async function optOut(email: string): Promise<boolean> {
  const t = targets();
  if (!t) return false;
  const safe = email.trim().toLowerCase().replace(/["\\]/g, '');
  const formula = `LOWER(TRIM({Email})) = "${safe}"`;
  let ok = true;
  for (const target of [t.gifts, t.families]) {
    try {
      const res = await fetch(`${target.url}?maxRecords=20&filterByFormula=${encodeURIComponent(formula)}`, {
        headers: { Authorization: `Bearer ${target.token}` },
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Airtable ${res.status}: ${await res.text().catch(() => '')}`);
      const data = (await res.json()) as { records?: Row[] };
      for (const row of data.records ?? []) await patch(target, row.id, { [F.optOut]: true });
    } catch (err) {
      console.error('[emails] unsubscribe failed:', err);
      ok = false;
    }
  }
  return ok;
}
