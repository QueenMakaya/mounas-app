/**
 * The Google Play app (Trusted Web Activity, docs/android-google-play.md)
 * opens this same site. Google Play does not allow buttons, links or prices
 * that lead to a subscription paid outside Google Play, so inside the app:
 *
 *  - proxy.ts marks the device with ANDROID_COOKIE the first time the app
 *    opens it (start address /app?source=android, or Chrome's android-app://
 *    referrer), and sends every page outside ANDROID_ALLOWED to /app/rejoindre
 *    (free trial without a card, or log in);
 *  - the root layout copies the cookie to <html data-app="android"> before the
 *    page shows, and globals.css then hides every `.buy-only` element and
 *    shows every `.android-only` one. Pages stay static: no server check.
 *
 * In a normal browser nothing changes.
 */

export const ANDROID_COOKIE = 'mounas_android';
export const ANDROID_PACKAGE = 'school.lesmounas.app';
export const ANDROID_COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // seconds

/** Where the app lands for anything it shouldn't show (a page with prices). */
export const ANDROID_HOME = '/app/rejoindre';

/** Pages the Android app may open as they are. Everything else → ANDROID_HOME. */
const ANDROID_ALLOWED = ['/app', '/connexion', '/confidentialite', '/supprimer-mon-compte', '/api', '/.well-known'];

export function androidAllows(pathname: string): boolean {
  return ANDROID_ALLOWED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Runs before the page paints (root layout): tags <html> for the CSS. */
export const ANDROID_TAG_SCRIPT = `try{if(document.cookie.split('; ').indexOf('${ANDROID_COOKIE}=1')>-1)document.documentElement.dataset.app='android'}catch(e){}`;
