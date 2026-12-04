import { optOut } from '@/lib/email-campaign';
import { checkUnsubscribeToken } from '@/lib/lifecycle-emails';

/**
 * POST /api/desabonner?e=…&t=…: the one-click unsubscribe (RFC 8058) that
 * Gmail and Apple Mail call from their own « Se désabonner » button. Ticks
 * « Pas d'emails » in Airtable. The page /desabonner does the same by hand.
 */
export async function POST(request: Request) {
  const params = new URL(request.url).searchParams;
  const email = (params.get('e') ?? '').trim().toLowerCase();
  const token = params.get('t') ?? '';
  if (!email || !(await checkUnsubscribeToken(email, token))) return new Response(null, { status: 400 });
  const ok = await optOut(email);
  return new Response(null, { status: ok ? 200 : 500 });
}
