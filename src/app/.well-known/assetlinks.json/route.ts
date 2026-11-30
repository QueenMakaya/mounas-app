/*
 * Digital Asset Links: tells Android that the Les Mounas app from Google Play
 * is allowed to open this site full-screen (Trusted Web Activity), without the
 * browser's address bar. Android and Chrome fetch this exact address:
 * https://lesmounas.school/.well-known/assetlinks.json
 *
 * Nothing secret here. Two Vercel variables fill it in:
 * - ANDROID_PACKAGE_NAME: the app's id on Google Play (default below).
 * - ANDROID_SHA256_FINGERPRINTS: the SHA-256 fingerprint(s) of the signing
 *   certificate, comma-separated. Google Play signs the published app with its
 *   own key: copy the fingerprint from Play Console → Test and release → App
 *   integrity → App signing, and add the upload key's one for local test builds.
 *
 * Until the fingerprint is set the list is empty: the file is valid, and no
 * app is trusted.
 */

const ANDROID_PACKAGE_DEFAULT = 'school.lesmounas.app';

// AA:BB:… (32 pairs of hex digits), as Play Console and keytool print it.
const FINGERPRINT = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

export const dynamic = 'force-dynamic';

export function GET() {
  const packageName = process.env.ANDROID_PACKAGE_NAME?.trim() || ANDROID_PACKAGE_DEFAULT;
  const fingerprints = (process.env.ANDROID_SHA256_FINGERPRINTS ?? '')
    .split(',')
    .map((f) => f.trim().toUpperCase())
    .filter((f) => FINGERPRINT.test(f));

  const links = fingerprints.length
    ? [
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: { namespace: 'android_app', package_name: packageName, sha256_cert_fingerprints: fingerprints },
        },
      ]
    : [];

  return Response.json(links, { headers: { 'Cache-Control': 'public, max-age=300' } });
}
