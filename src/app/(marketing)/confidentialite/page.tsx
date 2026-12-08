import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de confidentialité | Les Mounas',
  description: 'Ce que Les Mounas enregistre, pourquoi, et comment le supprimer.',
};

const UPDATED = '8 décembre 2026';

/*
 * Written from the table in docs/android-google-play.md (part 5), itself read
 * from the code. Keep both in step when the app starts storing something new.
 */
export default function ConfidentialitePage() {
  return (
    <main className="px-4 pb-20 pt-12 font-body sm:px-6 sm:pt-16">
      <article className="mx-auto max-w-2xl text-ink [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Politique de confidentialité</h1>
        <p className="text-sm text-ink-soft">Mise à jour le {UPDATED}.</p>
        <p>
          Les Mounas (le site lesmounas.school et l’app Les Mounas sur Google Play) aide les enfants à apprendre à lire, écrire et
          compter en français. On enregistre le moins possible, on ne vend rien, et il n’y a aucune publicité.
        </p>

        <h2>Ce qu’on enregistre</h2>
        <ul>
          <li>
            <strong>L’adresse email du parent</strong>, et son prénom s’il le donne : pour ouvrir le compte, envoyer le code de
            connexion et gérer l’abonnement. Le numéro WhatsApp, seulement si le parent le donne, pour le rituel du jour.
          </li>
          <li>
            <strong>Les progrès de l’enfant</strong> (mots faits, mots lus seul, missions, niveau de calcul, jours d’activité) :
            rattachés au compte du parent, pour les retrouver d’un appareil à l’autre. Le prénom de l’enfant (ou un surnom), quand
            la famille en a plusieurs, est enregistré avec ses progrès pour savoir qui joue.
          </li>
          <li>
            <strong>Ce que l’enfant crée</strong> (sa phrase, ses dessins, son écriture) : seulement sur l’appareil, jamais envoyé.
          </li>
          <li>
            <strong>La mesure d’audience</strong> : quelles pages sont vues, sans cookie publicitaire et sans profil (Vercel
            Analytics). Pour la démo et le questionnaire : l’âge choisi, le type d’appareil, le pays et la page d’arrivée, sans
            email ni adresse IP.
          </li>
          <li>
            <strong>Le paiement</strong> : traité par Stripe (ou par Mobile Money). Nous ne voyons jamais le numéro de carte.
          </li>
        </ul>
        <p>
          L’app n’utilise ni le micro, ni la caméra, ni la localisation précise, ni les contacts, ni d’identifiant publicitaire.
        </p>

        <h2>Avec qui</h2>
        <p>
          Personne n’achète nos données. Des prestataires les traitent pour nous, seulement pour faire marcher le service : Vercel
          (hébergement, mesure d’audience), Airtable (comptes et progrès), Stripe (paiement), Resend (envoi des emails). Les données
          circulent chiffrées (HTTPS).
        </p>

        <h2>Combien de temps</h2>
        <p>
          Tant que le compte existe. À la suppression du compte, tout est effacé sous 30 jours, sauf les factures, gardées le temps
          exigé par la loi.
        </p>

        <h2>Tes droits</h2>
        <p>
          Tu peux demander à voir, corriger ou supprimer tes données. Pour supprimer ton compte : dans l’app, Mon compte, puis
          « Supprimer mon compte », ou sur la page{' '}
          <Link href="/supprimer-mon-compte" className="font-bold text-mpurple underline underline-offset-4">
            Supprimer mon compte
          </Link>
          . Pour toute question : <a href="mailto:contact@lesmounas.school" className="font-bold text-mpurple underline underline-offset-4">contact@lesmounas.school</a>.
        </p>

        <h2>Les enfants</h2>
        <p>
          Le compte est toujours celui du parent. L’enfant utilise l’app avec lui ou en mode enfant ; il n’a ni compte, ni
          messagerie, ni échange avec d’autres personnes.
        </p>
      </article>
    </main>
  );
}
