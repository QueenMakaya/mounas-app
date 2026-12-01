import type { MetadataRoute } from 'next';

// Lets parents "Add to Home Screen" on a phone or tablet: the app then opens
// full-screen, like an installed app, straight on /app. The same file is what
// the Android package (Trusted Web Activity, built with Bubblewrap) is
// generated from: name, colours, start address and the 192 / 512 px icons.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Les Mounas — Apprendre à lire',
    short_name: 'Les Mounas',
    description: 'Le mot du jour en 10 minutes : lire, écrire et chanter en français, avec la culture afro.',
    id: '/app',
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    categories: ['education', 'kids'],
    background_color: '#FDF6EC',
    theme_color: '#E63946',
    lang: 'fr',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      // Android crops launcher icons to a circle or a rounded square: the logo sits in the safe middle.
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
