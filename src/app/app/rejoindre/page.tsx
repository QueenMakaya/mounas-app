import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import AppTrialForm from '@/components/android/AppTrialForm';
import { getSession } from '@/lib/auth';
import { TRIAL_DAYS } from '@/lib/config';
import { isDemo } from '@/lib/demo';
import { safeNext } from '@/lib/session';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Bienvenue | Les Mounas',
  robots: { index: false },
};

/**
 * The Google Play app's door (src/lib/android.ts): a free trial without a card,
 * or log in. No price and no subscribe button here: Google Play only allows
 * those through its own billing, so the subscription is offered outside the app.
 */
export default async function RejoindrePage({ searchParams }: { searchParams: Promise<{ next?: string; fin?: string }> }) {
  const { next: rawNext, fin } = await searchParams;
  const next = safeNext(rawNext);
  const session = await getSession();
  if (session && !isDemo(session)) redirect(next);

  return (
    <main className="flex-1 bg-cream font-body">
      <div className="mx-auto max-w-md px-4 pb-16 pt-8 text-center sm:pt-12">
        {fin ? (
          <p role="status" className="mb-6 rounded-2xl bg-white px-5 py-4 font-semibold text-ink ring-1 ring-ink/10">
            L’accès de ta famille est terminé. Si ton compte est de nouveau actif, connecte-toi plus bas.
          </p>
        ) : null}
        <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">Apprendre à lire, 10 minutes par jour</h1>
        <p className="mt-3 text-ink-soft">
          Un mot par jour avec la culture afro, la dictée, le calcul, les missions et les échecs de Mounaville.
        </p>

        {!fin && (
          <section aria-labelledby="essai" className="mt-8 rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ink/5">
            <h2 id="essai" className="font-display text-2xl font-bold text-ink">
              Essai gratuit, {TRIAL_DAYS} jours
            </h2>
            <p className="mt-1 text-sm text-ink-soft">Sans carte. Toute l’app s’ouvre tout de suite.</p>
            <div className="mt-5">
              <AppTrialForm />
            </div>
          </section>
        )}

        <div className="mt-8 grid gap-3">
          <Link
            href={`/connexion?next=${encodeURIComponent(next)}`}
            className="flex min-h-14 items-center justify-center rounded-full bg-mpurple px-6 text-lg font-extrabold text-cream shadow-lg"
          >
            J’ai déjà un compte : me connecter
          </Link>
          <Link href="/app" className="font-bold text-mpurple underline underline-offset-4">
            Voir le mot du jour (gratuit)
          </Link>
        </div>

        <p className="mt-10 text-xs text-ink-soft">
          <Link href="/confidentialite" className="underline underline-offset-4">
            Confidentialité
          </Link>
        </p>
      </div>
    </main>
  );
}
