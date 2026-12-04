import { runLifecycleEmails } from '@/lib/email-campaign';

/**
 * GET /api/cron/emails: the daily email run (src/lib/email-campaign.ts),
 * called every morning by the Vercel cron (vercel.json).
 *
 * Vercel sends « Authorization: Bearer <CRON_SECRET> » when the CRON_SECRET
 * variable is set on the project; without it the route refuses everyone, so
 * nobody else can make the site send emails.
 *
 * ?dry=1 lists who would get which email, without sending or writing anything
 * (same header needed): handy to check before the first real run.
 */

export const maxDuration = 300;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error('[emails] CRON_SECRET is not set: the daily email run is off.');
    return Response.json({ error: 'CRON_SECRET is not set' }, { status: 503 });
  }
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }

  const dryRun = new URL(request.url).searchParams.get('dry') === '1';
  const report = await runLifecycleEmails({ dryRun });
  console.info(
    `[emails] ${dryRun ? 'dry run' : 'run'}: ${report.sent.length} sent, ${report.failed.length} failed, ` +
      `${report.leftForTomorrow} left for tomorrow${report.error ? `, error: ${report.error}` : ''}`,
  );
  return Response.json(report, { status: report.error ? 500 : 200 });
}
