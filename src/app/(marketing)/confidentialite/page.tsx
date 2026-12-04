import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de confidentialité | Les Mounas',
  description:
    'Ce que Les Mounas enregistre sur ta famille, pourquoi, où c’est gardé, et comment tout effacer. Pas de publicité, pas de revente, pas de micro.',
};

/*
 * /confidentialite: what the site and the app really record, written from the
 * code (src/lib/family-progress.ts, subscription.ts, mobile-money.ts,
 * signups.ts, funnel-log.ts, demo-log.ts). When one of those changes what is
 * collected, this page changes with it, and so does UPDATED.
 */

const UPDATED = '4 décembre 2026';
const CONTACT = 'contact@lesmounas.school';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-10 scroll-mt-24">
      <h2 id={`${id}-title`} className="font-display text-2xl font-bold text-ink">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-ink/10">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-b border-ink/10 px-4 py-3 font-extrabold text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="align-top">
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="border-b border-ink/5 px-4 py-3 font-bold text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="border-b border-ink/5 px-4 py-3 text-ink">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-10 font-body sm:px-6 sm:pt-14">
      <h1 className="font-display text-4xl font-bold leading-tight text-ink">Politique de confidentialité</h1>
      <p className="mt-2 text-sm font-bold text-ink-soft">Mise à jour le {UPDATED}</p>

      <div className="mt-6 rounded-[28px] bg-white p-5 ring-1 ring-ink/10">
        <h2 className="font-display text-xl font-bold text-ink">En bref</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink">
          <li>Le compte est celui du parent. Un enfant ne crée jamais de compte et ne donne jamais d’adresse.</li>
          <li>Nous gardons l’email du parent, le prénom des enfants s’il est donné, et leurs progrès dans l’app.</li>
          <li>Pas de publicité, pas de revente de données, pas de micro, pas de caméra, pas de localisation.</li>
          <li>Ce que l’enfant écrit ou dessine avec le doigt ne quitte pas l’appareil.</li>
          <li>
            Tu peux tout effacer toi-même, dans l’app : <Link href="#supprimer" className="font-bold text-mpurple underline underline-offset-4">voir comment</Link>.
          </li>
        </ul>
      </div>

      <Section id="qui" title="Qui sommes-nous">
        <p>
          Les Mounas édite le site lesmounas.school et l’app Les Mounas, pour apprendre à lire en français avec son enfant. Pour toute
          question sur tes données, écris à{' '}
          <a href={`mailto:${CONTACT}`} className="font-bold text-mpurple underline underline-offset-4">
            {CONTACT}
          </a>
          . Nous répondons sous 30 jours.
        </p>
      </Section>

      <Section id="donnees" title="Ce que nous enregistrons">
        <Table
          head={['Quoi', 'Quand', 'Pourquoi']}
          rows={[
            ['Email du parent', 'À l’abonnement, à l’essai gratuit ou à la connexion', 'Créer le compte, envoyer le code de connexion, retrouver les progrès'],
            ['Nom et téléphone du parent', 'Au paiement par carte (demandés par Stripe) ou à l’essai Mobile Money', 'Gérer l’abonnement, envoyer les détails de paiement sur WhatsApp, permettre la connexion par numéro'],
            ['Prénom et animal de chaque enfant', 'Si tu les donnes, pour un parent connecté', 'Afficher « Bonjour Awa » et l’écran « Qui joue ? »'],
            [
              'Progrès de chaque enfant',
              'Quand un parent connecté utilise l’app',
              'Mots appris, jours d’activité, missions, niveau et temps de calcul : les retrouver sur un autre appareil, et nous permettre d’aider la famille',
            ],
            ['Email seul', 'Inscription à la lettre ou demande du guide gratuit', 'Envoyer la lettre ou le guide'],
            [
              'Statistiques sans nom',
              'Visite du site, démo, questionnaire de départ',
              'Savoir ce qui sert : type d’appareil, pays (deux lettres), site d’où tu viens, tranche d’âge et niveau choisis. Ni email, ni prénom, ni adresse IP',
            ],
          ]}
        />
        <p>
          <strong>Sans compte</strong> (le mot du jour gratuit, la démo), rien de ce que fait l’enfant ne nous est envoyé : ses progrès, son
          prénom et les réponses au questionnaire restent dans le navigateur de l’appareil.
        </p>
        <p>
          <strong>Ce qui reste toujours sur l’appareil</strong>, même avec un compte : l’âge et les passions donnés au questionnaire, les
          phrases inventées, les chapitres des échecs, les mots de dictée ajoutés. Ce que l’enfant écrit ou dessine avec le doigt n’est pas
          enregistré du tout.
        </p>
        <p>
          <strong>Ce que nous ne collectons pas</strong> : la voix (l’app parle, elle n’écoute pas), des photos, la position, les contacts, un
          identifiant publicitaire. Nous ne voyons jamais ton numéro de carte bancaire.
        </p>
      </Section>

      <Section id="cookies" title="Cookies et stockage sur l’appareil">
        <p>
          Un seul cookie nous sert : celui qui te garde connecté·e (30 jours, ou le temps de la démo), plus un cookie de 10 minutes pendant
          la saisie du code de connexion. Pas de cookie publicitaire, pas de traceur de réseau social.
        </p>
        <p>
          La mesure d’audience (Vercel Web Analytics) compte les visites sans cookie et sans te reconnaître d’une visite à l’autre. Le
          navigateur garde par ailleurs les progrès et les réglages de l’app (mode enfant, nombre de mots par jour) : tu peux les effacer en
          vidant les données du site dans ton navigateur.
        </p>
      </Section>

      <Section id="prestataires" title="Qui d’autre y a accès">
        <p>Nous ne vendons et ne louons aucune donnée. Quatre prestataires les traitent pour nous, et seulement pour faire marcher le service :</p>
        <Table
          head={['Prestataire', 'Rôle', 'Ce qu’il reçoit']}
          rows={[
            ['Stripe', 'Paiement par carte et abonnement', 'Email, nom, téléphone, carte (que nous ne voyons pas)'],
            ['Airtable', 'Notre base de données', 'Email, prénoms des enfants, progrès, inscriptions, demandes d’essai Mobile Money'],
            ['Resend', 'Envoi des emails', 'Ton email et le message (code de connexion, guide, bienvenue), et l’alerte que nous recevons quand une famille s’inscrit'],
            ['Vercel', 'Hébergement du site et mesure d’audience', 'Les pages visitées et, comme tout hébergeur, les données techniques de connexion (dont l’adresse IP)'],
          ]}
        />
        <p>
          Ces entreprises sont établies aux États-Unis : tes données peuvent donc y être traitées. Si tu nous écris sur WhatsApp ou prends
          un rendez-vous, WhatsApp et l’outil de réservation appliquent leurs propres règles.
        </p>
      </Section>

      <Section id="duree" title="Combien de temps">
        <ul className="list-disc space-y-2 pl-5">
          <li>Le compte et les progrès : tant que le compte existe. Ils sont effacés dès que tu supprimes ton compte.</li>
          <li>L’inscription à la lettre : jusqu’à ta désinscription.</li>
          <li>Les traces de paiement : le temps exigé par les obligations comptables et fiscales.</li>
          <li>Les statistiques sans nom ne permettent pas de te retrouver : elles sont gardées sans limite.</li>
        </ul>
      </Section>

      <Section id="enfants" title="Les enfants">
        <p>
          L’app est faite pour être utilisée par un enfant avec son parent, ou seul en mode enfant sur l’appareil du parent. L’enfant n’a
          pas de compte, pas d’adresse email, et ne peut ni écrire à quelqu’un ni publier quoi que ce soit. Il n’y a pas de publicité. Le
          prénom est facultatif : un surnom convient très bien. Les réglages et la gestion des enfants sont derrière un verrou parent.
        </p>
      </Section>

      <Section id="droits" title="Tes droits">
        <p>
          Tu peux demander à voir ce que nous avons sur ta famille, le faire corriger, en recevoir une copie ou le faire effacer. Écris à{' '}
          <a href={`mailto:${CONTACT}`} className="font-bold text-mpurple underline underline-offset-4">
            {CONTACT}
          </a>{' '}
          depuis l’adresse du compte. Si notre réponse ne te convient pas, tu peux t’adresser à l’autorité de protection des données de ton
          pays.
        </p>
      </Section>

      <Section id="supprimer" title="Supprimer mon compte">
        <ol className="list-decimal space-y-2 pl-5">
          <li>
            Connecte-toi, puis ouvre <Link href="/app/compte" className="font-bold text-mpurple underline underline-offset-4">Mon compte</Link>.
          </li>
          <li>Si tu as un abonnement par carte, résilie-le d’abord avec « Gérer mon abonnement », pour ne plus être prélevé·e.</li>
          <li>Tout en bas, ouvre « Supprimer mon compte », écris SUPPRIMER et valide.</li>
        </ol>
        <p>
          Sont effacés tout de suite : les progrès de chaque enfant, leurs prénoms et leurs animaux, l’historique de vos activités, et la copie
          gardée sur l’appareil. Sont conservés : les traces de paiement, le temps que la loi demande, et ton inscription à la lettre si tu en
          as une (tu peux t’en désinscrire à part).
        </p>
        <p>
          Tu ne peux plus te connecter ? Écris à{' '}
          <a href={`mailto:${CONTACT}?subject=Supprimer%20mon%20compte`} className="font-bold text-mpurple underline underline-offset-4">
            {CONTACT}
          </a>{' '}
          depuis l’adresse du compte : nous le supprimons pour toi sous 30 jours.
        </p>
      </Section>

      <Section id="changements" title="Si cette page change">
        <p>La date en haut de la page change à chaque mise à jour. Pour un changement important, nous prévenons les familles abonnées par email.</p>
      </Section>
    </main>
  );
}
