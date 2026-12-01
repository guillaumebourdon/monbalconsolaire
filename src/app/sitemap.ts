import { MetadataRoute } from 'next';
import { REGIONS, REGIONS_LASTMOD } from '@/data/regions';

const BASE_URL = 'https://monbalconsolaire.fr';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Pages principales
    { url: BASE_URL, lastModified: '2026-11-23', changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/calculateur`, lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/comment-ca-marche`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/quel-kit-choisir`, lastModified: '2026-11-27', changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/tout-savoir`, lastModified: '2026-11-23', changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/accessoires`, lastModified: '2026-09-29', changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/guide-gratuit`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },

    // Index de sections
    { url: `${BASE_URL}/comparatif`, lastModified: '2026-11-27', changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/guide`, lastModified: '2026-11-23', changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/avis`, lastModified: '2026-11-24', changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: '2026-11-23', changeFrequency: 'daily', priority: 0.7 },

    // Comparatifs
    { url: `${BASE_URL}/comparatif/kit-solaire-leroy-merlin-ikea-vs-specialiste`, lastModified: '2026-11-27', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/comparatif/kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/apsystems-ez1-vs-hoymiles-hms-800w`, lastModified: '2026-11-13', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/comparatif/application-suivi-production-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/comparatif/meilleur-micro-onduleur-2026`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/comparatif/kit-solaire-balcon-vs-toiture`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/meilleur-kit-solaire-2026`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/comparatif/sunology-vs-beem`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/kit-solaire-petit-budget`, lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/kit-solaire-batterie-2026`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/300w-vs-400w-vs-500w-puissance`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/zendure-vs-sunology-vs-beem`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/meilleur-kit-solaire-terrasse-2026`, lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/sunology-play2-vs-beem-on-500w`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/comparatif/meilleure-batterie-solaire-balcon-2026`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },

    // Études (données ouvertes)
    { url: `${BASE_URL}/etude/rentabilite-kit-solaire-balcon-departement`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.8 },

    // Guides
    { url: `${BASE_URL}/guide/achat-groupe-kit-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/guide/demenager-kit-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/guide/checklist-avant-achat-kit-solaire`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/erreurs-production-solaire-ete`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/guide/batterie-solaire-balcon-guide`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/panneau-solaire-balcon-debutant`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/panneau-solaire-balcon-locataire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/installer-kit-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/orientation-panneau-solaire-balcon`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/reglementation-panneau-solaire-balcon-2026`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/panneau-solaire-copropriete`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/panneau-solaire-assurance-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/optimiser-autoconsommation-solaire`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/guide/declaration-cacsi-enedis-panneau-solaire`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.8 },

    // Avis produits
    { url: `${BASE_URL}/avis/beem-on-duo-1000w`, lastModified: '2026-12-01', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/beem-battery`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/sunology-vault`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/allpowers-bs2500-pro`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/ecoflow-stream-ultra`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/sunology-play-2`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/beem-on-460w`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/sunethic-f500`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/beem-kit-300w`, lastModified: '2026-11-17', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/sunology-play-max`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/sunology-city`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/ecoflow-powerstream`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/zendure-solarflow`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/zendure-solarflow-800-pro-2`, lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/ikea-solstrale-balcon`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/dualsun-preasy`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/beem-on-500w`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/bluetti-balco-260`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/jackery-solarvault-3-pro`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/zendure-solarflow-mix`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/avis/hoymiles-hms-800w`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/avis/sunology-go`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.7 },

    // Blog
    { url: `${BASE_URL}/blog/degradation-panneau-solaire-25-ans`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/panneau-solaire-balcon-voiture-electrique`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/prise-exterieure-etanche-kit-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/guirlande-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/support-fixation-panneau-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/black-friday-kit-solaire-2026`, lastModified: '2026-11-26', changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/blog/wattmetre-prise-mesurer-consommation`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/multi-panneaux-serie-parallele`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/panneau-solaire-location-meublee-airbnb`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/proteger-panneau-solaire-oiseaux-intemperies`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/facture-edf-kit-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/panneau-solaire-canicule-production`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/aides-subventions-panneau-solaire-balcon-2026`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/revendre-surplus-solaire-balcon`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/linky-panneau-solaire-injection`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/combien-rapporte-panneau-solaire-balcon`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/prix-electricite-2026-solaire`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/panneau-solaire-hiver-production`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/accessoires-kit-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/kit-solaire-plug-and-play-arnaque`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/talon-consommation-solaire`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/panneau-solaire-produit-moins-que-prevu`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/bilan-6-mois-kit-solaire`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/prises-connectees-suivi-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/kit-solaire-pluie-grele`, lastModified: '2026-11-20', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/entretien-nettoyage-panneau-solaire-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/micro-onduleur-solaire-fonctionnement`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/production-solaire-ete-vs-hiver`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/consommation-veille-kit-solaire`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/combien-panneaux-solaires-balcon`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/blog/kit-solaire-balcon-avis-2026`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },

    // Pages secondaires
    { url: `${BASE_URL}/methodologie`, lastModified: '2026-11-12', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/codes-promo`, lastModified: '2026-11-26', changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/a-propos`, lastModified: '2026-11-05', changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE_URL}/mentions-legales`, lastModified: '2026-11-20', changeFrequency: 'yearly', priority: 0.1 },
    { url: `${BASE_URL}/politique-confidentialite`, lastModified: '2026-11-20', changeFrequency: 'yearly', priority: 0.1 },

    // Pages régionales (données PVGIS par préfecture, ODRÉ, INSEE) — date commune : REGIONS_LASTMOD
    ...REGIONS.map((r) => ({ url: `${BASE_URL}/solaire-balcon/region/${r.slug}`, lastModified: REGIONS_LASTMOD, changeFrequency: 'monthly' as const, priority: 0.7 })),

    // Hub départements (pages départementales en noindex, hors sitemap, sauf achat groupé validé ou pilote de data/departements-pilotes.ts)
    { url: `${BASE_URL}/solaire-balcon`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/solaire-balcon/cotes-d-armor`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/solaire-balcon/haute-garonne`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/solaire-balcon/herault`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/solaire-balcon/nord`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/solaire-balcon/seine-maritime`, lastModified: '2026-11-23', changeFrequency: 'monthly', priority: 0.6 },
  ];
}
