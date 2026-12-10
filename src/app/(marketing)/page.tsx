import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DiamondIcon from '@/components/brand/DiamondIcon';
import EbookSignup from '@/components/marketing/EbookSignup';
import NewsletterSignup from '@/components/marketing/NewsletterSignup';
import BookingSection from '@/components/marketing/BookingSection';
import { COLORS, GUARANTEE, STRIPE_PAYMENT_LINK, whatsappLink } from '@/lib/config';
import NoCardLink from '@/components/site/NoCardLink';
import { PRODUCTS } from '@/lib/boutique';

export const metadata: Metadata = {
  title: 'Les Mounas : l’app pour apprendre à lire en français, 10 minutes par jour',
  description:
    'Chaque jour, un mot mystère : syllabes, sons, écriture, dictée et calcul pour les enfants de 0 à 6 ans, avec une touche de culture afro. Rien à télécharger, démo sans inscription et 14 jours gratuits.',
  openGraph: {
    title: 'Les Mounas : l’app pour apprendre à lire en français, 10 minutes par jour',
    description:
      'Chaque jour, un mot mystère : syllabes, sons, écriture, dictée et calcul pour les 0 à 6 ans, avec une touche de culture afro. Démo sans inscription et 14 jours gratuits.',
  },
};

export default function LandingPage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section className="px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ backgroundColor: COLORS.tealLight, color: COLORS.tealDark }}
          >
            <DiamondIcon size={14} inner={COLORS.tealLight} /> Sur WhatsApp · 0–6 ans
          </span>

          <h1
            className="mt-6 text-4xl font-bold leading-tight sm:text-6xl"
            style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
          >
            Le français en s&apos;amusant, pour tes enfants
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg" style={{ color: 'rgba(26,26,26,0.75)' }}>
            Chaque jour, une petite activité à faire en famille pour transmettre le français à tes
            enfants de 0 à 6 ans — avec amour et culture afro. 10 minutes, pas plus.
          </p>

          {/* Tagline that previously carried the butterfly — now the brand diamond */}
          <p
            className="mt-5 inline-flex items-center justify-center gap-2 text-base italic"
            style={{ color: COLORS.purple }}
          >
            <DiamondIcon size={16} /> Sans engagement, résilie quand tu veux.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/commencer"
              className="rounded-full px-8 py-4 text-lg font-bold shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: COLORS.red, color: COLORS.cream }}
            >
              👀 Essayer l&apos;app gratuitement
            </Link>
            <a
              href={STRIPE_PAYMENT_LINK}
              className="rounded-full px-8 py-4 text-lg font-bold transition-opacity hover:opacity-80"
              style={{ color: COLORS.purple, border: `2px solid ${COLORS.purple}` }}
            >
              Essai gratuit 14 jours
            </a>
          </div>
          <p className="mt-4">
            <NoCardLink />
          </p>
          <p className="mt-5 text-base font-bold" style={{ color: COLORS.tealDark }}>
            📲 Rien à télécharger : ça s&apos;ouvre ici, dans ton navigateur, sur téléphone, tablette ou ordinateur.
          </p>
          <p className="mt-3 text-sm" style={{ color: 'rgba(26,26,26,0.7)' }}>
            Quelques questions, et la démo s&apos;ouvre sur un mot à son niveau : pas de compte, pas de carte.
            <br />
            Puis 14 jours gratuits, et 10 $/mois sans engagement.
            <br />
            🛡️ {GUARANTEE}.
          </p>
          <p className="mt-3 text-sm">
            <Link href="/app" className="font-bold underline underline-offset-4" style={{ color: COLORS.purple }}>
              Découvrir le mot du jour gratuitement →
            </Link>
            <span className="mx-2" aria-hidden="true">·</span>
            <a
              href={whatsappLink('Bonjour Les Mounas ! J’ai une question sur l’abonnement. 🌍')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-4"
              style={{ color: COLORS.tealDark }}
            >
              💬 Une question ?
            </a>
          </p>
        </div>
      </section>

      {/* ── VALUE PROPS ── */}
      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
          {[
            {
              color: COLORS.amber,
              title: '10 min par jour',
              body: 'Une activité courte et joyeuse, pensée pour le rythme des tout-petits.',
            },
            {
              color: COLORS.teal,
              title: 'Rien à télécharger',
              body: 'Ni App Store, ni Play Store. Tout s’ouvre d’un simple lien, sur WhatsApp ou dans ton navigateur.',
            },
            {
              color: COLORS.purple,
              title: 'Langue + culture',
              body: 'Des mots, des chansons et des histoires qui célèbrent la culture afro.',
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl p-6"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(26,26,26,0.08)' }}
            >
              <DiamondIcon size={22} color={c.color} inner="#FFFFFF" />
              <h3
                className="mt-3 text-xl font-bold"
                style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
              >
                {c.title}
              </h3>
              <p className="mt-2 text-sm" style={{ color: 'rgba(26,26,26,0.7)' }}>
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── E-BOOK ── */}
      <section id="guide" className="scroll-mt-24 px-4 pb-16 sm:px-6">
        <div
          className="mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12"
          style={{ backgroundColor: '#FFFFFF', border: '2px dashed ' + COLORS.amber }}
        >
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: COLORS.amber }}>
            Ton guide gratuit
          </p>
          <h2
            className="mt-3 text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
          >
            Ta maison est déjà une école
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base" style={{ color: 'rgba(26,26,26,0.75)' }}>
            Reçois notre guide gratuit rempli d&apos;idées simples pour faire vivre le français à la
            maison, au quotidien. Choisis comment tu veux le recevoir :
          </p>

          <div className="mt-8">
            <EbookSignup />
          </div>
        </div>
      </section>

      {/* ── BOUTIQUE ── */}
      <section id="boutique" className="scroll-mt-24 px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm sm:p-12">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: COLORS.amber }}>
              La boutique
            </p>
            <h2
              className="mt-3 text-3xl font-bold sm:text-4xl"
              style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
            >
              Les peluches des Mounas
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base" style={{ color: 'rgba(26,26,26,0.75)' }}>
              Des peluches-coussins inspirées des masques africains, pour les câlins, le dodo, les jeux et
              les voyages. Dès la naissance, et sans limite d&apos;âge.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link href={`/boutique/${product.slug}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-2xl" style={{ backgroundColor: COLORS.cream }}>
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="(min-width: 640px) 380px, 45vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-center font-bold" style={{ color: COLORS.ink }}>
                    {product.name} · <span style={{ color: COLORS.purple }}>{product.price}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <Link
              href="/boutique"
              className="inline-block rounded-full px-8 py-4 text-lg font-bold shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: COLORS.purple, color: COLORS.cream }}
            >
              Voir la boutique
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONSULTATION ── */}
      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <BookingSection />
        </div>
      </section>

      {/* ── ENGLISH ── */}
      <section id="english" className="scroll-mt-24 px-4 pb-16 sm:px-6">
        <div
          className="mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12"
          style={{ backgroundColor: COLORS.purple, color: COLORS.cream }}
        >
          <h2
            className="inline-flex flex-wrap items-center justify-center gap-3 text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: 'var(--font-fraunces)' }}
          >
            Les Mounas in English <DiamondIcon size={28} inner={COLORS.purple} />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base" style={{ color: 'rgba(253,246,236,0.85)' }}>
            Raising bilingual kids in the diaspora? Les Mounas sends you one playful 10-minute French
            activity a day, right on WhatsApp — nothing to download, cancel anytime.
          </p>
          <div className="mt-8">
            <a
              href={whatsappLink('Hello Les Mounas! I’d love to learn more about the WhatsApp subscription. 🌍')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full px-8 py-4 text-lg font-bold shadow-md transition-opacity hover:opacity-90"
              style={{ backgroundColor: COLORS.cream, color: COLORS.purple }}
            >
              💬 Join on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section id="newsletter" className="scroll-mt-24 px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2">
            <DiamondIcon size={18} />
          </span>
          <h2
            className="mt-3 text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
          >
            Suivez-nous
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base" style={{ color: 'rgba(26,26,26,0.75)' }}>
            Reçois nos meilleures idées d&apos;activités et nos nouveautés, sans spam. Juste ce
            qu&apos;il faut pour t&apos;inspirer.
          </p>
          <div className="mt-8">
            <NewsletterSignup />
          </div>
        </div>
      </section>
    </main>
  );
}
