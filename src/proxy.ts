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
import { ANDROID_COOKIE, ANDROID_COOKIE_MAX_AGE, ANDROID_HOME, ANDROID_PACKAGE, androidAllows } from '@/lib/android';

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
 *
 * In the Google Play app (src/lib/android.ts) the paywall is /app/rejoindre,
 * and pages with prices or subscribe buttons are never shown.
 */

const PAID_PREFIXES = ['/app/select', '/app/dictee', '/app/progres', '/app/compte', '/app/missions', '/app/calcul', '/app/echecs', '/app/lire'];

function isPaid(pathname: string): boolean {
  return PAID_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function paywall(req: NextRequest, android: boolean): NextResponse {
  const url = new URL(android ? ANDROID_HOME : '/abonnement', req.url);
  url.searchParams.set('next', req.nextUrl.pathname + req.nextUrl.search);
  return NextResponse.redirect(url);
}

/** Opened by the Google Play app: its start address, or Chrome's referrer for it. */
function openedByAndroidApp(req: NextRequest): boolean {
  if (req.nextUrl.searchParams.get('source') === 'android') return true;
  return (req.headers.get('referer') ?? '').startsWith(`android-app://${ANDROID_PACKAGE}`);
}

function markAndroid(res: NextResponse): NextResponse {
  // Readable by the page script (not httpOnly): it only hides buy buttons.
  res.cookies.set(ANDROID_COOKIE, '1', { path: '/', maxAge: ANDROID_COOKIE_MAX_AGE, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
  return res;
}

export async function proxy(req: NextRequest) {
  const firstOpen = openedByAndroidApp(req) && req.cookies.get(ANDROID_COOKIE)?.value !== '1';
  const res = await route(req, firstOpen || req.cookies.get(ANDROID_COOKIE)?.value === '1');
  return firstOpen ? markAndroid(res) : res;
}

async function route(req: NextRequest, android: boolean): Promise<NextResponse> {
  const { pathname, searchParams } = req.nextUrl;

  // Google Play app: no page with prices. /commencer (the questionnaire)
  // only for a logged-in family, where it adds a child and sells nothing.
  if (android && !androidAllows(pathname)) {
    const member = pathname === '/commencer' && (await readSession(req.cookies.get(SESSION_COOKIE)?.value));
    if (!member || isDemo(member)) {
      const url = new URL(ANDROID_HOME, req.url);
      for (const key of ['next', 'fin']) {
        const value = searchParams.get(key);
        if (value) url.searchParams.set(key, value);
      }
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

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
      const url = new URL(android ? ANDROID_HOME : '/abonnement', req.url);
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
    const res = paywall(req, android);
    if (raw) res.cookies.delete(SESSION_COOKIE); // expired or tampered
    return res;
  }

  return NextResponse.next();
}

// Every page (the Google Play app must be kept off pages with prices), not
// Next's own files nor files with an extension (images, manifest…).
export const config = {
  matcher: ['/((?!_next/|.*\\..*).*)'],
};
