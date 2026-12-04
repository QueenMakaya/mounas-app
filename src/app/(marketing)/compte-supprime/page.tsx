import type { Metadata } from 'next';
import Link from 'next/link';
import ClearDevice from '@/components/account/ClearDevice';

export const metadata: Metadata = {
  title: 'Compte supprimé | Les Mounas',
  robots: { index: false },
};

/** Where « Supprimer mon compte » lands (src/app/auth-actions.ts deleteAccount). */
export default function CompteSupprimePage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-20 text-center font-body">
      <ClearDevice />
      <h1 className="font-display text-3xl font-bold text-ink">Ton compte est supprimé</h1>
      <p className="mt-3 leading-relaxed text-ink">
        Les progrès de tes enfants, leurs prénoms et l’historique de vos activités sont effacés. Merci d’avoir appris avec Les Mounas.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        Les traces de paiement sont conservées le temps que la loi demande. Détails dans notre{' '}
        <Link href="/confidentialite" className="font-bold underline underline-offset-4">
          politique de confidentialité
        </Link>
        .
      </p>
      <Link href="/" className="mt-8 flex min-h-12 items-center rounded-full bg-ink px-6 font-extrabold text-cream">
        Retour à l’accueil
      </Link>
    </main>
  );
}
