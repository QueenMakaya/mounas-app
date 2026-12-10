/**
 * La boutique Les Mounas : les peluches-coussins inspirées des masques
 * africains. Chaque produit vit ici (textes, prix, photos) ; les pages
 * /boutique et /boutique/[slug] ne font que les afficher.
 *
 * Sources (Drive de Pam) : « Fiche Produit - SARAFRICA », « LES MOUNAS - BELE -
 * Model #2 », la carte de remerciement BELE (FR/EN) les affiches de
 * précommande (prix réguliers 24,99 $ et 32,99 $) et la séance photo de
 * Ramirez (octobre 2023, photos sans filigrane).
 *
 * Paiement par Stripe : chaque peluche a son lien de paiement Stripe
 * (Payment Link, livraison et adresse demandées par Stripe). Tant qu'une
 * peluche n'a pas de lien, le bouton ouvre WhatsApp avec un message prérempli.
 */

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  slug: string;
  name: string;
  /** Une ligne sous le nom, sur la carte de la boutique. */
  tagline: string;
  /** Prix public en dollars canadiens, ex. « 32,99 $ ». */
  price: string;
  /** Origine du masque qui a inspiré la peluche. */
  inspiration: string;
  /** Paragraphes de la page produit. */
  description: string[];
  /** Ce que la famille y trouve, en quelques puces. */
  highlights: string[];
  /** Fiche technique : libellé → valeur. */
  details: { label: string; value: string }[];
  /** Conseils d'entretien, quand on les a. */
  care?: string;
  /** Lien de paiement Stripe (buy.stripe.com). Sans lien : commande par WhatsApp. */
  checkoutUrl?: string;
  /** La première photo sert de vignette. */
  images: ProductImage[];
};

export const PRODUCTS: Product[] = [
  {
    slug: 'bele',
    name: 'BELE',
    tagline: "La peluche-coussin inspirée du masque Éléphant bamiléké",
    price: '32,99 $',
    inspiration: 'Masque Éléphant bamiléké, Grassfields du Cameroun',
    // Lien Stripe « GRAND BELE » (32,99 $ + livraison 7,99 $, Canada, États-Unis, Mexique).
    checkoutUrl: 'https://buy.stripe.com/28E3cwgk97m9elL7Jn8AE07',
    description: [
      "BELE, c'est bien plus qu'une peluche : c'est un petit conteur. Il s'inspire des masques Éléphant des Bamiléké, dans les Grassfields de l'ouest du Cameroun, qui ne sortent que lors des grandes célébrations du village.",
      "Son nom est une jolie fusion : le « B » de Bamiléké et le « ELE » d'éléphant. Comme le masque, BELE porte la force, la sagesse et la grandeur. Il a deux visages : l'un regarde vers l'avenir, l'autre vers la longue histoire de l'Afrique.",
      "De la chambre de bébé au parc, du dodo au voyage en voiture ou en avion, et même pendant l'allaitement, BELE devient un compagnon de câlins et une belle porte d'entrée pour raconter d'où viennent nos histoires.",
    ],
    highlights: [
      'Deux visages, deux histoires à raconter',
      'De la déco de la chambre de bébé aux jeux, au dodo et aux histoires',
      "Un compagnon pour la voiture, l'avion, l'allaitement ou le parc",
      "Une jolie façon de parler du Cameroun et de l'art bamiléké",
      'Une partie de chaque achat soutient des artisans et des initiatives culturelles au Cameroun',
    ],
    details: [
      { label: 'Type', value: 'Peluche et coussin décoratif' },
      { label: 'Dimensions', value: '31 × 31,6 cm, 10 cm d’épaisseur' },
      { label: 'Inspiration', value: 'Masque Éléphant bamiléké (Cameroun)' },
      { label: 'Âge', value: 'Dès la naissance, sans limite d’âge' },
    ],
    images: [
      {
        src: '/boutique/bele.jpg',
        alt: "La peluche BELE : un masque d'éléphant en tissu orange et bleu, avec deux grandes oreilles rondes et une longue trompe brodée de points",
        width: 760,
        height: 910,
      },
    ],
  },
  {
    slug: 'sarafrica',
    name: 'SARAFRICA',
    tagline: 'La peluche-coussin inspirée des masques africains traditionnels',
    price: '24,99 $',
    inspiration: 'Masques africains traditionnels',
    // Lien Stripe existant « SARAFICA » (24,99 $ + livraison 7,99 $, Canada, États-Unis, Mexique).
    checkoutUrl: 'https://buy.stripe.com/fZe9D25hH5HC58saEF',
    description: [
      "SARAFRICA, c'est la toute première peluche des Mounas : un masque africain tout doux, à câliner dès la naissance, et sans limite d'âge. Ses motifs géométriques et ses couleurs vives éveillent la curiosité des petits comme des grands.",
      "Elle a deux visages, un de chaque côté : on la retourne selon l'humeur du jour ! Déco de la chambre de bébé, doudou du soir, coussin pour l'allaitement, compagnon de voyage en voiture ou en avion, petit siège au parc : elle suit toute la famille, partout.",
      "Chaque peluche est accompagnée d'une carte qui explique la signification et l'histoire du masque. De quoi lancer la conversation avec ton enfant sur la culture africaine, dès le plus jeune âge.",
    ],
    highlights: [
      'Dès la naissance, et sans limite d’âge',
      'Deux visages : une peluche réversible',
      "Livrée avec une carte sur l'histoire du masque",
      'De la déco de la chambre de bébé aux jeux, au dodo et aux histoires',
      "Un compagnon pour la voiture, l'avion, l'allaitement ou le parc",
    ],
    details: [
      { label: 'Type', value: 'Peluche et coussin décoratif' },
      { label: 'Dimensions', value: '34 × 27 cm, 5 cm d’épaisseur' },
      { label: 'Tissus', value: 'Velours côtelé, cristal super doux et broderie' },
      { label: 'Rembourrage', value: '100 % polyester' },
      { label: 'Âge', value: 'Dès la naissance, sans limite d’âge' },
    ],
    care:
      "Lavage à la main ou cycle délicat de la machine, à l'eau froide pour garder les couleurs. Glisse-la dans un filet à linge ou une taie d'oreiller fermée.",
    images: [
      {
        src: '/boutique/sarafrica-fauteuil-vert.jpg',
        alt: 'La peluche SARAFRICA posée sur un fauteuil en velours vert, à côté d’une grande plante',
        width: 800,
        height: 1200,
      },
      {
        src: '/boutique/sarafrica-deux-visages.jpg',
        alt: 'Les deux visages de la peluche SARAFRICA, un orange et un brun, ornés de zigzags colorés et de broderies, sur fond jaune Mounas',
        width: 900,
        height: 900,
      },
      {
        src: '/boutique/sarafrica-bebe.jpg',
        alt: 'Un bébé tout sourire qui joue avec la peluche SARAFRICA, assis contre sa maman',
        width: 800,
        height: 1200,
      },
      {
        src: '/boutique/sarafrica-etagere.jpg',
        alt: 'La peluche SARAFRICA en déco sur une étagère de chambre d’enfant, près de livres pour enfants',
        width: 800,
        height: 1200,
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Message WhatsApp prérempli du bouton « Commander ». */
export function orderMessage(product: Product): string {
  return `Bonjour Les Mounas ! Je souhaite commander la peluche ${product.name} (${product.price}). 🧸`;
}
