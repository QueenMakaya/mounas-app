'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { deleteAccount, openBillingPortal } from '@/app/auth-actions';
import { DELETE_IDLE } from '@/lib/delete-state';

/*
 * « Supprimer mon compte », at the bottom of Mon compte. Closed by default;
 * once opened it says exactly what goes and what stays, and asks for the
 * word SUPPRIMER: no child (and no hurried thumb) deletes a family's
 * progress by accident.
 */
export default function DeleteAccount() {
  const [state, action, pending] = useActionState(deleteAccount, DELETE_IDLE);

  return (
    <details className="mt-10 rounded-[28px] bg-white p-5 ring-1 ring-ink/10">
      <summary className="cursor-pointer font-extrabold text-ink">Supprimer mon compte</summary>
      <div className="mt-4 text-sm leading-relaxed text-ink">
        <p>
          <strong>Ce qui est effacé, tout de suite et pour de bon :</strong> les progrès de chaque enfant (mots, calcul, missions), les
          prénoms et les animaux des enfants, et l’historique de ce que vous avez fait dans l’app. Sur cet appareil aussi.
        </p>
        <p className="mt-2">
          <strong>Ce qui est gardé :</strong> les traces de paiement, le temps que la loi demande (chez Stripe, ou dans notre registre pour
          un paiement Mobile Money). Si tu reçois notre lettre, tu peux t’en désinscrire à part.
        </p>
        <p className="mt-2">
          Tu n’auras plus accès à l’app avec ce compte. Détails dans notre{' '}
          <Link href="/confidentialite" className="font-bold text-mpurple underline underline-offset-4">
            politique de confidentialité
          </Link>
          .
        </p>

        {state.status === 'subscription' ? (
          <div role="alert" className="mt-4 rounded-2xl bg-[#FFF1E0] p-4">
            <p className="font-bold text-morange-ink">
              Ton abonnement est encore actif et se renouvelle. Résilie-le d’abord, pour ne plus être prélevé·e, puis reviens supprimer ton compte.
            </p>
            <form action={openBillingPortal} className="mt-3">
              <button type="submit" className="min-h-12 w-full rounded-full bg-mpurple px-5 font-extrabold text-cream">
                Gérer mon abonnement
              </button>
            </form>
          </div>
        ) : (
          <form action={action} className="mt-4">
            <label htmlFor="confirmation" className="block font-extrabold">
              Pour confirmer, écris SUPPRIMER
            </label>
            <input
              id="confirmation"
              name="confirmation"
              autoComplete="off"
              autoCapitalize="characters"
              required
              className="mt-1 h-12 w-full rounded-2xl bg-cream px-4 font-display text-lg text-ink ring-1 ring-ink/15 focus:outline-none focus:ring-2 focus:ring-mred"
            />
            {state.status === 'error' && (
              <p role="alert" className="mt-2 font-bold text-mred">
                {state.message}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="mt-3 min-h-12 w-full rounded-full bg-mred px-5 font-extrabold text-cream disabled:opacity-60"
            >
              {pending ? 'Suppression…' : 'Supprimer définitivement mon compte'}
            </button>
          </form>
        )}
      </div>
    </details>
  );
}
