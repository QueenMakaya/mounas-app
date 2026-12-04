'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { after } from 'next/server';
import { EXPO, MOBILE_MONEY } from '@/lib/config';
import { firstWordFor } from '@/lib/first-word';
import { LEVELS } from '@/lib/levels';
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '@/lib/session';
import { notifyOwner, sendMobileMoneyWelcome } from '@/lib/email';
import { markWelcomed } from '@/lib/email-campaign';
import type { MobileMoneyState } from '@/lib/form-state';
import { funnelRow, logFunnel } from '@/lib/funnel-log';
import { frenchDate, openMobileMoneyTrial } from '@/lib/mobile-money';
import { findAccess } from '@/lib/subscription';

// NOTE: this file is 'use server': it may only export async functions.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v: FormDataEntryValue | null, max = 120) => String(v ?? '').trim().slice(0, max);

/**
 * Logs in the family whose trial was just opened (same session as after the
 * email code) and says where to go: a first word at the child's level, else
 * the app's home. Null if the session can't be made: the success message and
 * the welcome email (log in with the code) still work.
 */
async function openApp(email: string, rawLevel: string, rawThemes: string): Promise<string | null> {
  const access = await findAccess(email);
  if (access.status !== 'active') return null;
  const session = await signSession(email, access.customerId);
  if (!session) return null;
  (await cookies()).set(SESSION_COOKIE, session, sessionCookieOptions);

  const level = LEVELS.some((l) => l.value === rawLevel) ? rawLevel : null;
  const themes = rawThemes
    .split('|')
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 30);
  const wordId = level ? await firstWordFor(level, themes) : null;
  return wordId ? `/app/activity?id=${encodeURIComponent(wordId)}` : '/app';
}

/** Free trial without a card, paid afterwards by Mobile Money (/mobile-money). */
export async function requestMobileMoneyTrial(_prev: MobileMoneyState, formData: FormData): Promise<MobileMoneyState> {
  // Hidden field only robots fill in: pretend it worked, store nothing.
  if (clean(formData.get('website'))) return { status: 'success', message: 'Merci !' };

  const name = clean(formData.get('name'), 80);
  const email = clean(formData.get('email'), 200).toLowerCase();
  const whatsappRaw = clean(formData.get('whatsapp'), 40);
  const country = clean(formData.get('country'), 40);
  const operatorRaw = clean(formData.get('operator'), 40);
  const childAge = clean(formData.get('childAge'), 40);
  const source = clean(formData.get('source'), 200);
  const pageRaw = clean(formData.get('page'), 40);
  const page = pageRaw === '/abidjan' || pageRaw === '/commencer' ? pageRaw : '/mobile-money';
  // « vous » on /abidjan (trade-show parents), « tu » on the rest of the site.
  const vous = formData.get('formal') === '1';
  const say = (tu: string, v: string) => (vous ? v : tu);

  if (!name) return { status: 'error', message: say('Indique ton prénom et ton nom.', 'Indiquez votre prénom et votre nom.') };
  if (!EMAIL_RE.test(email)) {
    return {
      status: 'error',
      message: say(
        'Oups, cette adresse email ne semble pas valide. C’est avec elle que tu te connecteras.',
        'Cette adresse email ne semble pas valide. C’est avec elle que vous vous connecterez.',
      ),
    };
  }
  const digits = whatsappRaw.replace(/[^0-9]/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return {
      status: 'error',
      message: say(
        'Indique ton numéro WhatsApp avec l’indicatif du pays (ex. +225 07 00 00 00 00).',
        'Indiquez votre numéro WhatsApp avec l’indicatif du pays (ex. +225 07 00 00 00 00).',
      ),
    };
  }
  const whatsapp = `+${digits}`;
  const operator = (MOBILE_MONEY.operators as readonly string[]).includes(operatorRaw) ? operatorRaw : MOBILE_MONEY.operators[0];
  const countryOk = (MOBILE_MONEY.countries as readonly string[]).includes(country) ? country : 'Autre pays';

  // Already a subscriber, or already an open access: just log in.
  const access = await findAccess(email);
  if (access.status === 'active') {
    return {
      status: 'success',
      message: say('Tu as déjà accès à toute l’app : connecte-toi avec cette adresse.', 'Vous avez déjà accès à toute l’app : connectez-vous avec cette adresse.'),
      email,
    };
  }

  const result = await openMobileMoneyTrial({ email, name, whatsapp, country: countryOk, operator, childAge, page });

  if (!result.ok) {
    if (result.error === 'already_used') {
      return {
        status: 'error',
        message: say(
          'Un essai a déjà été ouvert avec cette adresse. Écris-nous sur WhatsApp et on regarde ensemble comment continuer. 💬',
          'Un essai a déjà été ouvert avec cette adresse. Écrivez-nous sur WhatsApp et nous regardons ensemble comment continuer. 💬',
        ),
      };
    }
    return {
      status: 'error',
      message: say(
        'Un problème est survenu de notre côté. Réessaie dans un instant, ou écris-nous sur WhatsApp.',
        'Un problème est survenu de notre côté. Réessayez dans un instant, ou écrivez-nous sur WhatsApp.',
      ),
    };
  }

  const until = frenchDate(result.until);
  const h = await headers();
  const row = funnelRow(
    { event: 'mobile', page, source },
    h.get('user-agent') ?? '',
    h.get('x-vercel-ip-country') ?? '',
  );

  const sent = await sendMobileMoneyWelcome(email, { name: name.split(/\s+/)[0], until, operator, vous });

  after(async () => {
    // Its welcome is this email: the daily email run must not send a second one.
    if (sent.ok && result.recordId) await markWelcomed(result.recordId);
    if (row) await logFunnel(row);
    const firstName = name.split(/\s+/)[0];
    const reply = `https://wa.me/${digits}?text=${encodeURIComponent(
      `Bonjour ${firstName} ! C'est Pam, des Mounas 🌱 Ton essai gratuit est ouvert jusqu'au ${until}. Est-ce que la connexion a marché ?`,
    )}`;
    await notifyOwner(`📱 Nouvel essai Mobile Money : ${name} (${countryOk})`, [
      `${name} vient d'ouvrir un essai gratuit sans carte (depuis ${page}). Son accès est ouvert tout de suite, jusqu'au ${until} inclus.`,
      `Email : ${email}`,
      `WhatsApp : ${whatsapp} (écrire : ${reply})`,
      `Pays : ${countryOk} · Paiement souhaité : ${operator}${childAge ? ` · Enfant : ${childAge}` : ''}`,
      sent.ok ? "L'email d'accueil (comment se connecter) lui a été envoyé." : "⚠️ L'email d'accueil n'est PAS parti : envoie-lui le lien de connexion sur WhatsApp.",
      `Offre annoncée : ${EXPO.price} pour un an, à payer après l'essai.`,
      `À faire avant le ${until} : lui envoyer sur WhatsApp les détails de paiement ${operator} (${EXPO.price}). Paiement reçu → dans Airtable « Accès offerts », repousser « Expire le » d'un an, mettre « Offre » sur « Famille Fondatrice Abidjan » si c'est une place de l'offre, et remplir « Référence paiement ». Sans paiement, l'accès se ferme tout seul.`,
    ]);
  });

  // From the end of /commencer: the app opens at once, logged in for the
  // trial, on a first word at the child's level. Only for a trial opened just
  // now: an address that already had access above still goes through the code.
  if (formData.get('open') === '1') {
    const opened = await openApp(email, clean(formData.get('level'), 4), clean(formData.get('themes'), 600));
    if (opened) redirect(opened);
  }

  return {
    status: 'success',
    message: sent.ok
      ? say(
          `C’est ouvert ! Ton essai gratuit dure jusqu’au ${until}. On vient de t’envoyer un email pour te connecter.`,
          `C’est ouvert ! Votre essai gratuit dure jusqu’au ${until}. Nous venons de vous envoyer un email pour vous connecter.`,
        )
      : say(
          `C’est ouvert ! Ton essai gratuit dure jusqu’au ${until}. Connecte-toi avec ton adresse email.`,
          `C’est ouvert ! Votre essai gratuit dure jusqu’au ${until}. Connectez-vous avec votre adresse email.`,
        ),
    email,
    until,
  };
}

