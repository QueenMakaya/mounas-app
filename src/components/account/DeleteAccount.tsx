'use client';

import { useActionState, useState } from 'react';
import { requestAccountDeletion } from '@/app/android-actions';
import { initialFormState } from '@/lib/form-state';

/**
 * Asks Pam to delete the account and its data (required by Google Play, in
 * the app and on the web: /supprimer-mon-compte). `email` is the logged-in
 * account; without it the form asks for the address.
 */
export default function DeleteAccount({ email, startOpen = false }: { email?: string; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const [state, action, pending] = useActionState(requestAccountDeletion, initialFormState);

  if (state.status === 'success') {
    return (
      <p role="status" className="rounded-2xl bg-white px-5 py-4 text-left font-semibold text-ink ring-1 ring-ink/10">
        {state.message}
      </p>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-bold text-ink-soft underline underline-offset-4">
        Supprimer mon compte
      </button>
    );
  }

  return (
    <form action={action} className="grid gap-3 rounded-3xl bg-white p-5 text-left ring-1 ring-ink/10">
      <p className="font-extrabold text-ink">Supprimer mon compte</p>
      <p className="text-sm text-ink-soft">
        On supprime le compte{email ? <> <strong className="text-ink">{email}</strong></> : ''}, les progrès des enfants et
        les données liées, sous 30 jours. L’abonnement en cours, s’il y en a un, est arrêté. On t’écrit quand c’est fait.
      </p>
      {!email && (
        <>
          <label htmlFor="delete-email" className="text-sm font-bold text-ink">
            L’adresse email du compte
          </label>
          <input
            id="delete-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            className="w-full rounded-full border border-ink/20 bg-white px-5 py-3 text-lg"
          />
        </>
      )}
      <label htmlFor="delete-reason" className="text-sm font-bold text-ink">
        Une raison ? (facultatif)
      </label>
      <textarea id="delete-reason" name="reason" rows={2} maxLength={500} className="w-full rounded-2xl border border-ink/20 px-4 py-3" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={pending}
        className="flex min-h-12 w-full items-center justify-center rounded-full bg-mred px-6 font-extrabold text-cream disabled:opacity-60"
      >
        {pending ? 'Un instant…' : 'Demander la suppression'}
      </button>
      {state.status === 'error' && (
        <p role="alert" className="text-sm font-semibold text-mred">
          {state.message}
        </p>
      )}
    </form>
  );
}
