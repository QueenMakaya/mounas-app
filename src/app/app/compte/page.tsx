import type { Metadata } from 'next';
import { endDemo, logout, openBillingPortal } from '@/app/auth-actions';
import { requireSession } from '@/lib/auth';
import { STRIPE_PAYMENT_LINK } from '@/lib/config';
import { isDemo } from '@/lib/demo';
import ChildrenManager from '@/components/account/ChildrenManager';
import DeleteAccount from '@/components/account/DeleteAccount';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Mon compte | Les Mounas',
  robots: { index: false },
};

export default async function ComptePage({ searchParams }: { searchParams: Promise<{ portail?: string }> }) {
  const session = await requireSession('/app/compte');
  const { portail } = await searchParams;

  if (isDemo(session)) {
    return (
      <main className="flex-1 bg-cream font-body">
        <div className="mx-auto max-w-xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <h1 className="font-display text-3xl font-bold text-ink">Mode démo</h1>
          <p className="mt-2 text-ink-soft">
            Tu découvres l&apos;app sans compte. Les progrès restent sur cet appareil et ne sont pas enregistrés.
          </p>
          <div className="mt-8 grid gap-3">
            <a
              href={STRIPE_PAYMENT_LINK}
              className="flex min-h-14 w-full items-center justify-center rounded-full bg-mred px-6 text-lg font-extrabold text-cream shadow-lg hover:bg-mred-dark"
            >
              Commencer l&apos;essai gratuit
            </a>
            <form action={endDemo} className="mt-4">
              <button
                type="submit"
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 font-extrabold text-ink ring-1 ring-ink/10 hover:bg-sand"
              >
                Quitter la démo
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-cream font-body">
      <div className="mx-auto max-w-xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
        <h1 className="font-display text-3xl font-bold text-ink">Mon compte</h1>
        <p className="mt-2 text-ink-soft">
          Connecté·e avec <strong className="text-ink">{session.email}</strong>
        </p>

        {portail && (
          <p role="status" className="mt-5 rounded-2xl bg-white px-5 py-4 font-semibold text-mred">
            L&apos;espace abonnement n&apos;est pas disponible pour le moment. Réessaie dans un instant.
          </p>
        )}

        <ChildrenManager />

        <div className="mt-8 grid gap-3">
          <form action={openBillingPortal}>
            <button
              type="submit"
              className="flex min-h-14 w-full items-center justify-center rounded-full bg-mpurple px-6 text-lg font-extrabold text-cream shadow-lg"
            >
              Gérer mon abonnement
            </button>
          </form>
          <p className="text-center text-sm text-ink-soft">Changer de carte, voir tes factures ou résilier.</p>
          <form action={logout} className="mt-4">
            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 font-extrabold text-ink ring-1 ring-ink/10 hover:bg-sand"
            >
              Se déconnecter
            </button>
          </form>
        </div>

        <DeleteAccount />
        <p className="mt-6 text-center text-sm">
          <Link href="/confidentialite" className="font-bold text-ink-soft underline underline-offset-4">
            Politique de confidentialité
          </Link>
        </p>
      </div>
    </main>
  );
}
