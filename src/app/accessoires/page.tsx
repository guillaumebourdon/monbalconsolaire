'use client';

import { SchemaCollectionPage, SchemaItemList } from '@/components/SchemaMarkup';
import { useState } from 'react';
import Link from 'next/link';
import { BUY, type BuyLink } from '@/lib/affiliate';
import { AffLink } from '@/components/ui/AffLink';

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  badge: string;
  tags: string[];
  readTime: string;
  /** Produits cités dans l'extrait, avec leur lien marchand (affilié) */
  buys?: BuyLink[];
  priceRange?: string;
  publishedAt: string;
  updatedAt?: string;
}

const ARTICLES: Article[] = [
  {
    slug: '/blog/arrosage-automatique-solaire-balcon',
    title: 'Arrosage automatique solaire pour balcon : 6 kits analys\u00e9s',
    excerpt: 'Arroser ses jardini\u00e8res sans robinet ni prise : r\u00e9servoir, hauteur de pompage, anti-siphon, hiver. Gardena AquaBloom, RainPoint, Beday, KINEVI.',
    badge: 'Nouveau',
    tags: ['objets', 'amazon'],
    publishedAt: '2026-12-03',
    readTime: '9 min',
    priceRange: '28-159 \u20ac',
  },
  {
    slug: '/blog/fontaine-solaire-balcon',
    title: 'Fontaine solaire pour balcon : 5 mod\u00e8les analys\u00e9s',
    excerpt: 'Pompe avec ou sans batterie, poids de l\u2019eau, \u00e9claboussures, hiver : de la pompe \u00e0 20 \u20ac \u00e0 la cascade pr\u00eate \u00e0 poser.',
    badge: 'Nouveau',
    tags: ['objets', 'amazon'],
    publishedAt: '2026-12-03',
    readTime: '8 min',
    priceRange: '20-135 \u20ac',
  },
  {
    slug: '/blog/prise-exterieure-etanche-kit-solaire',
    title: 'Prise ext\u00e9rieure \u00e9tanche et rallonge pour kit solaire balcon',
    excerpt: 'IP44, IP66, diff\u00e9rentiel 30 mA, c\u00e2ble H07RN-F : les r\u00e8gles de s\u00e9curit\u00e9 et 5 produits pour brancher son kit dehors.',
    badge: 'S\u00e9curit\u00e9',
    tags: ['essentiels', 'amazon'],
    publishedAt: '2026-09-29',
    updatedAt: '2026-12-03',
    readTime: '10 min',
    priceRange: '8-53 \u20ac',
  },
  {
    slug: '/blog/guirlande-solaire-balcon',
    title: 'Guirlande solaire balcon : 8 mod\u00e8les qui tiennent l\u2019hiver',
    excerpt: 'Guinguette, fil de cuivre, No\u00ebl : autonomie r\u00e9elle en d\u00e9cembre, recharge USB de secours et placement du panneau.',
    badge: 'S\u00e9lection 2026',
    tags: ['eclairage', 'amazon'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-03',
    readTime: '11 min',
    priceRange: '20-50 \u20ac',
  },
  {
    slug: '/blog/support-fixation-panneau-solaire-balcon',
    title: 'Support et fixation panneau solaire balcon',
    excerpt: 'Quel support pour quel garde-corps (barreaux, verre, b\u00e9ton, fer forg\u00e9), vertical ou inclin\u00e9, s\u00e9curit\u00e9 au vent. 6 supports Amazon v\u00e9rifi\u00e9s en d\u00e9cembre 2026.',
    badge: 'S\u00e9lection 2026',
    tags: ['essentiels', 'amazon'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-03',
    readTime: '12 min',
    priceRange: '28-103 \u20ac',
  },
  {
    slug: '/blog/wattmetre-prise-mesurer-consommation',
    title: 'Wattm\u00e8tre prise : mesurer son talon avant d\u2019acheter',
    excerpt: 'Brennenstuhl PM 231 E (FR), Chacon EcoWatt, Tapo P110 : lequel mesure vraiment les veilles, et comment dimensionner son kit.',
    badge: 'Avant d\u2019acheter',
    tags: ['essentiels', 'amazon'],
    publishedAt: '2026-09-27',
    updatedAt: '2026-12-03',
    readTime: '9 min',
    priceRange: '11-30 \u20ac',
    buys: [BUY.wattmetreAmazon],
  },
  {
    slug: '/blog/prises-connectees-suivi-solaire',
    title: 'Meilleures prises connect\u00e9es pour suivi solaire 2026',
    excerpt: 'Tapo P110, Shelly Plug PM Gen3, Tapo P410M, Meross : comparatif des prises pour mesurer votre production en temps r\u00e9el.',
    badge: 'S\u00e9lection 2026',
    tags: ['essentiels'],
    publishedAt: '2026-05-20',
    updatedAt: '2026-12-03',
    readTime: '8 min',
    priceRange: '11-36 \u20ac',
    buys: [BUY.tapoP110Amazon, BUY.shellyPlugManoMano],
  },
  {
    slug: '/blog/mini-kits-solaires-amazon',
    title: 'Mini kits solaires Amazon < 300 € : lesquels valent le coup ?',
    excerpt: 'Analyse honnête des mini kits disponibles sur Amazon : pièges à éviter, sélection des 5 modèles qui tiennent leurs promesses.',
    badge: 'Sélection Amazon',
    tags: ['amazon'],
    publishedAt: '2026-04-20',
    updatedAt: '2026-12-03',
    readTime: '9 min',
    priceRange: '180-320 €',
  },
  {
    slug: '/blog/batteries-portables-solaires-comparatif',
    title: 'Batteries portables solaires : comparatif 2026 (EcoFlow, Bluetti, Jackery)',
    excerpt: '6 stations comparées (EcoFlow, Bluetti, Jackery, Anker) et les batteries de balcon fixes. Disponibilités Amazon vérifiées en décembre 2026.',
    badge: 'Comparatif 2026',
    tags: ['batteries'],
    publishedAt: '2026-04-21',
    updatedAt: '2026-12-03',
    readTime: '10 min',
    priceRange: '299-1 099 €',
  },
  {
    slug: '/blog/lampes-solaires-balcon-2026',
    title: 'Lampes solaires extérieures pour balcon : 9 modèles sélectionnés',
    excerpt: 'Appliques, projecteurs, lanternes, lampes de table : 9 modèles Amazon vérifiés en décembre 2026, avec leurs vrais chiffres (mAh, lumens, IP).',
    badge: 'Sélection 2026',
    tags: ['eclairage'],
    publishedAt: '2026-04-22',
    updatedAt: '2026-12-03',
    readTime: '10 min',
    priceRange: '7-50 €',
  },
];

const FILTERS = [
  { id: 'all', label: 'Tout voir', emoji: '✨' },
  { id: 'essentiels', label: 'Essentiels', emoji: '🔌' },
  { id: 'amazon', label: 'Amazon', emoji: '📦' },
  { id: 'batteries', label: 'Batteries portables', emoji: '🔋' },
  { id: 'eclairage', label: 'Éclairage solaire', emoji: '💡' },
  { id: 'objets', label: 'Arrosage et fontaine', emoji: '🌿' },
];

export default function AccessoiresPage() {
  const [filter, setFilter] = useState<string>('all');

  const NOW = Date.now();
  const isNew = (dateIso: string) => {
    const diff = (NOW - new Date(dateIso).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 14;
  };
  const isUpdated = (dateIso?: string) => {
    if (!dateIso) return false;
    const diff = (NOW - new Date(dateIso).getTime()) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  };

  const filteredArticles = (filter === 'all' ? ARTICLES : ARTICLES.filter(a => a.tags.includes(filter)))
    .slice()
    .sort((a, b) => {
      const aDate = Math.max(new Date(a.publishedAt).getTime(), a.updatedAt ? new Date(a.updatedAt).getTime() : 0);
      const bDate = Math.max(new Date(b.publishedAt).getTime(), b.updatedAt ? new Date(b.updatedAt).getTime() : 0);
      return bDate - aDate;
    });

  return (
    <section className="section-padding">
      <SchemaCollectionPage name="Accessoires pour kit solaire de balcon" url="https://monbalconsolaire.fr/accessoires" dateModified="2026-12-03" />
      <SchemaItemList
        name="Accessoires pour kit solaire de balcon"
        url="https://monbalconsolaire.fr/accessoires"
        items={ARTICLES.map(a => ({ name: a.title, url: `https://monbalconsolaire.fr${a.slug}` }))}
      />
      <div className="container-brand max-w-4xl">
        <div className="text-center mb-8">
          <div className="badge-green mb-4 inline-block">Accessoires &amp; compléments</div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Accessoires pour votre kit solaire</h1>
          <p className="text-lg text-charcoal-light max-w-2xl mx-auto">
            Prises connectées, supports, rallonges étanches, mais aussi lampes, arrosage et fontaine solaires : l'équipement du balcon, avec des fiches Amazon vérifiées le 3 décembre 2026.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                filter === f.id ? 'bg-green text-white shadow-brand' : 'bg-cream text-charcoal-light hover:bg-cream-dark'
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
            <div key={a.slug}>
            <Link href={a.slug} className="card-lg block hover:shadow-brand-lg transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-amber text-white">Accessoires</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-pale text-amber-dark">{a.badge}</span>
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
                  <h3 className="font-bold text-lg md:text-xl group-hover:text-green transition-colors mb-2 leading-tight">{a.title}</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">{a.excerpt}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-stone">
                    <span>{new Date(a.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    <span>&middot;</span>
                    <span>{a.readTime}</span>
                    {a.priceRange && <span className="font-mono font-semibold text-charcoal">{a.priceRange}</span>}
                  </div>
                </div>
              </div>
              <span className="text-green font-semibold text-sm mt-3 inline-block">Lire l'article &rarr;</span>
            </Link>
            {a.buys && (
              <p className="text-sm mt-2 px-2 flex flex-wrap gap-x-4 gap-y-1 items-center">
                {a.buys.map((b) => (
                  <AffLink key={b.url} item={b} position="hub-accessoires">{b.product} sur {b.merchant} &rarr;</AffLink>
                ))}
                <span className="text-[10px] text-stone">liens commerciaux</span>
              </p>
            )}
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="card-lg text-center mb-12">
            <p className="text-charcoal-light">Cette catégorie arrive très bientôt.</p>
            <button onClick={() => setFilter('all')} className="text-green font-semibold text-sm mt-3 hover:underline">Voir tous les articles &rarr;</button>
          </div>
        )}

        <section className="mb-12">
          <h2 className="text-2xl font-extrabold mb-2">Par o&ugrave; commencer&nbsp;?</h2>
          <p className="text-sm text-charcoal-light leading-relaxed mb-6">
            Un kit plug-and-play fonctionne sans accessoire. Trois achats &agrave; petit prix servent pourtant &agrave; presque tout le monde&nbsp;; le reste d&eacute;pend de votre situation.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            {[
              { t: 'Mesurer', d: 'Une prise connectée avec mesure (Tapo P110 en version FR) ou un wattmètre à prise française type E, branché entre le kit et la prise murale : vous voyez ce que le panneau produit vraiment.', href: '/blog/prises-connectees-suivi-solaire', l: 'Comparatif des prises connectées' },
              { t: 'Brancher dehors', d: 'Si la prise est à l’intérieur, une rallonge ou une prise extérieure IP44 au minimum, sur un circuit protégé par un différentiel 30 mA. Jamais de multiprise ni de rallonge d’intérieur.', href: '/blog/prise-exterieure-etanche-kit-solaire', l: 'Prise et rallonge étanches' },
              { t: 'Fixer', d: 'Un support adapté à votre garde-corps ou au sol, lesté ou fixé contre le vent. Un panneau incliné produit plus qu’un panneau vertical, mais prend plus de place.', href: '/blog/support-fixation-panneau-solaire-balcon', l: 'Choisir son support' },
            ].map((e) => (
              <div key={e.t} className="card border-l-4 border-l-green">
                <h3 className="font-bold text-sm mb-1">{e.t}</h3>
                <p className="text-xs text-charcoal-light leading-relaxed mb-2">{e.d}</p>
                <Link href={e.href} className="text-xs text-green font-semibold hover:underline">{e.l} &rarr;</Link>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card border-l-4 border-l-amber">
              <h3 className="font-bold text-sm mb-1">Selon les cas&nbsp;: un parafoudre</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">Utile dans les r&eacute;gions orageuses pour prot&eacute;ger le micro-onduleur. Un parafoudre de type 2 (norme NF EN 61643-11) se pose dans le tableau &eacute;lectrique, par un &eacute;lectricien.</p>
            </div>
            <div className="card border-l-4 border-l-amber">
              <h3 className="font-bold text-sm mb-1">Rarement&nbsp;: un kit de nettoyage</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">La pluie suffit en g&eacute;n&eacute;ral. En zone poussi&eacute;reuse ou apr&egrave;s les pollens, de l&apos;eau claire et une microfibre&nbsp;; jamais de haute pression ni de produit abrasif.</p>
            </div>
          </div>
        </section>

        <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
          <p className="font-semibold text-lg mb-2">Votre balcon est-il adapté au solaire ?</p>
          <p className="text-sm text-charcoal-light mb-4">Calculez votre production potentielle avant d'investir dans des accessoires.</p>
          <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes économies &rarr;</Link>
        </div>

        <p className="text-xs text-stone leading-relaxed mt-8">
          <strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s (Amazon, ManoMano). Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos s&eacute;lections.
        </p>
      </div>
    </section>
  );
}
