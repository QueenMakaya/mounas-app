import type { Metadata } from 'next';
import DeleteAccount from '@/components/account/DeleteAccount';

export const metadata: Metadata = {
  title: 'Supprimer mon compte | Les Mounas',
  description: 'Demander la suppression de ton compte Les Mounas et de ses données.',
};

/** Account deletion from the web, without logging in (required by Google Play). */
export default function SupprimerMonComptePage() {
  return (
    <main className="px-4 pb-20 pt-12 font-body sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-md">
        <h1 className="text-center font-display text-3xl font-bold text-ink sm:text-4xl">Supprimer mon compte</h1>
        <p className="mt-4 text-center text-ink-soft">
          Indique l’adresse email de ton compte Les Mounas. On vérifie avec toi que c’est bien ton adresse, puis on supprime le
          compte et ses données sous 30 jours. Tu peux aussi le faire dans l’app : Mon compte, puis « Supprimer mon compte ».
        </p>
        <div className="mt-8">
          <DeleteAccount startOpen />
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Ce qui est supprimé : l’adresse email, les progrès des enfants, l’accès à l’app et le compte de paiement. Les factures
          déjà émises sont gardées le temps exigé par la loi.
        </p>
      </div>
    </main>
  );
}
