import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COLORS, whatsappLink } from '@/lib/config';
import { PRODUCTS, getProduct, orderMessage } from '@/lib/boutique';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Peluche introuvable | Les Mounas' };
  return {
    title: `${product.name}, peluche Les Mounas | Boutique`,
    description: `${product.tagline}. ${product.price}.`,
    openGraph: { images: [product.images[0].src] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const [cover, ...more] = product.images;

  return (
    <main className="px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/boutique" className="text-sm font-semibold" style={{ color: COLORS.purple }}>
          ← Toutes les peluches
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                sizes="(min-width: 768px) 480px, 100vw"
                loading="eager"
                className="h-auto w-full"
              />
            </div>
            {more.map((img) => (
              <div key={img.src} className="hidden overflow-hidden rounded-3xl bg-white shadow-sm md:block">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: COLORS.amber }}>
              {product.inspiration}
            </p>
            <h1
              className="mt-3 text-4xl font-bold leading-tight sm:text-5xl"
              style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.ink }}
            >
              {product.name}
            </h1>
            <p className="mt-3 text-lg" style={{ color: 'rgba(26,26,26,0.75)' }}>
              {product.tagline}
            </p>
            <p className="mt-5 text-3xl font-bold" style={{ fontFamily: 'var(--font-fraunces)', color: COLORS.purple }}>
              {product.price}
            </p>

            <div className="mt-6 flex flex-col items-start gap-3">
              {product.checkoutUrl ? (
                <>
                  <a
                    href={product.checkoutUrl}
                    className="rounded-full px-8 py-4 text-lg font-bold shadow-md transition-opacity hover:opacity-90"
                    style={{ backgroundColor: COLORS.red, color: COLORS.cream }}
                  >
                    Acheter {product.name}
                  </a>
                  <p className="text-sm" style={{ color: 'rgba(26,26,26,0.65)' }}>
                    🔒 Paiement sécurisé par Stripe. Livraison au Canada, aux États-Unis et au Mexique.{' '}
                    <a
                      href={whatsappLink(orderMessage(product))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4"
                      style={{ color: COLORS.tealDark }}
                    >
                      Ailleurs ? Écris-nous sur WhatsApp
                    </a>
                  </p>
                </>
              ) : (
                <>
                  <a
                    href={whatsappLink(orderMessage(product))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full px-8 py-4 text-lg font-bold shadow-md transition-opacity hover:opacity-90"
                    style={{ backgroundColor: COLORS.red, color: COLORS.cream }}
                  >
                    Commander {product.name} sur WhatsApp
                  </a>
                  <p className="text-sm" style={{ color: 'rgba(26,26,26,0.65)' }}>
                    On te répond vite avec les détails de livraison et de paiement.
                  </p>
                </>
              )}
            </div>

            <div className="mt-8 space-y-4 text-base leading-relaxed" style={{ color: 'rgba(26,26,26,0.85)' }}>
              {product.description.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <span aria-hidden="true">🧸</span>
                  <span className="font-semibold" style={{ color: COLORS.ink }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 divide-y divide-black/10 rounded-2xl bg-white px-5 shadow-sm">
              {product.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="font-bold" style={{ color: COLORS.ink }}>
                    {d.label}
                  </dt>
                  <dd className="text-right" style={{ color: 'rgba(26,26,26,0.75)' }}>
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>

            {product.care && (
              <p className="mt-6 text-sm" style={{ color: 'rgba(26,26,26,0.7)' }}>
                <span className="font-bold" style={{ color: COLORS.ink }}>
                  Entretien :{' '}
                </span>
                {product.care}
              </p>
            )}

            {/* Sur téléphone, les autres photos viennent après le texte : le bouton reste visible plus tôt. */}
            {more.map((img) => (
              <div key={img.src} className="mt-8 overflow-hidden rounded-3xl bg-white shadow-sm md:hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
