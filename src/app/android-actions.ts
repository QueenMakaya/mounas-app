'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { after } from 'next/server';
import { notifyOwner } from '@/lib/email';
import type { FormState } from '@/lib/form-state';
import { frenchDate, openAppTrial } from '@/lib/mobile-money';
import { readSession, SESSION_COOKIE, sessionCookieOptions, signSession } from '@/lib/session';
import { findAccess } from '@/lib/subscription';
import { isDemo } from '@/lib/demo';

// NOTE: this file is 'use server': it may only export async functions.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v: FormDataEntryValue | null, max = 120) => String(v ?? '').trim().slice(0, max);

/**
 * /app/rejoindre (Google Play app): opens a free trial without a card and logs
 * the family in at once. Nothing is sold here; Pam follows up outside the app.
 */
export async function requestAppTrial(_prev: FormState, formData: FormData): Promise<FormState> {
  if (clean(formData.get('website'))) return { status: 'success', message: 'Merci !' };

  const name = clean(formData.get('name'), 80);
  const email = clean(formData.get('email'), 200).toLowerCase();
  const childAge = clean(formData.get('childAge'), 40);
  const digits = clean(formData.get('whatsapp'), 40).replace(/[^0-9]/g, '');

  if (!name) return { status: 'error', message: 'Indique ton prénom.' };
  if (!EMAIL_RE.test(email)) {
    return { status: 'error', message: 'Cette adresse email ne semble pas valide. C’est avec elle que tu te connecteras.' };
  }
  if (digits && (digits.length < 8 || digits.length > 15)) {
    return { status: 'error', message: 'Le numéro WhatsApp doit avoir l’indicatif du pays (ex. +1 514 555 1234), ou laisse-le vide.' };
  }
  const whatsapp = digits ? `+${digits}` : '';

  const access = await findAccess(email);
  if (access.status === 'active') {
    return { status: 'error', message: 'Tu as déjà un compte avec cette adresse : connecte-toi plus bas.' };
  }

  const result = await openAppTrial({ email, name, whatsapp, childAge });
  if (!result.ok) {
    return {
      status: 'error',
      message:
        result.error === 'already_used'
          ? 'Un essai a déjà été ouvert avec cette adresse : connecte-toi plus bas.'
          : 'Un problème est survenu de notre côté. Réessaie dans un instant.',
    };
  }

  const until = frenchDate(result.until);
  const country = (await headers()).get('x-vercel-ip-country') ?? '';
  after(() =>
    notifyOwner(`📲 Nouvel essai depuis l'app Android : ${name}`, [
      `${name} vient d'ouvrir un essai gratuit dans l'app Google Play, jusqu'au ${until} inclus.`,
      `Email : ${email}`,
      `WhatsApp : ${whatsapp || '(non indiqué)'}${country ? ` · Pays (estimé) : ${country}` : ''}${childAge ? ` · Enfant : ${childAge}` : ''}`,
      "À faire avant la fin de l'essai : lui écrire EN DEHORS de l'app (email ou WhatsApp) pour l'abonnement (carte sur le site, ou Mobile Money). Règle Google Play : on ne parle ni de prix ni de paiement dans l'app.",
    ]),
  );

  const fresh = await findAccess(email);
  const token = fresh.status === 'active' ? await signSession(email, fresh.customerId) : null;
  if (token) {
    (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
    redirect('/app');
  }
  return { status: 'success', message: `C’est ouvert jusqu’au ${until} ! Connecte-toi avec ton adresse email.` };
}

/**
 * « Supprimer mon compte » (Mon compte, and /supprimer-mon-compte for
 * Google Play): tells Pam, who deletes the account and its data within 30
 * days. Logged in: that account, and the session ends. Otherwise: the email
 * typed in the form (Pam checks it before deleting anything).
 */
export async function requestAccountDeletion(_prev: FormState, formData: FormData): Promise<FormState> {
  if (clean(formData.get('website'))) return { status: 'success', message: 'Merci !' };

  const store = await cookies();
  const session = await readSession(store.get(SESSION_COOKIE)?.value);
  const loggedIn = session && !isDemo(session) ? session.email : null;
  const email = loggedIn ?? clean(formData.get('email'), 200).toLowerCase();
  if (!EMAIL_RE.test(email)) return { status: 'error', message: 'Indique l’adresse email de ton compte.' };
  const reason = clean(formData.get('reason'), 500);

  await notifyOwner(`🗑️ Demande de suppression de compte : ${email}`, [
    `Demande de suppression du compte ${email}${loggedIn ? ' (envoyée depuis Mon compte, connecté·e)' : " (envoyée depuis la page publique : vérifier avec la personne que c'est bien son adresse)"}.`,
    reason ? `Raison donnée : ${reason}` : 'Pas de raison donnée.',
    "À faire sous 30 jours : arrêter l'abonnement Stripe s'il y en a un, supprimer le client Stripe, la ligne Familles (et ses Enfants) et la ligne « Accès offerts » dans Airtable, puis répondre à la personne par email.",
  ]);

  if (loggedIn) store.delete(SESSION_COOKIE);
  return {
    status: 'success',
    message: `C’est noté. Le compte ${email} et ses données seront supprimés sous 30 jours, et on t’écrira quand c’est fait.`,
  };
}
