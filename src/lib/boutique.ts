/**
 * La boutique Les Mounas : les peluches-coussins inspirées des masques
 * africains. Chaque produit vit ici (textes, prix, photos) ; les pages
 * /boutique et /boutique/[slug] ne font que les afficher.
 *
 * Sources (Drive de Pam) : « Fiche Produit - SARAFRICA », « LES MOUNAS - BELE -
 * Model #2 », la carte de remerciement BELE (FR/EN) et les affiches de
 * précommande (prix réguliers 24,99 $ et 32,99 $).
 *
 * Pas de panier pour l'instant : le bouton « Commander » ouvre WhatsApp avec un
 * message prérempli, comme le reste du site.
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
    description: [
      "BELE, c'est bien plus qu'une peluche : c'est un petit conteur. Il s'inspire des masques Éléphant des Bamiléké, dans les Grassfields de l'ouest du Cameroun, qui ne sortent que lors des grandes célébrations du village.",
      "Son nom est une jolie fusion : le « B » de Bamiléké et le « ELE » d'éléphant. Comme le masque, BELE porte la force, la sagesse et la grandeur. Il a deux visages : l'un regarde vers l'avenir, l'autre vers la longue histoire de l'Afrique.",
      "Dans la chambre, sur le canapé ou dans les bras de ton enfant, BELE devient un compagnon de câlins et une belle porte d'entrée pour raconter d'où viennent nos histoires.",
    ],
    highlights: [
      'Deux visages, deux histoires à raconter',
      'Doux à câliner, beau à poser dans la chambre',
      "Une jolie façon de parler du Cameroun et de l'art bamiléké",
      'Une partie de chaque achat soutient des artisans et des initiatives culturelles au Cameroun',
    ],
    details: [
      { label: 'Type', value: 'Peluche et coussin décoratif' },
      { label: 'Dimensions', value: '31 × 31,6 cm, 10 cm d’épaisseur' },
      { label: 'Inspiration', value: 'Masque Éléphant bamiléké (Cameroun)' },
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
    description: [
      "SARAFRICA, c'est la toute première peluche des Mounas : un masque africain tout doux, à câliner dès la naissance. Ses motifs géométriques et ses couleurs vives éveillent la curiosité des petits comme des grands.",
      "Elle a deux visages, un de chaque côté : on la retourne selon l'humeur du jour ! Compagnon de jeux, doudou du soir ou coussin dans le salon, elle trouve sa place partout dans la maison.",
      "Chaque peluche est accompagnée d'une carte qui explique la signification et l'histoire du masque. De quoi lancer la conversation avec ton enfant sur la culture africaine, dès le plus jeune âge.",
    ],
    highlights: [
      'Convient aux enfants dès la naissance',
      'Deux visages : une peluche réversible',
      "Livrée avec une carte sur l'histoire du masque",
      'Doudou, coussin ou objet de déco : elle sert à tout',
    ],
    details: [
      { label: 'Type', value: 'Peluche et coussin décoratif' },
      { label: 'Dimensions', value: '34 × 27 cm, 5 cm d’épaisseur' },
      { label: 'Tissus', value: 'Velours côtelé, cristal super doux et broderie' },
      { label: 'Rembourrage', value: '100 % polyester' },
      { label: 'Âge', value: 'Dès la naissance' },
    ],
    care:
      "Lavage à la main ou cycle délicat de la machine, à l'eau froide pour garder les couleurs. Glisse-la dans un filet à linge ou une taie d'oreiller fermée.",
    images: [
      {
        src: '/boutique/sarafrica-deux-visages.jpg',
        alt: 'Les deux visages de la peluche SARAFRICA, un orange et un brun, ornés de zigzags colorés et de broderies, sur fond jaune Mounas',
        width: 900,
        height: 900,
      },
      {
        src: '/boutique/sarafrica-fauteuil.jpg',
        alt: 'La peluche SARAFRICA posée comme un coussin sur un fauteuil blanc, près d’une fenêtre',
        width: 575,
        height: 900,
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
