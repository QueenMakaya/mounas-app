import { notifyOwner, sendAppTrialEnding } from '@/lib/email';
import { appTrialsEndingOn, frenchDate } from '@/lib/mobile-money';

/*
 * Once a day (vercel.json « crons »): emails each family whose free trial from
 * the Google Play app ends in 3 days (last day = today + 2), with how to
 * continue, then sends Pam the list. Vercel calls it with
 * « Authorization: Bearer $CRON_SECRET »; without CRON_SECRET it does nothing.
 */

export const dynamic = 'force-dynamic';

const DAYS_BEFORE_LAST_DAY = 2;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const day = new Date(Date.now() + DAYS_BEFORE_LAST_DAY * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const trials = await appTrialsEndingOn(day);
  if (!trials) return Response.json({ ok: false, error: 'airtable' }, { status: 500 });

  const until = frenchDate(day);
  const lines: string[] = [];
  for (const trial of trials) {
    const sent = await sendAppTrialEnding(trial.email, { name: trial.name, until });
    lines.push(`${sent.ok ? '✅' : '⚠️ NON ENVOYÉ'} ${trial.name || '(sans nom)'} · ${trial.email}`);
  }

  if (trials.length > 0) {
    await notifyOwner(`⏳ ${trials.length} essai(s) de l'app Android finissent le ${until}`, [
      `Email de fin d'essai envoyé à ces familles (comment continuer : carte ou Mobile Money) :`,
      ...lines,
      "Celles qui paient par Mobile Money : dans « Accès offerts », repousser « Expire le » d'un an. Par carte : rien à faire.",
    ]);
  }
  return Response.json({ ok: true, day, sent: lines.length });
}
