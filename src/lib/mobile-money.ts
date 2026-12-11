/**
 * The free trial without a card, for families who pay by Mobile Money
 * (/mobile-money). Server only.
 *
 * The form adds one row to the Airtable « Accès offerts » table:
 *   Actif ticked, « Expire le » = last day of the trial, « Offre » = « Essai
 *   Mobile Money », plus the name, WhatsApp number and preferred operator.
 * src/lib/subscription.ts already lets that email log in until « Expire le »,
 * so the trial opens at once and closes by itself. When the family has paid,
 * Pam moves « Expire le » forward in Airtable (and fills « Référence
 * paiement »): nothing else to change.
 *
 * One trial per email: if a row already exists for it (open, expired or
 * unticked), no new one is created.
 *
 * Same Airtable env as the rest of the app (AIRTABLE_API_KEY /
 * AIRTABLE_BASE_ID, optional AIRTABLE_GIFTS_TABLE). The token needs
 * data.records:write on that base.
 */

import { airtableToken } from '@/lib/airtable-token';
import { EXPO, MOBILE_MONEY, TRIAL_DAYS } from '@/lib/config';

const DEFAULT_GIFTS_TABLE = 'tbl0xr6jCtLuGrbQA'; // Accès offerts
const TIMEOUT_MS = 6000;

export type MobileMoneyRequest = {
  email: string;
  name: string;
  whatsapp: string;
  country: string;
  operator: string;
  childAge: string;
  /** The page the form was sent from: /mobile-money or /abidjan (QR code of the flyers). */
  page: string;
};

export type TrialResult =
  | { ok: true; until: string }
  | { ok: false; error: 'already_used' | 'not_configured' | 'airtable_error' };

function target(): { url: string; token: string } | null {
  const token = airtableToken();
  const baseId = process.env.AIRTABLE_BASE_ID;
  if (!token || !baseId) return null;
  const table = process.env.AIRTABLE_GIFTS_TABLE || DEFAULT_GIFTS_TABLE;
  return { url: `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(table)}`, token };
}

/** Last day of a trial that starts today: TRIAL_DAYS days, today included (YYYY-MM-DD, UTC). */
export function trialLastDay(now = Date.now()): string {
  return new Date(now + (TRIAL_DAYS - 1) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** « 9 décembre 2026 » */
export function frenchDate(isoDay: string): string {
  return new Date(`${isoDay}T12:00:00Z`).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

async function hasAnyRow(email: string, t: { url: string; token: string }): Promise<boolean> {
  const safe = email.trim().toLowerCase().replace(/["\\]/g, '');
  const formula = `LOWER(TRIM({Email})) = "${safe}"`;
  const res = await fetch(`${t.url}?maxRecords=1&filterByFormula=${encodeURIComponent(formula)}`, {
    headers: { Authorization: `Bearer ${t.token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Airtable ${res.status}: ${await res.text().catch(() => '')}`);
  const data = (await res.json()) as { records?: unknown[] };
  return (data.records?.length ?? 0) > 0;
}

export async function openMobileMoneyTrial(req: MobileMoneyRequest): Promise<TrialResult> {
  const until = trialLastDay();
  const today = new Date().toISOString().slice(0, 10);
  const notes = [
    `Essai gratuit sans carte demandé sur ${req.page} le ${frenchDate(today)}, ouvert jusqu'au ${frenchDate(until)}.`,
    `Offre annoncée : ${EXPO.price} pour un an, à payer après l'essai.`,
    `Pays : ${req.country}.`,
    req.childAge ? `Âge de l'enfant : ${req.childAge}.` : '',
    `À faire : envoyer les détails de paiement ${req.operator} (${EXPO.price}) sur WhatsApp avant la fin de l'essai. Paiement reçu → repousser « Expire le » d'un an, remplir « Référence paiement », « Offre » → « Famille Fondatrice Abidjan » si c'est une place de l'offre.`,
  ]
    .filter(Boolean)
    .join('\n');

  return openTrialRow(req.email, until, {
    Nom: req.name,
    Offre: MOBILE_MONEY.offer,
    Paiement: req.operator,
    WhatsApp: req.whatsapp,
    Notes: notes,
  });
}

export type AppTrialRequest = { email: string; name: string; whatsapp: string; childAge: string };

/**
 * Free trial opened inside the Google Play app (/app/rejoindre). Nothing is
 * sold in the app: Pam writes to the family outside it (email, WhatsApp)
 * before the trial ends.
 */
export async function openAppTrial(req: AppTrialRequest): Promise<TrialResult> {
  const until = trialLastDay();
  const today = new Date().toISOString().slice(0, 10);
  const notes = [
    `Essai gratuit ouvert dans l'app Android (Google Play) le ${frenchDate(today)}, jusqu'au ${frenchDate(until)}.`,
    req.childAge ? `Âge de l'enfant : ${req.childAge}.` : '',
    `À faire avant la fin : écrire à la famille EN DEHORS de l'app (email${req.whatsapp ? ', WhatsApp' : ''}) pour l'abonnement : carte sur le site ou Mobile Money. Rien ne se paie dans l'app.`,
  ]
    .filter(Boolean)
    .join('\n');

  return openTrialRow(req.email, until, {
    Nom: req.name,
    Offre: 'Essai app Android',
    ...(req.whatsapp ? { WhatsApp: req.whatsapp } : {}),
    Notes: notes,
  });
}

/** One « Accès offerts » row, open until `until` (included). One trial per email. */
async function openTrialRow(rawEmail: string, until: string, extra: Record<string, unknown>): Promise<TrialResult> {
  const t = target();
  if (!t) {
    console.error('[trial] Airtable env missing (AIRTABLE_API_KEY / AIRTABLE_BASE_ID)');
    return { ok: false, error: 'not_configured' };
  }
  const email = rawEmail.trim().toLowerCase();

  try {
    if (await hasAnyRow(email, t)) return { ok: false, error: 'already_used' };

    const fields: Record<string, unknown> = { Email: email, Actif: true, 'Expire le': until, ...extra };

    const res = await fetch(t.url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${t.token}`, 'Content-Type': 'application/json' },
      // typecast creates a new « Offre » choice the first time.
      body: JSON.stringify({ typecast: true, records: [{ fields }] }),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error(`[trial] Airtable responded ${res.status}: ${await res.text().catch(() => '')}`);
      return { ok: false, error: 'airtable_error' };
    }
    return { ok: true, until };
  } catch (err) {
    console.error('[trial] could not open the trial:', err);
    return { ok: false, error: 'airtable_error' };
  }
}

export type EndingTrial = { email: string; name: string; until: string };

/**
 * App trials (Offre « Essai app Android ») whose last day is `day`
 * (YYYY-MM-DD), still open. A family that paid has had « Expire le » pushed a
 * year ahead, so it no longer matches.
 */
export async function appTrialsEndingOn(day: string): Promise<EndingTrial[] | null> {
  const t = target();
  if (!t) return null;
  const formula = `AND({Offre} = "Essai app Android", {Actif}, DATETIME_FORMAT({Expire le}, "YYYY-MM-DD") = "${day.replace(/[^0-9-]/g, '')}")`;
  const res = await fetch(`${t.url}?pageSize=100&filterByFormula=${encodeURIComponent(formula)}`, {
    headers: { Authorization: `Bearer ${t.token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  }).catch((err) => {
    console.error('[trial] Airtable unreachable:', err);
    return null;
  });
  if (!res) return null;
  if (!res.ok) {
    console.error(`[trial] Airtable responded ${res.status}: ${await res.text().catch(() => '')}`);
    return null;
  }
  const data = (await res.json()) as { records?: { fields: Record<string, unknown> }[] };
  return (data.records ?? [])
    .map((r) => ({ email: String(r.fields.Email ?? '').trim(), name: String(r.fields.Nom ?? '').trim(), until: day }))
    .filter((r) => r.email.includes('@'));
}
