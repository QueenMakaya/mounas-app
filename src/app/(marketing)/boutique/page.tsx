import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DiamondIcon from '@/components/brand/DiamondIcon';
import { COLORS, whatsappLink } from '@/lib/config';
import { PRODUCTS } from '@/lib/boutique';

export const metadata: Metadata = {
  title: 'Boutique | Les Mounas',
  description:
    'Les peluches Les Mounas, inspirées des masques africains : BELE et SARAFRICA. Douces à câliner, belles à poser, et pleines d’histoires à raconter.',
};

export default function BoutiquePage() {
  return (
    <main className="px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ backgroundColor: COLORS.tealLight, color: COLORS.tealDark }}
          >
            <DiamondIcon size={14} inner={COLORS.tealLight} /> La boutique
          </span>
          <h1
            className="mt-6 text-4xl font-bold leading-tight sm:text-5xl"
            style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
          >
            Les peluches des Mounas
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg" style={{ color: 'rgba(26,26,26,0.75)' }}>
            Des peluches-coussins inspirées des masques africains, à câliner dès le plus jeune âge. Chacune
            a son histoire, à raconter avec ton enfant.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {PRODUCTS.map((product) => {
            const cover = product.images[0];
            return (
              <li key={product.slug}>
                <Link
                  href={`/boutique/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-square w-full overflow-hidden" style={{ backgroundColor: COLORS.cream }}>
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 640px) 480px, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2
                        className="text-2xl font-bold"
                        style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
                      >
                        {product.name}
                      </h2>
                      <span className="text-xl font-bold" style={{ color: COLORS.purple }}>
                        {product.price}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-base" style={{ color: 'rgba(26,26,26,0.75)' }}>
                      {product.tagline}
                    </p>
                    <span className="mt-4 font-bold underline underline-offset-4" style={{ color: COLORS.red }}>
                      Découvrir {product.name}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-12 text-center text-base" style={{ color: 'rgba(26,26,26,0.75)' }}>
          Une question avant de commander ?{' '}
          <a
            href={whatsappLink('Bonjour Les Mounas ! J’ai une question sur vos peluches. 🧸')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-4"
            style={{ color: COLORS.tealDark }}
          >
            Écris-nous sur WhatsApp
          </a>
        </p>
      </div>
    </main>
  );
}
