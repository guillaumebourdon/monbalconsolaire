'use client';

import { useState } from 'react';
import Link from 'next/link';

type ArticleType = 'guide' | 'analyse';

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  type: ArticleType;
  badge: string;
  tags: string[];
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
}

const ARTICLES: Article[] = [
  {
    slug: '/blog/arrosage-automatique-solaire-balcon',
    title: 'Arrosage automatique solaire pour balcon : 6 kits analysés',
    excerpt: 'Arroser ses jardinières sans robinet ni prise : réservoir, hauteur de pompage, anti-siphon, hiver.',
    type: 'analyse',
    badge: 'Nouveau',
    tags: ['pratique'],
    publishedAt: '2026-12-03',
    readTime: '9 min',
  },
  {
    slug: '/blog/fontaine-solaire-balcon',
    title: 'Fontaine solaire pour balcon : 5 modèles analysés',
    excerpt: 'Pompe avec ou sans batterie, poids de l\'eau, éclaboussures, hiver : de la pompe à 20 € à la cascade.',
    type: 'analyse',
    badge: 'Nouveau',
    tags: ['pratique'],
    publishedAt: '2026-12-03',
    readTime: '8 min',
  },
  {
    slug: '/blog/black-friday-kit-solaire-2026',
    title: 'Black Friday 2026 : kits solaires et batteries, les vraies bonnes affaires',
    excerpt: 'Prix Black Friday des kits, batteries, stations et accessoires comparés à leur prix des 3 derniers mois, avec sources, rentabilité et pièges à éviter.',
    type: 'analyse',
    badge: 'Black Friday',
    tags: ['achat', 'rentabilite'],
    publishedAt: '2026-11-18',
    readTime: '10 min',
  },
  // Articles récents (octobre 2026)
  {
    slug: '/blog/degradation-panneau-solaire-25-ans',
    title: 'Dégradation d\'un panneau solaire : que reste-t-il après 25 ans ?',
    excerpt: 'Taux de dégradation réels par technologie (PERC, TOPCon, back-contact), garanties constructeur et impact chiffré sur la rentabilité via pricing.ts.',
    type: 'analyse',
    badge: 'Nouveau',
    tags: ['comprendre', 'rentabilite'],
    publishedAt: '2026-10-23',
    readTime: '9 min',
  },
  {
    slug: '/etude/rentabilite-kit-solaire-balcon-departement',
    title: 'Carte : rentabilité d\'un kit solaire de balcon par département',
    excerpt: 'Production, économies et années de retour sur investissement d\'un kit d\'environ 500 Wc dans les 96 départements. Carte interactive, classement et données CC BY.',
    type: 'analyse',
    badge: 'Étude',
    tags: ['rentabilite', 'comprendre'],
    publishedAt: '2026-10-12',
    readTime: '7 min',
  },
  {
    slug: '/guide/demenager-kit-solaire-balcon',
    title: 'Déménager avec son kit solaire balcon : CACSI, résiliation',
    excerpt: 'Démontage, transport, résiliation du contrat d\'électricité et nouvelle déclaration CACSI à chaque changement d\'adresse.',
    type: 'guide',
    badge: 'Nouveau',
    tags: ['reglementation', 'pratique'],
    publishedAt: '2026-10-06',
    readTime: '9 min',
  },
  {
    slug: '/blog/panneau-solaire-balcon-voiture-electrique',
    title: 'Kit solaire balcon et voiture électrique : peut-on recharger ?',
    excerpt: 'Un kit de 300 à 1 600 W ne peut pas alimenter une wallbox (7,4 kW minimum). Ce qu\'il change vraiment sur la facture, chiffré via pricing.ts.',
    type: 'analyse',
    badge: 'Nouveau',
    tags: ['rentabilite', 'comprendre'],
    publishedAt: '2026-10-02',
    readTime: '8 min',
  },
  // Articles récents (septembre 2026)
  {
    slug: '/blog/prise-exterieure-etanche-kit-solaire',
    title: 'Prise extérieure étanche et rallonge pour kit solaire balcon',
    excerpt: 'IP44, IP66, disjoncteur différentiel 30 mA, câble H07RN-F : règles de sécurité et 5 produits Amazon pour brancher son kit dehors.',
    type: 'analyse',
    badge: 'Sécurité électrique',
    tags: ['installation', 'pratique'],
    publishedAt: '2026-09-29',
    readTime: '10 min',
  },
  {
    slug: '/blog/guirlande-solaire-balcon',
    title: 'Guirlande solaire balcon : 8 modèles qui tiennent l\'hiver',
    excerpt: 'Guinguette, fil de cuivre, Noël : autonomie réelle en décembre, recharge USB de secours et placement du panneau.',
    type: 'analyse',
    badge: 'Sélection 2026',
    tags: ['pratique'],
    publishedAt: '2026-09-27',
    readTime: '11 min',
  },
  {
    slug: '/blog/support-fixation-panneau-solaire-balcon',
    title: 'Support et fixation panneau solaire balcon : quel système choisir',
    excerpt: 'Quel support pour quel garde-corps (barreaux, verre, béton, fer forgé), vertical ou incliné, sécurité au vent.',
    type: 'analyse',
    badge: 'Sélection 2026',
    tags: ['installation', 'pratique'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-03',
    readTime: '12 min',
  },
  {
    slug: '/blog/wattmetre-prise-mesurer-consommation',
    title: 'Wattmètre prise : mesurer son talon avant d\'acheter un kit solaire',
    excerpt: 'Mesurer sa consommation de jour pour dimensionner son kit : méthode sur 24 h, précision en veille, alternative Linky.',
    type: 'analyse',
    badge: 'Nouveau',
    tags: ['debutant', 'optimisation'],
    publishedAt: '2026-09-27',
    readTime: '9 min',
  },
  {
    slug: '/blog/multi-panneaux-serie-parallele',
    title: 'Multi-panneaux solaires balcon : série ou parallèle ? Câblage et disjoncteur',
    excerpt: 'Série interdit, parallèle DC ou AC, micro-onduleur double-MPPT, câbles MC4, disjoncteur 16A : le guide pratique du câblage multi-panneaux pour balcon.',
    type: 'analyse',
    badge: 'Câblage',
    tags: ['technique', 'cablage', 'micro-onduleur', 'installation'],
    publishedAt: '2026-09-25',
    readTime: '10 min',
  },
  {
    slug: '/blog/panneau-solaire-location-meublee-airbnb',
    title: 'Kit solaire balcon en location meublée et Airbnb : ce que la loi autorise',
    excerpt: 'Locataire, propriétaire-hôte Airbnb : autorisations réelles, déclaration Enedis, ROI chiffré et avantage fiscal LMNP selon votre situation.',
    type: 'analyse',
    badge: 'Location',
    tags: ['locataire', 'reglementation', 'pratique', 'location'],
    publishedAt: '2026-09-22',
    readTime: '9 min',
  },
  {
    slug: '/blog/facture-edf-kit-solaire',
    title: 'Comment lire sa facture EDF avec un kit solaire balcon',
    excerpt: 'EDF ne mentionne pas votre kit sur la facture — voici ce qui change vraiment, comment mesurer vos économies réelles et ce que lit (ou non) votre Linky.',
    type: 'analyse',
    badge: 'Comprendre',
    tags: ['debutant', 'comprendre', 'edf'],
    publishedAt: '2026-08-25',
    readTime: '8 min',
  },
  // Articles récents (juillet 2026)
  {
    slug: '/blog/linky-panneau-solaire-injection',
    title: 'Linky et panneau solaire : injection, index, surplus (2026)',
    excerpt: 'Que voit vraiment le Linky ? Index injection vs soutirage, mythe du compteur à l\'envers, surplus cédé gratuitement, déclaration Enedis : tout expliqué simplement.',
    type: 'analyse',
    badge: 'Réglementation',
    tags: ['debutant', 'reglementation'],
    publishedAt: '2026-07-24',
    readTime: '9 min',
  },
  {
    slug: '/blog/production-solaire-ete-vs-hiver',
    title: 'Panneau solaire balcon : production été vs hiver (données réelles)',
    excerpt: 'Courbes mensuelles PVGIS pour 5 villes françaises. Le paradoxe chaleur estivale : pourquoi mai/juin est souvent plus efficace que juillet.',
    type: 'analyse',
    badge: 'Données réelles',
    tags: ['optimisation', 'debutant'],
    publishedAt: '2026-07-14',
    readTime: '9 min',
  },
  {
    slug: '/blog/combien-panneaux-solaires-balcon',
    title: 'Combien de panneaux solaires sur un balcon ? Règles et limites',
    excerpt: 'Pas de plafond légal en France : place, poids, circuit (repère 900 W), talon de consommation et démarches fixent le vrai nombre de panneaux.',
    type: 'analyse',
    badge: 'Réglementation',
    tags: ['reglementation', 'debutant'],
    publishedAt: '2026-06-26',
    readTime: '9 min',
  },
  {
    slug: '/blog/micro-onduleur-solaire-fonctionnement',
    title: 'Micro-onduleur solaire : rôle, choix, puissance (2026)',
    excerpt: 'Rôle, puissance et compatibilité avec vos panneaux, hors réseau, normes et pannes. 7 modèles (Hoymiles, APsystems, Enphase, Deye, EcoFlow).',
    type: 'analyse',
    badge: 'Guide technique',
    tags: ['optimisation', 'debutant'],
    publishedAt: '2026-06-06',
    readTime: '14 min',
  },
  {
    slug: '/blog/entretien-nettoyage-panneau-solaire-balcon',
    title: 'Entretien et nettoyage d\u2019un panneau solaire de balcon',
    excerpt: 'Fréquence, produits, erreurs à éviter, impact sur la production. Guide pratique avec checklist saisonnière.',
    type: 'analyse',
    badge: 'Guide pratique',
    tags: ['optimisation'],
    publishedAt: '2026-06-04',
    readTime: '9 min',
  },
  // Guides pratiques
  {
    slug: '/guide/panneau-solaire-balcon-debutant',
    title: 'Panneau solaire balcon : le guide complet pour débutants',
    excerpt: 'Tout ce qu\'il faut savoir avant de se lancer : principes, coûts, production, installation.',
    type: 'guide',
    badge: 'Guide essentiel',
    tags: ['debutant', 'guide'],
    publishedAt: '2026-03-18',
    readTime: '15 min',
  },
  {
    slug: '/guide/panneau-solaire-balcon-locataire',
    title: 'Panneau solaire balcon locataire : droits, règles et astuces',
    excerpt: 'Ce que vous pouvez faire en tant que locataire, sans autorisation du propriétaire.',
    type: 'guide',
    badge: 'Locataires',
    tags: ['reglementation', 'guide'],
    publishedAt: '2026-03-20',
    readTime: '8 min',
  },
  {
    slug: '/guide/installer-kit-solaire-balcon',
    title: 'Installer un kit solaire balcon : étapes, fixation, prise',
    excerpt: 'Check-list, 8 étapes, fixation selon le garde-corps, branchement sécurisé, déclaration Enedis et erreurs à éviter.',
    type: 'guide',
    badge: 'Installation',
    tags: ['installation', 'guide'],
    publishedAt: '2026-03-28',
    readTime: '8 min',
  },
  {
    slug: '/guide/orientation-panneau-solaire-balcon',
    title: 'Quelle orientation pour un panneau solaire de balcon ?',
    excerpt: 'Sud, sud-est, ouest, nord : l\'impact réel de l\'orientation sur votre production.',
    type: 'guide',
    badge: 'Orientation',
    tags: ['optimisation', 'guide'],
    publishedAt: '2026-03-29',
    readTime: '8 min',
  },
  {
    slug: '/guide/reglementation-panneau-solaire-balcon-2026',
    title: 'Panneau solaire balcon 2026 : faut-il le déclarer ?',
    excerpt: 'Norme NF C 15-100, CACSI Enedis, copropriété, repère 900 W : tout ce que dit la loi.',
    type: 'guide',
    badge: 'Réglementation',
    tags: ['reglementation', 'guide'],
    publishedAt: '2026-04-14',
    readTime: '9 min',
  },
  {
    slug: '/guide/panneau-solaire-copropriete',
    title: 'Panneau solaire en copropriété : balcon, vote AG et modèle',
    excerpt: 'Sol, garde-corps ou toiture : quand l\'AG doit voter (art. 24 k, 25 b), modèle de résolution, recours en cas de refus.',
    type: 'guide',
    badge: 'Copropriété',
    tags: ['reglementation', 'guide'],
    publishedAt: '2026-04-17',
    readTime: '8 min',
  },
  {
    slug: '/guide/achat-groupe-kit-solaire',
    title: 'Achat groupé de kits solaires : comment ça marche',
    excerpt: 'Qui organise, les étapes, ce qui est inclus, les prix constatés et la rentabilité, avec l’exemple de Kerwatt dans les Côtes-d’Armor.',
    type: 'guide',
    badge: 'Achat groupé',
    tags: ['guide'],
    publishedAt: '2026-10-27',
    readTime: '7 min',
  },
  {
    slug: '/guide/declaration-cacsi-enedis-panneau-solaire',
    title: 'Déclaration CACSI Enedis : le guide pas à pas',
    excerpt: 'La procédure complète pour déclarer votre kit à Enedis. Avec modèles de lettres prêts à copier (assurance, propriétaire, relance Enedis).',
    type: 'guide',
    badge: 'Démarches Enedis',
    tags: ['reglementation', 'guide'],
    publishedAt: '2026-04-23',
    updatedAt: '2026-04-28',
    readTime: '12 min',
  },
  // Analyses / blog
  {
    slug: '/guide/panneau-solaire-assurance-balcon',
    title: 'Panneau solaire balcon : que couvre votre assurance ?',
    excerpt: 'Gr\u00eale, vol, chute, RC. Ce qu\u2019il faut d\u00e9clarer et ce qui est garanti.',
    type: 'guide',
    badge: 'Assurance',
    tags: ['reglementation'],
    publishedAt: '2026-06-03',
    readTime: '8 min',
  },
  {
    slug: '/blog/bilan-6-mois-kit-solaire',
    title: 'Bilan sur 6 mois : ce que produit vraiment un kit solaire balcon',
    excerpt: 'Production simulée mois par mois, économies selon la saison et retours d’utilisateurs publiés.',
    type: 'analyse',
    badge: 'Simulation',
    tags: ['rentabilite'],
    publishedAt: '2026-05-27',
    readTime: '9 min',
  },
  {
    slug: '/guide/optimiser-autoconsommation-solaire',
    title: 'Autoconsommation solaire : comment \u00e7a marche et comment l\u2019optimiser',
    excerpt: 'Le principe (talon, surplus, CACSI), puis 8 astuces pour passer de 40 % \u00e0 85 % d\u2019autoconsommation.',
    type: 'guide',
    badge: 'Optimisation',
    tags: ['optimisation'],
    publishedAt: '2026-05-25',
    readTime: '14 min',
  },
  {
    slug: '/blog/prises-connectees-suivi-solaire',
    title: 'Meilleures prises connect\u00e9es pour suivi solaire 2026',
    excerpt: 'Tapo P110, Shelly, Meross : les prises pour mesurer votre production en temps r\u00e9el.',
    type: 'analyse',
    badge: 'S\u00e9lection 2026',
    tags: ['optimisation'],
    publishedAt: '2026-05-20',
    readTime: '8 min',
  },
  {
    slug: '/blog/talon-consommation-solaire',
    title: 'Talon de consommation : comment le calculer et l\'effacer avec le solaire',
    excerpt: 'Le bruit de fond électrique coûte 300-900 €/an. Comment le mesurer avec Linky et le couvrir avec un kit solaire.',
    type: 'analyse',
    badge: 'Comprendre',
    tags: ['debutant', 'rentabilite'],
    publishedAt: '2026-05-10',
    readTime: '10 min',
  },
  {
    slug: '/blog/combien-rapporte-panneau-solaire-balcon',
    title: 'Combien rapporte un panneau solaire de balcon ? Calcul réel',
    excerpt: 'Analyse chiffrée de la rentabilité selon la région, l\'orientation et le modèle.',
    type: 'analyse',
    badge: 'Analyse chiffrée',
    tags: ['rentabilite'],
    publishedAt: '2026-03-21',
    readTime: '10 min',
  },
  {
    slug: '/blog/kit-solaire-plug-and-play-arnaque',
    title: 'Kit solaire plug-and-play : arnaque ou bon investissement ?',
    excerpt: 'Analyse honnête du marché en 2026 : vraies arnaques, idées reçues, ROI réel.',
    type: 'analyse',
    badge: 'Analyse',
    tags: ['debutant', 'rentabilite'],
    publishedAt: '2026-04-19',
    readTime: '10 min',
  },
  {
    slug: '/blog/lampes-solaires-balcon-2026',
    title: 'Lampes solaires balcon : 9 modèles sélectionnés (2026)',
    excerpt: 'Appliques, projecteurs, lanternes, lampes de table : 9 modèles Amazon vérifiés en décembre 2026.',
    type: 'analyse',
    badge: 'Sélection 2026',
    tags: ['optimisation'],
    publishedAt: '2026-04-22',
    readTime: '10 min',
  },
  {
    slug: '/blog/batteries-portables-solaires-comparatif',
    title: 'Batteries portables solaires 2026 : EcoFlow, Bluetti, Jackery comparés',
    excerpt: '6 modèles comparés en détail : capacité, puissance, usages réels.',
    type: 'analyse',
    badge: 'Comparatif 2026',
    tags: ['optimisation'],
    publishedAt: '2026-04-21',
    readTime: '10 min',
  },
  {
    slug: '/blog/mini-kits-solaires-amazon',
    title: 'Mini kits solaires Amazon < 300 euros : notre sélection 2026',
    excerpt: 'Analyse honnête des mini kits disponibles sur Amazon : pièges à éviter et 5 modèles qui valent le coup.',
    type: 'analyse',
    badge: 'Sélection Amazon',
    tags: ['debutant', 'rentabilite'],
    publishedAt: '2026-04-20',
    readTime: '9 min',
  },
];

const FILTERS = [
  { id: 'all', label: 'Tout voir', emoji: '✨' },
  { id: 'debutant', label: 'Je débute', emoji: '🌱' },
  { id: 'installation', label: 'Installation', emoji: '🔧' },
  { id: 'reglementation', label: 'Réglementation', emoji: '⚖️' },
  { id: 'rentabilite', label: 'Rentabilité', emoji: '💶' },
  { id: 'optimisation', label: 'Optimiser', emoji: '📈' },
];

export default function ToutSavoirPage() {
  const [filter, setFilter] = useState<string>('all');

  // Date de référence : aujourd'hui (on sort le badge "Nouveau" pendant 14 jours)
  const NOW = Date.now();
  const NEW_THRESHOLD_DAYS = 14;
  const UPDATED_THRESHOLD_DAYS = 30;

  const isNew = (dateIso: string) => {
    const diff = (NOW - new Date(dateIso).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= NEW_THRESHOLD_DAYS;
  };
  const isUpdated = (dateIso?: string) => {
    if (!dateIso) return false;
    const diff = (NOW - new Date(dateIso).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= UPDATED_THRESHOLD_DAYS;
  };

  const filteredArticles = (filter === 'all'
    ? ARTICLES
    : ARTICLES.filter(a => a.tags.includes(filter))
  )
    .slice()
    .sort((a, b) => {
      // Tri par date la plus récente (publishedAt ou updatedAt, on prend le max)
      const aDate = Math.max(new Date(a.publishedAt).getTime(), a.updatedAt ? new Date(a.updatedAt).getTime() : 0);
      const bDate = Math.max(new Date(b.publishedAt).getTime(), b.updatedAt ? new Date(b.updatedAt).getTime() : 0);
      return bDate - aDate;
    });

  return (
    <section className="section-padding">
      <div className="container-brand max-w-4xl">
        <div className="text-center mb-8">
          <div className="badge-green mb-4 inline-block">Ressources</div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            Tout savoir sur le solaire de balcon
          </h1>
          <p className="text-lg text-charcoal-light max-w-2xl mx-auto">
            Guides pratiques, analyses chiffrées, réglementation : toutes les réponses à vos questions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                filter === f.id
                  ? 'bg-green text-white shadow-brand'
                  : 'bg-cream text-charcoal-light hover:bg-cream-dark'
              }`}
            >
              <span className="mr-1.5">{f.emoji}</span>
              {f.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-stone text-center mb-6">
          {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
          {filter !== 'all' && ` dans « ${FILTERS.find(f => f.id === filter)?.label} »`}
        </p>

        <div className="space-y-4 mb-12">
          {filteredArticles.map((a) => (
            <Link
              key={a.slug}
              href={a.slug}
              className="card-lg block hover:shadow-brand-lg transition-all duration-300 group"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                      a.type === 'guide' ? 'bg-green text-white' : 'bg-amber text-white'
                    }`}>
                      {a.type === 'guide' ? 'Guide pratique' : 'Analyse'}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                      a.type === 'guide' ? 'bg-green-pale text-green' : 'bg-amber-pale text-amber-dark'
                    }`}>
                      {a.badge}
                    </span>
                    {isNew(a.publishedAt) && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-green text-white animate-pulse">
                        🆕 Nouveau
                      </span>
                    )}
                    {!isNew(a.publishedAt) && isUpdated(a.updatedAt) && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-amber-pale text-amber-dark">
                        ✨ Mis à jour
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg md:text-xl group-hover:text-green transition-colors mb-2 leading-tight">
                    {a.title}
                  </h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">{a.excerpt}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-stone">
                    <span>{new Date(a.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    <span>&middot;</span>
                    <span>{a.readTime}</span>
                  </div>
                </div>
              </div>
              <span className="text-green font-semibold text-sm mt-3 inline-block">
                {a.type === 'guide' ? 'Lire le guide' : 'Lire l\'analyse'} →
              </span>
            </Link>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="card-lg text-center mb-12">
            <p className="text-charcoal-light">Aucun article ne correspond à ce filtre pour le moment.</p>
            <button
              onClick={() => setFilter('all')}
              className="text-green font-semibold text-sm mt-3 hover:underline"
            >
              Voir tous les articles →
            </button>
          </div>
        )}

        <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
          <p className="font-semibold text-lg mb-2">Prêt à passer au solaire ?</p>
          <p className="text-sm text-charcoal-light mb-4">Calculez vos économies en 30 secondes.</p>
          <Link href="/calculateur" className="btn-primary inline-flex">
            Calculer mes économies →
          </Link>
        </div>
      </div>
    </section>
  );
}
