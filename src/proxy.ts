import { NextResponse, type NextRequest } from 'next/server';
import {
  readSession,
  refreshSession,
  RECHECK_AFTER_MS,
  SESSION_COOKIE,
  sessionCookieOptions,
  signSession,
} from '@/lib/session';
import { checkoutAccess, findAccess } from '@/lib/subscription';
import { isDemo } from '@/lib/demo';
import { notifyOwner } from '@/lib/email';

/**
 * Runs before every /app/* request (Next 16 "proxy", formerly middleware).
 *
 * 1. /app/bienvenue?session_id=cs_... (Stripe's after-payment redirect): logs
 *    the parent in straight away, then drops the id from the URL.
 * 2. Sessions older than 24 h are re-checked with Stripe. No active or
 *    trialing subscription anymore: session cleared, off to /abonnement.
 *    If Stripe can't be reached, the session is kept and retried next time.
 * 3. Paid routes without a session go to the paywall. Pages check again
 *    server-side (src/lib/auth.ts); /app/activity is gated in its page, since
 *    only Airtable knows which word is today's (free) one.
 */

const PAID_PREFIXES = ['/app/select', '/app/dictee', '/app/progres', '/app/compte', '/app/missions', '/app/calcul', '/app/echecs', '/app/lire'];

function isPaid(pathname: string): boolean {
  return PAID_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function paywall(req: NextRequest): NextResponse {
  const url = new URL('/abonnement', req.url);
  url.searchParams.set('next', req.nextUrl.pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}

export async function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // 0. /Abidjan, /ABIDJAN… as people type the printed address. An exact,
  // case-sensitive check: next.config redirects ignore case and would loop.
  if (!pathname.startsWith('/app')) {
    if (pathname !== '/abidjan' && pathname.toLowerCase() === '/abidjan') {
      const url = req.nextUrl.clone();
      url.pathname = '/abidjan';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // 1. Arriving from Stripe Checkout.
  const checkoutId = pathname === '/app/bienvenue' ? searchParams.get('session_id') : null;
  if (checkoutId) {
    const clean = new URL('/app/bienvenue', req.url);
    const paid = await checkoutAccess(checkoutId);
    const token = paid ? await signSession(paid.email, paid.customerId) : null;
    if (!paid || !token) {
      // Couldn't confirm the payment: they can still log in with their email.
      clean.searchParams.set('connexion', '1');
      return NextResponse.redirect(clean);
    }
    // Stripe sends each parent here once after checkout (the id is then
    // dropped from the URL), so this is one alert per new subscriber.
    await notifyOwner(`🎉 Nouvel essai gratuit : ${paid.name ?? paid.email}`, [
      'Une nouvelle famille vient de commencer son essai gratuit de 14 jours !',
      `Nom : ${paid.name ?? '(non indiqué)'}`,
      `Email : ${paid.email}`,
      `Téléphone : ${paid.phone ?? '(non indiqué)'}`,
      "Elle est déjà connectée à l'app. À faire : l'ajouter à ta liste de diffusion WhatsApp pour le rituel du jour (elle va peut-être t'écrire d'elle-même via le bouton « Rejoindre le rituel »).",
    ]);
    const res = NextResponse.redirect(clean);
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
    return res;
  }

  const raw = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await readSession(raw);

  // 2. Daily re-check with Stripe (demo sessions have no subscription and
  //    expire on their own, see src/lib/demo.ts).
  if (session && !isDemo(session) && Date.now() - session.checkedAt > RECHECK_AFTER_MS) {
    const access = await findAccess(session.email);
    if (access.status === 'none') {
      const url = new URL('/abonnement', req.url);
      url.searchParams.set('fin', '1');
      const res = NextResponse.redirect(url);
      res.cookies.delete(SESSION_COOKIE);
      return res;
    }
    if (access.status === 'active') {
      const token = await refreshSession(session, access.customerId);
      const res = NextResponse.next();
      if (token) res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
      return res;
    }
    // Stripe unreachable: keep the session for now.
  }

  // 3. Paywall for the paid routes.
  if (!session && isPaid(pathname)) {
    const res = paywall(req);
    if (raw) res.cookies.delete(SESSION_COOKIE); // expired or tampered
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/app/:path*', '/abidjan', '/Abidjan', '/ABIDJAN'],
};
