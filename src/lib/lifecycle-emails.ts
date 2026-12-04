/**
 * The automatic emails to families (server only):
 *
 *   - the welcome email, sent once to every email Pam adds by hand to the
 *     Airtable « Accès offerts » table (how to log in + what is in the app);
 *   - « Découvre l'app », one email a week, six in all: each one shows one
 *     part of the app and links straight to it, so families come back and try
 *     what they have not opened yet.
 *
 * Who gets what, and when, is decided in src/lib/email-campaign.ts. This file
 * only writes the emails. Every one of them carries an unsubscribe link
 * (/desabonner) and the List-Unsubscribe headers, as the law asks for (CASL,
 * RGPD) and as Gmail and Yahoo require.
 *
 * « vous » for the Abidjan families (as on /abidjan), « tu » everywhere else
 * (as on the rest of the site).
 */

import { keyedHash } from '@/lib/session';
import { SITE, sendEmail, type SendResult } from '@/lib/email';
import { whatsappLink } from '@/lib/config';

/** How many « Découvre l'app » emails there are. */
export const FEATURE_EMAIL_COUNT = 6;

type Voice = { vous: boolean };

type Block =
  | { p: string }
  | { list: string[] }
  | { cta: { label: string; path: string } };

type Email = { subject: string; blocks: Block[] };

// ── Unsubscribe link ──────────────────────────────────────────────────────

/** The signature that proves an unsubscribe link was written by us for this email. */
export async function unsubscribeToken(email: string): Promise<string | null> {
  const hash = await keyedHash(`desabonner:${email.trim().toLowerCase()}`);
  return hash ? hash.slice(0, 32) : null;
}

/** The page with the « Me désabonner » button (a link alone must not unsubscribe: mail scanners open links). */
export async function unsubscribeUrl(email: string, path = '/desabonner'): Promise<string | null> {
  const token = await unsubscribeToken(email);
  if (!token) return null;
  return `${SITE}${path}?e=${encodeURIComponent(email.trim().toLowerCase())}&t=${token}`;
}

export async function checkUnsubscribeToken(email: string, token: string): Promise<boolean> {
  const expected = await unsubscribeToken(email);
  if (!expected || expected.length !== token.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ token.charCodeAt(i);
  return diff === 0;
}

// ── Layout ────────────────────────────────────────────────────────────────

const escape = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** **bold** in the copy → <b> in the HTML, nothing in the text version. */
const rich = (t: string) => escape(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '$1');

/** Opens the app page after the login code (or at once when already logged in). */
function appLink(path: string, campaign: string): string {
  const url = new URL('/connexion', SITE);
  url.searchParams.set('next', path);
  url.searchParams.set('utm_source', 'email');
  url.searchParams.set('utm_medium', 'lifecycle');
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}

function render(email: Email, v: Voice, hello: string, campaign: string, unsubscribe: string | null) {
  const say = (tu: string, vous: string) => (v.vous ? vous : tu);
  const question = say('Une question ? Réponds à cet email ou écris-nous sur', 'Une question ? Répondez à cet email ou écrivez-nous sur');
  const why = say(
    "Tu reçois cet email parce que tu as accès à l'app Les Mounas.",
    "Vous recevez cet email parce que vous avez accès à l'app Les Mounas.",
  );
  const stop = say('Ne plus recevoir ces emails', 'Ne plus recevoir ces emails');

  const textParts: string[] = [hello];
  const htmlParts: string[] = [`<p>${escape(hello)}</p>`];
  for (const block of email.blocks) {
    if ('p' in block) {
      textParts.push(plain(block.p));
      htmlParts.push(`<p>${rich(block.p)}</p>`);
    } else if ('list' in block) {
      textParts.push(block.list.map((item) => `• ${plain(item)}`).join('\n'));
      htmlParts.push(`<ul style="padding-left:20px">${block.list.map((item) => `<li style="margin:0 0 6px">${rich(item)}</li>`).join('')}</ul>`);
    } else {
      const url = appLink(block.cta.path, campaign);
      textParts.push(`${block.cta.label} : ${url}`);
      htmlParts.push(
        `<p style="margin:24px 0"><a href="${url}" style="display:inline-block;background:#5B1F8C;color:#FDF6EC;padding:12px 24px;border-radius:999px;font-weight:bold;text-decoration:none">${escape(block.cta.label)}</a></p>`,
      );
    }
  }
  textParts.push(`${question} WhatsApp : ${whatsappLink()}`, 'À très vite,\nPam et Les Mounas');
  htmlParts.push(`<p>${question} <a href="${whatsappLink()}">WhatsApp</a>.</p>`, '<p>À très vite,<br>Pam et Les Mounas</p>');

  if (unsubscribe) {
    textParts.push(`—\n${why} ${stop} : ${unsubscribe}`);
    htmlParts.push(
      `<p style="margin-top:32px;font-size:12px;color:#777">${why} <a href="${unsubscribe}" style="color:#777">${stop}</a>.</p>`,
    );
  }

  return {
    text: textParts.join('\n\n'),
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1A1A1A;line-height:1.55;max-width:560px">${htmlParts.join('\n')}</div>`,
  };
}

async function send(to: string, email: Email, v: Voice, name: string, campaign: string): Promise<SendResult> {
  const unsubscribe = await unsubscribeUrl(to);
  const oneClick = await unsubscribeUrl(to, '/api/desabonner');
  // No signing secret = no unsubscribe link: better not to send at all.
  if (!unsubscribe || !oneClick) return { ok: false, error: 'not_configured' };
  const hello = name ? `Bonjour ${name} !` : 'Bonjour !';
  const { text, html } = render(email, v, hello, campaign, unsubscribe);
  return sendEmail(to, email.subject, text, html, {
    // Gmail's and Apple Mail's own « Se désabonner » button POSTs here (RFC 8058).
    'List-Unsubscribe': `<${oneClick}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  });
}

// ── Welcome ───────────────────────────────────────────────────────────────

function welcomeEmail(to: string, v: Voice, until: string | null): Email {
  const say = (tu: string, vous: string) => (v.vous ? vous : tu);
  return {
    subject: say('Bienvenue chez Les Mounas 💜 Ton accès est ouvert', 'Bienvenue chez Les Mounas 💜 Votre accès est ouvert'),
    blocks: [
      {
        p: until
          ? say(
              `Ton accès à l'app Les Mounas est ouvert, **jusqu'au ${until}**. 🎉`,
              `Votre accès à l'app Les Mounas est ouvert, **jusqu'au ${until}**. 🎉`,
            )
          : say("Ton accès à l'app Les Mounas est ouvert. 🎉", "Votre accès à l'app Les Mounas est ouvert. 🎉"),
      },
      { p: say('**Pour te connecter :**', '**Pour vous connecter :**') },
      {
        list: [
          say('Ouvre lesmounas.school/connexion (le bouton plus bas)', 'Ouvrez lesmounas.school/connexion (le bouton plus bas)'),
          say(`Entre cette adresse : **${to}**`, `Entrez cette adresse : **${to}**`),
          say(
            'Tu reçois un code à 6 chiffres par email (regarde aussi dans les indésirables)',
            'Vous recevez un code à 6 chiffres par email (regardez aussi dans les indésirables)',
          ),
          say("Entre le code, et c'est parti ! Rien à télécharger, l'app s'ouvre dans le navigateur.", "Entrez le code, et c'est parti ! Rien à télécharger, l'app s'ouvre dans le navigateur."),
        ],
      },
      { cta: { label: 'Me connecter', path: '/app' } },
      { p: say("**Ce que tu trouves dans l'app :**", "**Ce que vous trouvez dans l'app :**") },
      {
        list: [
          '✨ **Le mot du jour** : 10 minutes pour lire, écrire et jouer avec un nouveau mot',
          '📖 **Je lis** : des phrases à lire mot à mot, et « Mon livre »',
          '📒 **La dictée** : sur une vraie page de cahier, au doigt ou au clavier',
          '1+2 **Le calcul** : une page par jour, façon Kumon, au niveau de l’enfant',
          '🧩 **Les missions** : de petits problèmes à résoudre ensemble',
          '♚ **Les échecs de Mounaville**',
          '📊 **Les progrès**, et un espace pour chaque enfant de la famille',
        ],
      },
      {
        p: say(
          "10 minutes par jour suffisent. Le plus simple : le mot du jour, chaque jour, au même moment (après le goûter, avant le bain…).",
          "10 minutes par jour suffisent. Le plus simple : le mot du jour, chaque jour, au même moment (après le goûter, avant le bain…).",
        ),
      },
    ],
  };
}

export function sendWelcome(to: string, opts: { name: string; until: string | null; vous: boolean }): Promise<SendResult> {
  return send(to, welcomeEmail(to, { vous: opts.vous }, opts.until), { vous: opts.vous }, opts.name, 'bienvenue');
}

// ── « Découvre l'app » (1 a week, 6 in all) ───────────────────────────────

function featureEmail(step: number, v: Voice): Email {
  const say = (tu: string, vous: string) => (v.vous ? vous : tu);
  switch (step) {
    case 1:
      return {
        subject: "✨ Le mot du jour : 10 minutes, c'est tout",
        blocks: [
          {
            p: say(
              "Chaque jour, l'app propose **un nouveau mot** à découvrir avec ton enfant, en 10 minutes :",
              "Chaque jour, l'app propose **un nouveau mot** à découvrir avec votre enfant, en 10 minutes :",
            ),
          },
          {
            list: [
              'le mot mystère à deviner',
              'les syllabes, en tapant dans les mains',
              'les sons, en glissant le doigt sous le mot',
              "l'écriture : en capitales, en minuscules ou sur une feuille blanche",
              'sa phrase et sa poésie, puis un ou deux mini-jeux',
            ],
          },
          {
            p: say(
              "Ton enfant peut même enchaîner seul : les consignes sont des images, pas du texte. Les mots déjà appris reviennent de temps en temps pour qu'il ne les oublie pas.",
              "Votre enfant peut même enchaîner seul : les consignes sont des images, pas du texte. Les mots déjà appris reviennent de temps en temps pour qu'il ne les oublie pas.",
            ),
          },
          { cta: { label: '✨ Voir le mot du jour', path: '/app' } },
        ],
      };
    case 2:
      return {
        subject: '📖 Nouveau : « Je lis », des phrases à lire seul',
        blocks: [
          {
            p: say(
              "Quand ton enfant connaît quelques mots, il peut passer aux phrases avec **Je lis** :",
              "Quand votre enfant connaît quelques mots, il peut passer aux phrases avec **Je lis** :",
            ),
          },
          {
            list: [
              '**la phrase du jour**, avec le mot du jour dedans',
              '**d’autres phrases**, une à la fois',
              'la phrase défile ligne par ligne, et une petite boule avance sous les mots pour guider le regard',
              say(
                '**Mon livre** : tu tapes une phrase du livre du soir, ton enfant la lit ici, puis dans le vrai livre',
                '**Mon livre** : vous tapez une phrase du livre du soir, votre enfant la lit ici, puis dans le vrai livre',
              ),
            ],
          },
          {
            p: say(
              "C'est le moment où il se rend compte qu'il sait lire. Prépare-toi à voir un grand sourire. 😊",
              "C'est le moment où il se rend compte qu'il sait lire. Préparez-vous à voir un grand sourire. 😊",
            ),
          },
          { cta: { label: '📖 Ouvrir Je lis', path: '/app/lire' } },
        ],
      };
    case 3:
      return {
        subject: '📒 La dictée, sur une vraie page de cahier',
        blocks: [
          {
            p: say(
              "As-tu essayé **le cahier de dictée** ? L'enfant écrit au doigt ou au stylet sur des lignes de cahier (Seyès), ou au clavier avec une correction lettre par lettre.",
              "Avez-vous essayé **le cahier de dictée** ? L'enfant écrit au doigt ou au stylet sur des lignes de cahier (Seyès), ou au clavier avec une correction lettre par lettre.",
            ),
          },
          {
            list: [
              say("tu dictes toi-même, ou tu laisses l'app dicter", "vous dictez vous-même, ou vous laissez l'app dicter"),
              say('les mots viennent du niveau que tu choisis…', 'les mots viennent du niveau que vous choisissez…'),
              say("…ou de ta propre liste (les mots de l'école, par exemple)", "…ou de votre propre liste (les mots de l'école, par exemple)"),
              "plusieurs couleurs d'encre et d'épaisseurs, pour le plaisir d'écrire",
            ],
          },
          { cta: { label: '📒 Faire une dictée', path: '/app/dictee' } },
        ],
      };
    case 4:
      return {
        subject: '1+2 Le calcul façon Kumon, et les missions 🧩',
        blocks: [
          {
            p: say(
              "Les Mounas, ce n'est pas que la lecture. **Le calcul** marche comme une page Kumon : une série de 10 calculs au niveau de ton enfant (additions, soustractions, puis les tables une par une).",
              "Les Mounas, ce n'est pas que la lecture. **Le calcul** marche comme une page Kumon : une série de 10 calculs au niveau de votre enfant (additions, soustractions, puis les tables une par une).",
            ),
          },
          {
            list: [
              "l'app passe au niveau suivant toute seule quand c'est acquis",
              'les calculs ratés reviennent plus tard',
              'un brouillon à côté pour faire des ronds et des bâtons',
            ],
          },
          {
            p: say(
              "Et **les missions** : de petits problèmes de la vie de tous les jours, à résoudre ensemble. Tu poses les questions, ton enfant cherche ; trois indices sont là s'il bloque.",
              "Et **les missions** : de petits problèmes de la vie de tous les jours, à résoudre ensemble. Vous posez les questions, votre enfant cherche ; trois indices sont là s'il bloque.",
            ),
          },
          { cta: { label: '1+2 Faire une page de calcul', path: '/app/calcul' } },
        ],
      };
    case 5:
      return {
        subject: '♚ Les échecs de Mounaville',
        blocks: [
          {
            p: say(
              "Savais-tu qu'il y a **un jeu d'échecs** dans l'app ? Les échecs apprennent à réfléchir avant d'agir, à anticiper et à accepter de perdre.",
              "Saviez-vous qu'il y a **un jeu d'échecs** dans l'app ? Les échecs apprennent à réfléchir avant d'agir, à anticiper et à accepter de perdre.",
            ),
          },
          {
            list: [
              'des pièces venues d’Afrique : le roi Mansa, la reine Nzinga, la Gazelle, le Rhinocéros, l’Éléphant et les Mounas',
              'des jeux pour apprendre chaque pièce : ramasser les mangues, la course des Mounas',
              'puis de vraies parties, et des « mats » à trouver pour les plus grands',
            ],
          },
          {
            p: say(
              'Une partie le week-end, en famille ? Les enfants adorent battre les grands. ♟️',
              'Une partie le week-end, en famille ? Les enfants adorent battre les grands. ♟️',
            ),
          },
          { cta: { label: '♚ Jouer aux échecs', path: '/app/echecs' } },
        ],
      };
    default:
      return {
        subject: '📊 Ses progrès, et une place pour chaque enfant',
        blocks: [
          {
            p: say(
              "La page **Progrès** montre tout ce que ton enfant a appris : les mots, ceux qu'il lit seul, ses jours d'affilée, et Mounaville, le village qui grandit avec lui.",
              "La page **Progrès** montre tout ce que votre enfant a appris : les mots, ceux qu'il lit seul, ses jours d'affilée, et Mounaville, le village qui grandit avec lui.",
            ),
          },
          {
            p: say(
              "**Plusieurs enfants ?** Sur l'écran « Qui joue ? », chacun choisit son animal et garde ses propres progrès, avec le même abonnement.",
              "**Plusieurs enfants ?** Sur l'écran « Qui joue ? », chacun choisit son animal et garde ses propres progrès, avec le même abonnement.",
            ),
          },
          {
            p: say(
              "Dis-nous ce que ton enfant préfère, ou ce qui manque : on lit chaque réponse et l'app change grâce à vous.",
              "Dites-nous ce que votre enfant préfère, ou ce qui manque : nous lisons chaque réponse et l'app change grâce à vous.",
            ),
          },
          { cta: { label: '📊 Voir ses progrès', path: '/app/progres' } },
        ],
      };
  }
}

/** One of the « Découvre l'app » emails, step 1 to FEATURE_EMAIL_COUNT. */
export function sendFeatureEmail(to: string, step: number, opts: { name: string; vous: boolean }): Promise<SendResult> {
  return send(to, featureEmail(step, { vous: opts.vous }), { vous: opts.vous }, opts.name, `decouvre-${step}`);
}

/** The subject of a step, for the dry run and the logs. */
export function featureSubject(step: number): string {
  return featureEmail(step, { vous: false }).subject;
}
