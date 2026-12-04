import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { COLORS } from '@/lib/config';
import { optOut } from '@/lib/email-campaign';
import { checkUnsubscribeToken } from '@/lib/lifecycle-emails';

export const metadata: Metadata = {
  title: 'Se désabonner | Les Mounas',
  robots: { index: false },
};

/**
 * /desabonner?e=…&t=…: the link at the bottom of every automatic email
 * (src/lib/lifecycle-emails.ts). Opening the link changes nothing (mail
 * scanners open links); the button does: it ticks « Pas d'emails » in Airtable.
 */

async function unsubscribe(formData: FormData) {
  'use server';
  const email = String(formData.get('e') ?? '').trim().toLowerCase();
  const token = String(formData.get('t') ?? '');
  if (!email || !(await checkUnsubscribeToken(email, token))) redirect('/desabonner?etat=lien');
  const ok = await optOut(email);
  redirect(ok ? '/desabonner?etat=ok' : '/desabonner?etat=erreur');
}

export default async function DesabonnerPage({
  searchParams,
}: {
  searchParams: Promise<{ e?: string; t?: string; etat?: string }>;
}) {
  const { e = '', t = '', etat } = await searchParams;
  const valid = etat ? false : Boolean(e) && (await checkUnsubscribeToken(e, t));

  let message: string;
  if (etat === 'ok') message = "C'est fait : tu ne recevras plus nos emails automatiques. Ton accès à l'app ne change pas. 💜";
  else if (etat === 'erreur') message = 'Un problème est survenu. Réessaie dans un instant, ou réponds simplement à notre email.';
  else if (!valid) message = "Ce lien n'est pas valide. Réponds simplement à notre email et on s'en occupe.";
  else message = `Tu ne veux plus recevoir les emails automatiques des Mounas à l'adresse ${e.trim().toLowerCase()} ?`;

  return (
    <main className="px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-xl text-center">
        <h1
          className="text-4xl font-bold leading-tight sm:text-5xl"
          style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
        >
          Se désabonner
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg" style={{ color: 'rgba(26,26,26,0.75)' }}>
          {message}
        </p>
        {valid && (
          <form action={unsubscribe} className="mt-8">
            <input type="hidden" name="e" value={e} />
            <input type="hidden" name="t" value={t} />
            <button
              type="submit"
              className="rounded-full px-6 py-3 text-lg font-bold shadow-md"
              style={{ backgroundColor: COLORS.purple, color: COLORS.cream }}
            >
              Me désabonner
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
