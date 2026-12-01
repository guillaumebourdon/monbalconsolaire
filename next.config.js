/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // Pas d'index /etude pour l'instant : on renvoie vers le hub éditorial
      { source: '/etude', destination: '/tout-savoir', permanent: false },
      // 12/11/2026 : articles regroupés dans le guide de référence sur l'orientation (diagnostic indexation)
      { source: '/blog/panneau-solaire-est-ouest', destination: '/guide/orientation-panneau-solaire-balcon#est-ouest', statusCode: 301 },
      { source: '/blog/panneau-solaire-balcon-nord', destination: '/guide/orientation-panneau-solaire-balcon#nord', statusCode: 301 },
      { source: '/blog/panneau-solaire-ombre-optimiser-production', destination: '/guide/orientation-panneau-solaire-balcon#ombre', statusCode: 301 },
      // 23/11/2026 : article blog fusionné dans le guide autoconsommation (même intention de recherche)
      { source: '/blog/autoconsommation-solaire-comment-ca-marche', destination: '/guide/optimiser-autoconsommation-solaire', statusCode: 301 },
      // 23/11/2026 : Anker SOLIX RS40P plus vendu en France (tous les packs RS40P « épuisés » sur ankersolix.com/fr) : vers le comparatif des kits disponibles
      { source: '/avis/anker-solix-rs40p', destination: '/comparatif/meilleur-kit-solaire-2026', statusCode: 301 },
      // 01/12/2026 : audit trafic, 17 articles faibles (0 clic) fusionnés dans une page cible (AUDIT-TRAFIC-2026-12-01.md)
      { source: '/blog/panneau-solaire-hiver-production', destination: '/blog/production-solaire-ete-vs-hiver', statusCode: 301 },
      { source: '/blog/panneau-solaire-canicule-production', destination: '/blog/production-solaire-ete-vs-hiver', statusCode: 301 },
      { source: '/blog/panneau-solaire-produit-moins-que-prevu', destination: '/blog/production-solaire-ete-vs-hiver#moins-que-prevu', statusCode: 301 },
      { source: '/guide/erreurs-production-solaire-ete', destination: '/blog/production-solaire-ete-vs-hiver#moins-que-prevu', statusCode: 301 },
      { source: '/blog/kit-solaire-pluie-grele', destination: '/blog/entretien-nettoyage-panneau-solaire-balcon#pluie-grele', statusCode: 301 },
      { source: '/blog/proteger-panneau-solaire-oiseaux-intemperies', destination: '/blog/entretien-nettoyage-panneau-solaire-balcon#oiseaux', statusCode: 301 },
      { source: '/blog/consommation-veille-kit-solaire', destination: '/blog/talon-consommation-solaire#veille-kit', statusCode: 301 },
      { source: '/blog/revendre-surplus-solaire-balcon', destination: '/blog/linky-panneau-solaire-injection#revendre-surplus', statusCode: 301 },
      { source: '/guide/checklist-avant-achat-kit-solaire', destination: '/guide/panneau-solaire-balcon-debutant#checklist', statusCode: 301 },
      { source: '/comparatif/kit-solaire-balcon-vs-toiture', destination: '/guide/panneau-solaire-balcon-debutant#balcon-ou-toiture', statusCode: 301 },
      { source: '/comparatif/meilleure-batterie-solaire-balcon-2026', destination: '/comparatif/kit-solaire-batterie-2026', statusCode: 301 },
      { source: '/guide/batterie-solaire-balcon-guide', destination: '/comparatif/kit-solaire-batterie-2026', statusCode: 301 },
      { source: '/blog/kit-solaire-balcon-avis-2026', destination: '/comparatif/meilleur-kit-solaire-2026', statusCode: 301 },
      { source: '/blog/prix-electricite-2026-solaire', destination: '/blog/combien-rapporte-panneau-solaire-balcon', statusCode: 301 },
      { source: '/blog/aides-subventions-panneau-solaire-balcon-2026', destination: '/guide/reglementation-panneau-solaire-balcon-2026', statusCode: 301 },
      { source: '/comparatif/sunology-play2-vs-beem-on-500w', destination: '/comparatif/sunology-vs-beem', statusCode: 301 },
      { source: '/blog/accessoires-kit-solaire-balcon', destination: '/accessoires', statusCode: 301 },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'monbalconsolaire.vercel.app' }],
        destination: 'https://monbalconsolaire.fr/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains',
          },
        ],
      },
      // La carte /embed/* est faite pour être intégrée en iframe sur d'autres sites
      {
        source: '/((?!embed/).*)',
        headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }],
      },
      // Supports d'emails / lead magnets : accessibles par lien, pas dans Google
      ...['/guide-7-erreurs.html', '/newsletter-exemple-juin-2026.html', '/bonus/5-erreurs-bonus.html', '/guide-7-erreurs-kit-solaire.pdf', '/bonus/5-erreurs-bonus.pdf'].map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      })),
      {
        source: '/(.*)',
        has: [{ type: 'host', value: '(?!monbalconsolaire\\.fr).*' }],
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
