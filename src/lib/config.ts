/**
 * Central place for site-wide, brand + integration config.
 *
 * The NEXT_PUBLIC_* values are safe to expose to the browser (they're just
 * links). Secrets (Airtable token) live in src/lib/signups.ts and are read
 * server-side only — never import them into a client component.
 */

// Brand palette — mirrors the colours already used across the word app.
export const COLORS = {
  cream: '#FDF6EC',
  ink: '#1A1A1A',
  purple: '#5B1F8C',
  teal: '#2EC4B6',
  tealDark: '#115E59',
  tealLight: '#CCFBF1',
  amber: '#F4A340',
  red: '#E63946',
  pink: '#E6197A',
} as const;

// WhatsApp — the business number every "Rejoindre" button opens, in
// international format, digits only. NEXT_PUBLIC_WHATSAPP_NUMBER overrides it
// (handy to point staging at a test number); the default keeps the buttons
// working even when that variable isn't set on the deployment.
const DEFAULT_WHATSAPP_NUMBER = '15145528184'; // +1 514 552-8184
export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER
).replace(/[^0-9]/g, '');

// Stripe Payment Link: every "Essai gratuit" button opens it (10 $/mois,
// 14 jours gratuits). NEXT_PUBLIC_STRIPE_PAYMENT_LINK overrides it, e.g. to point
// a preview deployment at a test-mode link.
const DEFAULT_STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/7sY5kE6JzbCpcdD4xb8AE06';
export const STRIPE_PAYMENT_LINK = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || DEFAULT_STRIPE_PAYMENT_LINK;

// Scheduling — paste your Calendly OR Cal.com booking link here via
// NEXT_PUBLIC_BOOKING_URL (e.g. https://calendly.com/les-mounas/20min or
// https://cal.com/les-mounas/20min). Works with either tool.
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || '';

// Social profiles — each NEXT_PUBLIC_* variable overrides the default URL below,
// so the links always show up on /connect even when the variables aren't set.
export const SOCIAL_LINKS = [
  { key: 'instagram', label: 'Instagram', handle: '@les_mounas', url: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/les_mounas' },
  { key: 'tiktok', label: 'TikTok', handle: '@les_mounas', url: process.env.NEXT_PUBLIC_TIKTOK_URL || 'https://www.tiktok.com/@les_mounas' },
  { key: 'youtube', label: 'YouTube', handle: '@lesmounas', url: process.env.NEXT_PUBLIC_YOUTUBE_URL || 'https://www.youtube.com/@lesmounas' },
  { key: 'facebook', label: 'Facebook', handle: 'Les Mounas', url: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/profile.php?id=120218827663422' },
  { key: 'skool', label: 'Skool', handle: 'Communauté homeschool', url: process.env.NEXT_PUBLIC_SKOOL_URL || 'https://www.skool.com/homeschooling-les-mounas-6553' },
  { key: 'substack', label: 'Substack', handle: 'La lettre des parents', url: process.env.NEXT_PUBLIC_SUBSTACK_URL || 'https://lesmounas.substack.com' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'Les Mounas', url: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://ca.linkedin.com/company/lesmounas' },
].filter((s) => s.url.length > 0);

// Free trial — same Stripe link as STRIPE_PAYMENT_LINK: 14 days free, then
// 10 $ CAD / month. After checkout Stripe sends the parent to /app/bienvenue,
// already logged in.
export const TRIAL_URL = process.env.NEXT_PUBLIC_TRIAL_URL || STRIPE_PAYMENT_LINK;
export const TRIAL_DAYS = 14;
/** Money-back guarantee shown next to every trial button (Pam, Nov 2026). */
export const GUARANTEE_DAYS = 30;
export const GUARANTEE = `Satisfait ou remboursé ${GUARANTEE_DAYS} jours`;
export const MONTHLY_PRICE = '10 $';

// ── Essai sans carte, payé ensuite par Mobile Money (/mobile-money) ──
// For families who can't pay by card (mostly West and Central Africa). The
// form opens the free trial at once through the Airtable « Accès offerts »
// table, with an end date; Pam then sends the payment details on WhatsApp.
export const MOBILE_MONEY = {
  /** Same names as the « Paiement » choices in « Accès offerts ». */
  operators: ['Wave', 'Orange Money', 'MTN MoMo'],
  /** « Offre » written on the row, so these trials are easy to filter. */
  offer: 'Essai Mobile Money',
  countries: [
    "Côte d'Ivoire",
    'Sénégal',
    'Cameroun',
    'Bénin',
    'Togo',
    'Burkina Faso',
    'Mali',
    'Guinée',
    'Niger',
    'Gabon',
    'Congo',
    'RD Congo',
    'Autre pays',
  ],
} as const;
export const MOBILE_MONEY_PATH = '/mobile-money';

/** Build a wa.me link, optionally pre-filling the first message. */
export function whatsappLink(message?: string): string {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://wa.me/';
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// ── Abidjan (/abidjan, first shown at the Abidjan Week-end Expo) ──
// The launch offer: one year, paid once, for the first families who write on
// WhatsApp. Everything the page and the printed material promise lives here.
export const EXPO = {
  /** Shown at the top of the page during an event; empty both once it is over and the page stays valid. */
  event: 'Abidjan Week-end Expo' as string,
  dates: '28 et 29 novembre' as string,
  /** Places in the « Familles Fondatrices » offer. */
  places: 20,
  /** One year, paid once. */
  price: '30 000 FCFA',
  pricePerMonth: '2 500 FCFA',
  /** First words of the WhatsApp message, so the Abidjan leads are easy to spot. */
  keyword: 'MOUNAS ABIDJAN',
} as const;

/**
 * Places already taken, as a floor set by hand (NEXT_PUBLIC_EXPO_PLACES_TAKEN,
 * then redeploy). The real count comes from Airtable, one row per confirmed
 * payment (src/lib/expo-places.ts); the page shows the larger of the two and
 * never a number that isn't true: at 20 the offer reads as full.
 */
export const EXPO_PLACES_TAKEN = Math.min(
  EXPO.places,
  Math.max(0, Math.floor(Number(process.env.NEXT_PUBLIC_EXPO_PLACES_TAKEN) || 0)),
);

/** Optional card payment link for the Abidjan offer; the button only shows once it is set. */
export const EXPO_PAYMENT_LINK = process.env.NEXT_PUBLIC_EXPO_PAYMENT_LINK || '';
