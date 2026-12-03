import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { zendureUrl, BUY } from '@/lib/affiliate';
import { AffLink } from '@/components/ui/AffLink';
import { withCanonicalOg } from '@/lib/metadata';
import { SOLARCOOP } from '@/lib/affiliate';
import { PRODUCTS, priceLabel, type ProductId } from '@/data/products';
import { calculateProductionKwh, calculateFirstYearSavings, calculateROIYears, calculateTotalSavings25Years, AUTOCONSO_BATTERY, KWH_PRICE_LABEL, KWH_PRICE_SHORT, KWH_PRICE_SINCE, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL } from '@/lib/pricing';

// Exemple de calcul : pack Zendure SolarFlow 800 Pro 2 + 2 × 500 W (959 €, prix vérifié le 23/11/2026).
// Le pack 800 Plus (719 € le 05/11/2026) est épuisé chez Zendure (constaté le 23/11/2026).
const fr = (n: number) => n.toLocaleString('fr-FR');
const ZENDURE_PACK = { kitPriceEur: 959, kitPowerWc: 1000, hasBattery: true };
const zendure = {
  price: ZENDURE_PACK.kitPriceEur,
  production: calculateProductionKwh(ZENDURE_PACK),
  savings: Math.round(calculateFirstYearSavings(ZENDURE_PACK)),
  roi: calculateROIYears(ZENDURE_PACK),
  total25: Math.round(calculateTotalSavings25Years(ZENDURE_PACK)),
};

// Kits Solarcoop : prix de src/data/products.ts, ROI calculé avec src/lib/pricing.ts (méthode standard).
const roiLabel = (id: ProductId) => `${fr(calculateROIYears({ kitPriceEur: PRODUCTS[id].priceEur, kitPowerWc: PRODUCTS[id].powerWc }))} ans`;

export const metadata: Metadata = withCanonicalOg({
  title: 'Meilleur kit solaire pour terrasse 2026 : comparatif complet',
  description: 'Quel kit solaire plug-and-play choisir pour une terrasse ? Comparatif 2026 : Sunology, Beem, Zendure, Jackery, Bluetti. Pose au sol, multi-panneaux, ROI.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/comparatif/meilleur-kit-solaire-terrasse-2026',
  },
});

const faqData = [
  {
    question: 'Quelle est la différence entre un kit solaire pour terrasse et pour balcon ?',
    answer: 'Sur un balcon, l\'espace est limité (1-2 panneaux max, souvent en appui sur le garde-corps). Sur une terrasse, vous avez plus de surface, vous pouvez poser au sol avec l\'inclinaison optimale (30-35°), installer 2 à 4 panneaux, et ajouter du stockage. La terrasse offre généralement un meilleur potentiel solaire grâce à moins d\'ombres portées et une orientation optimisable.',
  },
  {
    question: 'Combien de panneaux solaires peut-on installer sur une terrasse ?',
    answer: 'Aucun texte ne fixe un nombre maximal de panneaux. Le seuil de 3 kWc qui revient souvent n\'est pas une recommandation ADEME ou AFNOR : c\'est un seuil administratif. Sous 3 kWc et 1,80 m de hauteur, une installation au sol est dispensée de formalité d\'urbanisme (art. R421-2 du code de l\'urbanisme ; au-delà, déclaration préalable en mairie). Côté Enedis, une déclaration gratuite est obligatoire (CACSI si le kit est réglé en zéro injection, sinon cession gratuite du surplus, 3 kW maximum) ; Enedis prévoit une dispense de Consuel pour les kits déjà assemblés et conformes à la norme NF EN 50549-1-4, sur attestation. Côté électrique, un kit branché sur prise reste de l\'ordre de 900 W par circuit 16 A dédié avec différentiel 30 mA (recommandation courante, pas une limite légale) ; au-delà, un circuit dédié posé par un électricien. En pratique, 2 panneaux (800-900 Wc) sont le bon compromis pour une terrasse standard : production suffisante, budget maîtrisé, et seule la CACSI à faire.',
  },
  {
    question: 'Faut-il un permis pour installer des panneaux sur une terrasse ?',
    answer: 'Non, tant que les panneaux sont posés au sol (pas surélevés de plus de 1,80 m) et que la puissance reste sous 3 kWc. Vous devez simplement déclarer l\'installation à Enedis (CACSI si elle n\'injecte pas, ou cession gratuite du surplus ; démarche en ligne gratuite). En copropriété, vérifiez le règlement pour les parties communes.',
  },
  {
    question: 'Quel est le meilleur kit solaire pour une terrasse en 2026 ?',
    answer: 'Le pack Zendure SolarFlow 800 Plus + 2 panneaux de 500 W (719 € au 5 novembre 2026) est épuisé chez Zendure (constaté le 23/11/2026). En stock, le pack SolarFlow 800 Pro 2 + 2 panneaux de 500 W (959 € au 23 novembre 2026) offre 1 000 W et une batterie de 1,92 kWh intégrée, pour un ROI d\'environ 4,7 ans à Lyon plein sud. Si vous voulez la simplicité absolue, 2 Sunology PLAY (ex-PLAY 2, 515 W chacun, 1 198 €) sont aussi un bon choix : installation en 2 minutes, zéro configuration, ROI d\'environ 6,2 ans.',
  },
  {
    question: 'La pose au sol est-elle aussi efficace que la fixation murale ?',
    answer: 'Souvent plus efficace. Au sol, vous pouvez incliner le panneau à l\'angle optimal (30-35°) et l\'orienter librement vers le sud. Sur un mur ou un garde-corps, l\'angle et l\'orientation sont imposés par la structure. Seul inconvénient du sol : plus de risque de salissure (poussière, feuilles) et de prise au vent.',
  },
];

// Prix vérifiés le 05/11/2026 (src/data/products.ts) ; ROI calculés avec src/lib/pricing.ts
// (Lyon, sud, PR 0,85, autoconsommation 85 % sans batterie / 95 % avec, tarif réglementé en vigueur,
// inflation 3,3 %/an, dégradation 0,5 %/an).
const setups = [
  {
    titre: '1 panneau (500-515 W)',
    budget: '429-690 €',
    surface: '~2 m²',
    production: '510-525 kWh/an (Lyon, sud)',
    ideal: 'Petite terrasse, premier achat, budget limité',
    kits: [
      { name: 'Beem On 500 Wc', power: '500 Wc', price: '429 €', roi: '4,7 ans', avantage: 'Meilleur prix (0,86 €/Wc) ; précommande chez Beem (expédition à partir de janvier 2027), 3 jours ouvrés chez Leroy Merlin', slug: '/avis/beem-on-500w' },
      { name: 'Solarcoop Kit Essentiel 1 panneau', power: '500 Wc', price: priceLabel('solarcoop-essentiel-1'), roi: roiLabel('solarcoop-essentiel-1'), avantage: '0,86 €/Wc, à égalité avec le Beem On ; panneau JA Solar JAM60D41-500/LB bifacial biverre, support réglable 20-36° (inclinaison à adapter selon la saison) à fixer au sol, ou à lester d\'au moins 80 kg ; micro-onduleur Hoymiles HiFlow 800 ; coopérative citoyenne, livraison 50 € par commande', slug: SOLARCOOP.essentiel1, external: true },
      { name: 'Sunology PLAY (ex-PLAY 2)', power: '515 W', price: '599 €', roi: '6,2 ans', avantage: 'Installation 1 min, WiFi natif, en stock', slug: '/avis/sunology-play-2' },
      { name: 'Sunethic F500', power: '500 Wc', price: '690 €', roi: '7,3 ans', avantage: 'Made in France, bifacial', slug: '/avis/sunethic-f500' },
    ],
  },
  {
    titre: '2 panneaux (1 000 Wc environ)',
    budget: '690-1 198 €',
    surface: '~4 m²',
    production: '1 020-1 050 kWh/an (Lyon, sud)',
    ideal: 'Foyer qui consomme beaucoup en journée (talon de consommation élevé) : sinon, un seul panneau est souvent plus rentable',
    kits: [
      { name: 'Zendure SolarFlow 800 Pro 2 + 2\u00d7500 W', power: '1 000 Wc + batterie 1,92 kWh', price: '959 €', roi: '4,7 ans', avantage: 'Batterie intégrée (autoconsommation 95 %) ; prix constaté le 23/11/2026 ; remplace le pack 800 Plus, épuisé chez Zendure', slug: '/comparatif/kit-solaire-batterie-2026' },
      { name: 'Solarcoop Kit Essentiel 2 panneaux', power: '1 000 Wc (micro-onduleur 800 VA)', price: priceLabel('solarcoop-essentiel-2'), roi: roiLabel('solarcoop-essentiel-2'), avantage: 'Meilleur ratio \u20ac/Wc de ce tableau (0,69 \u20ac/Wc) ; version 2 panneaux du kit Essentiel : 2 panneaux JA Solar JAM60D41-500/LB bifaciaux, branchés en série sur un micro-onduleur Hoymiles HiFlow 800, supports réglables 20-36° à fixer au sol ou à lester (au moins 80 kg par panneau) ; livraison 50 € par commande', slug: SOLARCOOP.essentiel2, external: true },
      { name: '2\u00d7 Beem On 500 Wc', power: '1 000 Wc', price: '858 €', roi: '4,7 ans', avantage: '0,86 \u20ac/Wc ; en précommande', slug: '/avis/beem-on-500w' },
      { name: '2\u00d7 Sunology PLAY (ex-PLAY 2)', power: '1 030 W', price: '1 198 €', roi: '6,2 ans', avantage: 'Simplicité absolue, 2 prises, zéro config', slug: '/avis/sunology-play-2' },
    ],
  },
  {
    titre: '2 panneaux + batterie de 2,5 kWh',
    budget: '959-1 079 €',
    surface: '~4 m²',
    production: '~920 kWh/an (Lyon, sud) + stockage pour le soir',
    ideal: 'Grande terrasse, autoconsommation maximale, consommation le soir',
    kits: [
      { name: 'Jackery SolarVault 3 Pro + 2\u00d7450 W', power: '900 Wc + 2,52 kWh', price: '839 €', roi: '4,6 ans', avantage: 'Batterie LFP 2,52 kWh extensible, 4 MPPT ; prix promotionnel constaté le 20/11/2026', slug: '/avis/jackery-solarvault-3-pro' },
      { name: 'Bluetti Balco 260 + 2\u00d7450 W', power: '900 Wc + 2,56 kWh', price: '1 019 €', roi: '5,5 ans', avantage: 'Tout-en-un IP65, batterie 2,56 kWh extensible ; prix promotionnel constaté le 20/11/2026', slug: '/avis/bluetti-balco-260' },
    ],
  },
];

export default function MeilleurKitTerrasse2026Page() {
  return (
    <>
      <SchemaArticle
        title="Meilleur kit solaire pour terrasse 2026 : comparatif complet"
        description="Comparatif des meilleurs kits solaires plug-and-play pour terrasse en 2026."
        url="https://monbalconsolaire.fr/comparatif/meilleur-kit-solaire-terrasse-2026"
        datePublished="2026-05-13"
        dateModified="2026-12-03"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Kit solaire terrasse 2026' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Kit solaire terrasse 2026' }]} />

          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Comparatif 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Meilleur kit solaire pour terrasse 2026 : comparatif complet
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Une terrasse, c&apos;est l&apos;endroit <strong>idéal</strong> pour le solaire plug-and-play : plus d&apos;espace qu&apos;un balcon, possibilité de poser au sol avec l&apos;inclinaison optimale, et souvent moins d&apos;ombres. Voici les meilleurs setups selon votre surface, votre budget et vos objectifs.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone flex-wrap">
              <span>13 mai 2026</span>
              <span>&middot;</span>
              <span>10 min de lecture</span>
              <span>&middot;</span>
              <span className="inline-block bg-green/10 text-green text-xs font-semibold px-2 py-0.5 rounded">Mis &agrave; jour le 23 novembre 2026</span>
            </div>

          <div className="card bg-cream/50 border-border-light mb-6 py-3 px-5 flex items-start gap-3">
            <span className="text-stone text-sm mt-0.5">&#x2139;</span>
            <p className="text-xs text-stone leading-relaxed">
              <strong>Transparence :</strong> certains liens de cette page sont affili&eacute;s. Notre classement est bas&eacute; sur le prix, la puissance, la facilit&eacute; d&apos;installation, la garantie et l&apos;ad&eacute;quation au profil. Aucun fabricant ne nous paie pour &ecirc;tre mieux not&eacute;. <a href="/methodologie" className="text-green hover:underline">Voir notre m&eacute;thodologie &rarr;</a>
            </p>
          </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Terrasse vs balcon : pourquoi c&apos;est mieux</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <h3 className="font-bold text-green text-xs uppercase tracking-wider mb-2">Avantages terrasse</h3>
                <ul className="text-charcoal-light space-y-1.5">
                  <li className="flex items-start gap-2"><span className="text-green font-bold">+</span> Plus de surface (2-4 panneaux)</li>
                  <li className="flex items-start gap-2"><span className="text-green font-bold">+</span> Pose au sol, inclinaison libre (30-35°)</li>
                  <li className="flex items-start gap-2"><span className="text-green font-bold">+</span> Orientation optimisable (plein sud)</li>
                  <li className="flex items-start gap-2"><span className="text-green font-bold">+</span> Moins d&apos;ombres portées</li>
                  <li className="flex items-start gap-2"><span className="text-green font-bold">+</span> Place pour une batterie</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-amber-dark text-xs uppercase tracking-wider mb-2">Points d&apos;attention</h3>
                <ul className="text-charcoal-light space-y-1.5">
                  <li className="flex items-start gap-2"><span className="text-amber-dark font-bold">!</span> Lestage obligatoire (vent)</li>
                  <li className="flex items-start gap-2"><span className="text-amber-dark font-bold">!</span> Plus de salissure (sol)</li>
                  <li className="flex items-start gap-2"><span className="text-amber-dark font-bold">!</span> Câble plus long vers la prise</li>
                  <li className="flex items-start gap-2"><span className="text-amber-dark font-bold">!</span> Copropriété : vérifier le r&egrave;glement</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            {setups.map((setup, si) => (
              <section key={si}>
                <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                  <h2 className="text-2xl font-extrabold">{setup.titre}</h2>
                  <span className="font-mono font-bold text-green text-lg">{setup.budget}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="rounded-brand-lg border border-border bg-cream/50 p-3 text-center">
                    <div className="text-xs text-stone uppercase tracking-wider font-semibold">Surface</div>
                    <div className="font-mono font-bold text-charcoal mt-1">{setup.surface}</div>
                  </div>
                  <div className="rounded-brand-lg border border-border bg-cream/50 p-3 text-center">
                    <div className="text-xs text-stone uppercase tracking-wider font-semibold">Production</div>
                    <div className="font-mono font-bold text-green mt-1 text-sm">{setup.production}</div>
                  </div>
                  <div className="rounded-brand-lg border border-border bg-cream/50 p-3 text-center">
                    <div className="text-xs text-stone uppercase tracking-wider font-semibold">Id&eacute;al pour</div>
                    <div className="text-xs text-charcoal-light mt-1">{setup.ideal}</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {setup.kits.map((kit, ki) => {
                    const kitThumbMap: Record<string, { src: string; href: string }> = {
                      'Beem On 500 Wc': { src: '/images/produits/beem-on-500-1.webp', href: '/avis/beem-on-500w' },
                      'Sunology PLAY': { src: '/images/produits/sunology-play-2-1.webp', href: '/avis/sunology-play-2' },
                      'Sunethic F500': { src: '/images/produits/sunethic-f500-2.webp', href: '/avis/sunethic-f500' },
                      'Zendure SolarFlow 800 Plus': { src: '/images/produits/zendure-solarflow-front.webp', href: '/avis/zendure-solarflow' },
                      'Jackery SolarVault': { src: '/images/produits/jackery-solarvault-3-pro-1.webp', href: '/avis/jackery-solarvault-3-pro' },
                      'Bluetti Balco': { src: '/images/produits/bluetti-balco-260-front.webp', href: '/avis/bluetti-balco-260' },
                    };
                    const kitThumb = Object.entries(kitThumbMap).find(([key]) => kit.name.includes(key))?.[1];
                    return (
                    <Link key={ki} href={kit.slug} {...('external' in kit && kit.external ? { target: '_blank', rel: 'sponsored noopener' } : {})} className={`card block hover:shadow-brand-lg transition-all group ${ki === 0 ? 'border-l-4 border-l-green' : ''}`}>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex items-start gap-3">
                          {kitThumb && <ProductThumb src={kitThumb.src} alt={kit.name} href={kitThumb.href} size="sm" />}
                          <div>
                            <h3 className="font-bold text-sm group-hover:text-green transition-colors">{kit.name}</h3>
                            <p className="text-xs text-stone mt-0.5">{kit.power} &middot; {kit.avantage}</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="font-mono font-bold text-green">{kit.price}</div>
                          <div className="text-xs text-stone">ROI {kit.roi}</div>
                        </div>
                      </div>
                    </Link>
                  );})}
                </div>
              </section>
            ))}

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Conseils d&apos;installation sur terrasse</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Orientation et inclinaison</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">L&apos;avantage de la terrasse : vous pouvez orienter le panneau plein sud et l&apos;incliner à 30-35°, l&apos;angle optimal en France. C&apos;est 10-15 % de production en plus par rapport à un panneau posé à plat. <Link href="/guide/orientation-panneau-solaire-balcon" className="text-green hover:underline font-semibold">Guide orientation</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Lestage et fixation</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Sur terrasse, le vent est plus expos&eacute; qu&apos;en balcon (pas de garde-corps protecteur). Lestez avec les ballasts fournis (eau ou sable, 15-24 kg par côté). Sur une terrasse en hauteur, doublez le lestage.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Câblage</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">La plupart des kits incluent 5-10 m de câble. Si votre prise est plus loin, utilisez une rallonge ext&eacute;rieure IP44 (étanche). Ne faites pas passer le câble sous une porte ou fen&ecirc;tre qui l&apos;&eacute;craserait. <Link href="/accessoires" className="text-green hover:underline font-semibold">Voir les accessoires</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Nettoyage</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Au sol, les panneaux se salissent plus vite (poussi&egrave;re, feuilles, pollen). Pr&eacute;voyez un nettoyage tous les 2-3 mois à l&apos;eau claire. <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="text-green hover:underline font-semibold">Diagnostic si production basse</Link>.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le calcul de rentabilité (setup 2 panneaux + batterie, Lyon)</h2>
              <div className="card-lg bg-cream/40">
                <ul className="text-sm text-charcoal-light space-y-2">
                  <li>&bull; <strong>Setup</strong> : <AffLink item={BUY.solarflow800Pro2} position="roi-example">Zendure SolarFlow 800 Pro 2 + 2 panneaux 500 W</AffLink> = <strong>{zendure.price} €</strong> (prix constat&eacute; le 23 novembre 2026&nbsp;; le pack 800 Plus, 719 € le 5 novembre, est &eacute;puis&eacute; chez Zendure)</li>
                  <li>&bull; <strong>Production</strong> : 1 000 W × 1 200 kWh/kWc (Lyon, sud) × 0,85 = <strong>{fr(zendure.production)} kWh/an</strong></li>
                  <li>&bull; <strong>Autoconsommation (avec batterie)</strong> : 95 % = <strong>{fr(Math.round(zendure.production * AUTOCONSO_BATTERY))} kWh valorisés</strong></li>
                  <li>&bull; <strong>Économies</strong> : {fr(Math.round(zendure.production * AUTOCONSO_BATTERY))} × {KWH_PRICE_SHORT} = <strong>{zendure.savings} €/an</strong> (1re année)</li>
                  <li>&bull; <strong>ROI</strong> : <strong className="text-green">{fr(zendure.roi)} ans</strong> (hausse du tarif de 3,3 %/an, d&eacute;gradation 0,5 %/an)</li>
                  <li>&bull; <strong>Sur 25 ans</strong> : <strong className="text-green">{fr(zendure.total25)} € d&apos;économies cumulées</strong> (avant remplacement éventuel de la batterie)</li>
                </ul>
              </div>
              <p className="text-xs text-stone mt-3">
                Méthodologie standard du site : tarif {KWH_PRICE_LABEL} (en vigueur depuis le {KWH_PRICE_SINCE}), hausse de {KWH_INFLATION_LABEL} (moyenne 2012-2026), dégradation des panneaux {PANEL_DEGRADATION_LABEL}, PR 0,85. <Link href="/calculateur" className="text-green hover:underline">Calculez pour votre département</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre recommandation</h2>
              <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10">
                <p className="text-charcoal-light leading-relaxed mb-4">
                  Si vous avez une terrasse, <strong>ne vous limitez pas à un seul panneau</strong>. L&apos;espace est votre atout principal. Le pack <Link href="/avis/zendure-solarflow" className="text-green hover:underline font-semibold">Zendure SolarFlow 800 Plus + 2 panneaux 500 W</Link> (719 € au 5 novembre 2026), notre choix jusqu&apos;ici, est &eacute;puis&eacute; chez Zendure (constat&eacute; le 23/11/2026). En stock, le pack SolarFlow 800 Pro 2 + 2 panneaux de 500 W (959 € au 23 novembre 2026) offre le meilleur compromis avec batterie : 1 000 W, batterie de 1,92 kWh int&eacute;gr&eacute;e pour le soir, ROI d&apos;environ {fr(zendure.roi)} ans. V&eacute;rifiez le prix avant d&apos;acheter.
                  {' '}<AffiliateCTA productName="Zendure SolarFlow 800 Pro 2 + 2 × 500 W" merchantName="Zendure" affiliateUrl={zendureUrl('https://zendure.fr/products/zendure-solarflow-800-pro2')} label="Voir le prix du pack chez Zendure" variant="inline" position="verdict" />
                </p>
                <p className="text-charcoal-light leading-relaxed mb-4">
                  Si le budget est serr&eacute;, le <Link href="/avis/beem-on-500w" className="text-green hover:underline font-semibold">Beem On 500 Wc &agrave; 429 &euro;</Link> offre le meilleur rapport qualit&eacute;-prix (0,86 &euro;/Wc, ROI ~4,7 ans), mais il est en pr&eacute;commande chez Beem (exp&eacute;dition &agrave; partir de janvier 2027)&nbsp;; Leroy Merlin le livre en 3 jours ouvr&eacute;s au m&ecirc;me prix. Si la simplicit&eacute; prime, <Link href="/avis/sunology-play-2" className="text-green hover:underline font-semibold">2 Sunology PLAY</Link> se posent et se branchent en 2 minutes.
                </p>
                <p className="text-charcoal-light leading-relaxed">
                  Pour stocker davantage, deux packs batterie de 2,5&nbsp;kWh avec 2 panneaux de 450&nbsp;W se distinguent au 20 novembre 2026&nbsp;: le <Link href="/avis/jackery-solarvault-3-pro" className="text-green hover:underline font-semibold">Jackery SolarVault 3 Pro (839&nbsp;&euro; en pack)</Link>, batterie LFP extensible (ROI ~4,6 ans) ; et le <Link href="/avis/bluetti-balco-260" className="text-green hover:underline font-semibold">Bluetti Balco 260 (1&nbsp;019&nbsp;&euro; en pack)</Link>, bo&icirc;tier tout-en-un IP65 (ROI ~5,5 ans). Les deux prix sont promotionnels&nbsp;: v&eacute;rifiez-les avant d&apos;acheter. L&apos;EcoFlow PowerStream, longtemps cit&eacute; ici, n&apos;est plus vendu par EcoFlow France (successeur&nbsp;: <Link href="/avis/ecoflow-stream-ultra" className="text-green hover:underline font-semibold">EcoFlow STREAM Ultra</Link>, 659&nbsp;&euro; seul).
                </p>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-10">
              <p className="font-semibold text-lg mb-2">Combien produit votre terrasse ?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Calculez la production et la rentabilité pour votre département et votre orientation exacte.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer mes économies &rarr;
              </Link>
            </div>

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles liés</h2>
              <div className="space-y-3">
                <Link href="/avis/solarcoop" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Solarcoop avis : la coop&eacute;rative des kits Essentiel</h3>
                  <p className="text-xs text-charcoal-light mt-1">Commandes group&eacute;es, livraison partag&eacute;e, garanties et limites</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire 2026 : comparatif complet</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le comparatif g&eacute;n&eacute;ral de tous les kits du march&eacute;</p>
                </Link>
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem : le match 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Stockage vs simplicit&eacute; vs flexibilit&eacute;</p>
                </Link>
                <Link href="/guide/installer-kit-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comment installer un kit solaire : pas à pas</h3>
                  <p className="text-xs text-charcoal-light mt-1">Guide d&apos;installation d&eacute;taill&eacute;, applicable aussi sur terrasse</p>
                </Link>
                <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Mon panneau produit moins que pr&eacute;vu : que faire ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Diagnostic en 7 points si votre production est d&eacute;cevante</p>
                </Link>
                <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">R&eacute;glementation 2026 : ce que dit vraiment la loi</h3>
                  <p className="text-xs text-charcoal-light mt-1">NF C 15-100, rep&egrave;re des 900 W, d&eacute;claration CACSI, urbanisme</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fréquentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <span className="text-stone group-open:rotate-180 transition-transform">&#9660;</span>
                    </summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>M&eacute;thodologie :</strong> donn&eacute;es PVGIS, fiches techniques constructeurs, tarif EDF base {KWH_PRICE_LABEL} (en vigueur depuis le {KWH_PRICE_SINCE}), inflation {KWH_INFLATION_LABEL}, dégradation {PANEL_DEGRADATION_LABEL}. Prix vérifiés le 5 novembre 2026. Production calcul&eacute;e pour Lyon, orientation sud, inclinaison 30°, coefficient 0,85.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus sur notre m&eacute;thode</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
