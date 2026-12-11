'use client';

import { useActionState } from 'react';
import { requestAppTrial } from '@/app/android-actions';
import { initialFormState } from '@/lib/form-state';

const AGES = ['0–2 ans', '3–4 ans', '5–6 ans', '7–8 ans', '9 ans et +'] as const;
const input = 'w-full rounded-full border border-ink/20 bg-white px-5 py-3 text-lg text-ink focus:outline-none focus:ring-2 focus:ring-mpurple';

/** Free trial in the Google Play app: name + email, the app opens at once. */
export default function AppTrialForm() {
  const [state, action, pending] = useActionState(requestAppTrial, initialFormState);

  return (
    <form action={action} className="grid gap-3 text-left">
      <label htmlFor="trial-name" className="font-bold text-ink">
        Ton prénom
      </label>
      <input id="trial-name" name="name" required autoComplete="given-name" className={input} />
      <label htmlFor="trial-email" className="font-bold text-ink">
        Ton email <span className="font-semibold text-ink-soft">(pour te reconnecter)</span>
      </label>
      <input
        id="trial-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        className={input}
      />
      <label htmlFor="trial-age" className="font-bold text-ink">
        L’âge de ton enfant
      </label>
      <select id="trial-age" name="childAge" defaultValue="" className={input}>
        <option value="">Choisir…</option>
        {AGES.map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>
      <label htmlFor="trial-whatsapp" className="font-bold text-ink">
        WhatsApp <span className="font-semibold text-ink-soft">(facultatif, pour le rituel du jour)</span>
      </label>
      <input id="trial-whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+1 514 555 1234" className={input} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={pending}
        className="mt-2 flex min-h-14 w-full items-center justify-center rounded-full bg-mred px-6 text-lg font-extrabold text-cream shadow-lg disabled:opacity-60"
      >
        {pending ? 'Un instant…' : 'Commencer'}
      </button>
      {state.status !== 'idle' && (
        <p role="status" className={`text-sm font-semibold ${state.status === 'error' ? 'text-mred' : 'text-ink'}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
