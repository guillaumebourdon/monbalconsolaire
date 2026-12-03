import Link from 'next/link';
import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';
import { PRODUCTS, priceLabel, cardPriceLabel, type ProductId } from '@/data/products';
import { calculateROIYears } from '@/lib/pricing';
import { SchemaCollectionPage } from '@/components/SchemaMarkup';

export const metadata: Metadata = withCanonicalOg({
  title: 'Avis kits solaires balcon 2026 : analyses indépendantes',
  description: 'Avis et analyses indépendantes des kits solaires plug-and-play : Sunology, Beem, Zendure, Sunethic, EcoFlow. Notes, specs et verdict.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis',
  },
});

// Prix et disponibilités : src/data/products.ts (vérifiés le 05/11/2026). ROI : lib/pricing.ts (Lyon, sud).
const roi = (id: ProductId) => {
  const p = PRODUCTS[id];
  return calculateROIYears({ kitPriceEur: p.priceEur, kitPowerWc: p.powerWc }).toLocaleString('fr-FR');
};

const reviews = [
  { slug: 'solarcoop', title: 'Solarcoop : la coopérative citoyenne des kits solaires en achat groupé', excerpt: 'SCIC du Rhône active dans toute la France, « 1 associé = 1 voix » : comment marchent ses commandes groupées avec les collectifs, ses trois kits, la livraison, les garanties et notre verdict.', badge: 'Avis marque', score: 'Marque', price: '' },
  { slug: 'beem', title: 'Beem Energy : la marque, sa situation, son SAV et ses kits', excerpt: 'Procédure de sauvegarde, vraie durée de garantie, avis clients, où acheter (Leroy Merlin ou site Beem) et notre verdict sur chaque kit Beem.', badge: 'Avis marque', score: 'Marque', price: '' },
  { slug: 'sunology', title: 'Sunology : la marque nantaise, ses kits et notre verdict', excerpt: 'PLAY, GO, PLAY MAX, VAULT : la gamme en vente, les avis clients, le SAV, le parrainage et notre verdict produit par produit.', badge: 'Avis marque', score: 'Marque', price: '' },
  { slug: 'zendure', title: 'Zendure : la marque, la gamme SolarFlow et notre verdict', excerpt: 'Quels SolarFlow sont en stock ou épuisés, garantie, SAV sans filiale française, avis clients et presse, verdict par produit.', badge: 'Avis marque', score: 'Marque', price: '' },
  { slug: 'beem-on-duo-1000w', title: 'Beem On Duo 1000W : avis, prix, pourquoi deux prises', excerpt: `Offre retirée du site Beem le 1er décembre 2026 : pour 1 000 Wc, deux Beem On 500 Wc (2 × ${priceLabel('beem-on-500w')}). Même ratio €/Wc, deux circuits électriques à prévoir.`, badge: 'Offre retirée', score: '8/10', price: cardPriceLabel('beem-on-duo-1000w') },
  { slug: 'zendure-solarflow-800-pro-2', title: 'Zendure SolarFlow 800 Pro 2 : avis, prix, ROI 2026', excerpt: `Successeur du 800 Plus (épuisé) : même batterie 1,92 kWh et onduleur 800 W, + sortie de secours 1000 W et 4 MPPT. ${priceLabel('zendure-solarflow-800-pro-2')} seul (23/11/2026).`, badge: 'Nouvelle génération', score: '8/10', price: cardPriceLabel('zendure-solarflow-800-pro-2') },
  { slug: 'beem-battery', title: 'Beem Battery : la batterie domestique de Beem, faite pour un balcon ?', excerpt: `Batterie modulaire 6,6 à 13,4 kWh, ${priceLabel('beem-battery', { withNote: true })}, pose par électricien (pas plug-and-play). Jamais rentable avec un kit de balcon, procédure de sauvegarde en cours.`, badge: 'Batterie domestique', score: '6/10', price: cardPriceLabel('beem-battery') },
  { slug: 'sunology-vault', title: 'Sunology VAULT : la batterie 700 Wh vendue seule, vraiment utile ?', excerpt: `Batterie nomade 700 Wh, ${priceLabel('sunology-vault')}, IP65, intégrée de série au PLAY MAX. Compatibilité avec le PLAY et le GO non confirmée par Sunology.`, badge: 'Batterie nomade', score: '6/10', price: cardPriceLabel('sunology-vault') },
  { slug: 'allpowers-bs2500-pro', title: 'ALLPOWERS BS2500 PRO : grosse batterie de balcon, aucun test indépendant', excerpt: `2,6 kWh, onduleur 800 W, secours 2 400 W, ${priceLabel('allpowers-bs2500-pro')} (prix promotionnel constaté le 05/11/2026). Prometteur sur le papier, avis prudent.`, badge: 'Batterie 2,6 kWh', score: '6/10', price: cardPriceLabel('allpowers-bs2500-pro') },
  { slug: 'ecoflow-stream-ultra', title: 'EcoFlow STREAM Ultra\u00a0: le successeur tout-en-un du PowerStream', excerpt: `Batterie 1,92\u00a0kWh + micro-onduleur 800\u00a0W intégrés, extensible, sortie secours. ${priceLabel('ecoflow-stream-ultra')} seul (prix promotionnel constaté le 05/11/2026).`, badge: 'Batterie + secours', score: '7.5/10', price: cardPriceLabel('ecoflow-stream-ultra') },
  { slug: 'sunology-go', title: `Sunology GO\u00a0: le kit compact à ${priceLabel('sunology-go')}, au sol ou sur garde-corps`, excerpt: `${PRODUCTS['sunology-go'].powerWc}\u00a0W, ${priceLabel('sunology-go')}, pose au sol ou garde-corps sans perçage. Le kit d\u2019entrée qui remplace le CITY chez Sunology.`, badge: 'Compact', score: '7/10', price: cardPriceLabel('sunology-go') },
  { slug: 'hoymiles-hms-800w', title: 'Hoymiles HMS-800W-2T\u00a0: le micro-onduleur de référence pour kits DIY', excerpt: '2 MPPT indépendants, WiFi intégré sans DTU, rendement 96,7\u00a0%. Environ 170\u00a0€ (Wattuneed, 05/11/2026). Le choix des bricoleurs informés.', badge: 'Micro-onduleur', score: '8.5/10', price: '~170 €' },
  { slug: 'zendure-solarflow-mix', title: 'Zendure SolarFlow Mix : le tout-en-un résidentiel 2026', excerpt: `3 modèles, stockage LFP extensible, 4\u00a0kW bidirectionnel. Zendure passe du balcon à la maison entière. À partir de ${priceLabel('zendure-solarflow-mix')}.`, badge: 'Premium', score: '8/10', price: cardPriceLabel('zendure-solarflow-mix') },
  { slug: 'jackery-solarvault-3-pro', title: 'Jackery SolarVault 3 Pro : stockage 2,5\u00a0kWh LFP', excerpt: `Batterie LFP 2,52\u00a0kWh + 4\u00a0MPPT pour 4\u00a0000\u00a0W. Garantie 10\u00a0ans. ${priceLabel('jackery-solarvault-3-pro')} seul, 839\u00a0€ avec 2 panneaux de 450\u00a0W (promo constatée le 20/11/2026).`, badge: 'Stockage LFP', score: '8/10', price: cardPriceLabel('jackery-solarvault-3-pro') },
  { slug: 'bluetti-balco-260', title: 'Bluetti Balco 260 : le tout-en-un onduleur + batterie', excerpt: `Onduleur SiC + batterie LFP 2,56 kWh + 4 MPPT dans un seul boîtier IP65. ${priceLabel('bluetti-balco-260')} sans panneaux (promo constatée le 05/11/2026).`, badge: 'Stockage tout-en-un', score: '7/10', price: cardPriceLabel('bluetti-balco-260') },
  { slug: 'beem-on-500w', title: 'Beem On 500 Wc : le meilleur prix au watt, en précommande', excerpt: `${priceLabel('beem-on-500w')} pour 500 Wc bifacial TOPCon, aussi chez Leroy Merlin. Précommande chez Beem, ${PRODUCTS['beem-on-500w'].availabilityNote}.`, badge: 'Qualité/prix', score: '8.5/10', price: cardPriceLabel('beem-on-500w') },
  { slug: 'ikea-solstrale-balcon', title: 'Kit solaire balcon IKEA (STREAM) : disponible en France ?', excerpt: 'En Allemagne, le « STREAM Komplettset » (2 × 500 W + EcoFlow STREAM) est vendu via Svea Solar à 369,90 €. Pas disponible en France au 05/11/2026.', badge: 'Analyse', score: '\u2014', price: 'Non vendu en France' },
  { slug: 'dualsun-preasy', title: 'DualSun PREASY : le challenger Made in France', excerpt: 'Panneau pliable 420 Wc, assemblé en France, design aspect bois. Désormais vendu sur devis uniquement : pas de prix public.', badge: 'Made in France', score: '6.5/10', price: cardPriceLabel('dualsun-preasy') },
  { slug: 'zendure-solarflow', title: 'Zendure SolarFlow 800 Plus : batterie + onduleur, avis', excerpt: `Batterie 1,92 kWh + onduleur 800 W intégrés. Épuisé chez Zendure au 23/11/2026 (${priceLabel('zendure-solarflow-800-plus')} sans panneaux, 719\u00a0€ en pack 2\u00a0×\u00a0500\u00a0W le 05/11/2026).`, badge: 'Qualité/prix', score: '8.5/10', price: cardPriceLabel('zendure-solarflow-800-plus') },
  { slug: 'sunology-play-2', title: 'Sunology PLAY (ex-PLAY 2) : avis et analyse complète', excerpt: `La version ${PRODUCTS['sunology-play'].powerWc} W du kit le plus vendu de Sunology. ${priceLabel('sunology-play')}, ROI ${roi('sunology-play')} ans (Lyon, sud), installation en quelques minutes.`, badge: 'Choix n\u00b01', score: '8.5/10', price: cardPriceLabel('sunology-play') },
  { slug: 'beem-on-460w', title: 'Beem On 460W : avis (retiré du catalogue)', excerpt: 'Retiré du catalogue Beem en novembre 2026 et remplacé par le Beem On 500 Wc. Notre analyse reste en ligne.', badge: 'Arrêté', score: '8/10', price: cardPriceLabel('beem-on-460w') },
  { slug: 'sunethic-f500', title: 'Sunethic F500 : avis du kit Made in France', excerpt: `Panneau Voltec assemblé en Alsace, 500 Wc, ${priceLabel('sunethic-f500')} (ROI ${roi('sunethic-f500')} ans). Que vaut la marque Sunethic : SAV, garanties, avis clients.`, badge: 'Made in France', score: '7.5/10', price: cardPriceLabel('sunethic-f500') },
  { slug: 'beem-kit-300w', title: 'Beem Kit 300W : avis du kit petit budget', excerpt: `4 panneaux modulaires, ${priceLabel('beem-kit-300w')}, mais en rupture chez Beem au 05/11/2026. Avis négatifs analysés.`, badge: 'En rupture', score: '7.5/10', price: cardPriceLabel('beem-kit-300w') },
  { slug: 'sunology-play-max', title: 'Sunology PLAY MAX : kit + batterie, ça vaut le coup ?', excerpt: `Station ${PRODUCTS['sunology-play-max'].powerWc}\u00a0W + batterie 700 Wh à ${priceLabel('sunology-play-max')} (1\u00a0079\u00a0€ en promotion jusqu\u2019au 4 décembre 2026). Stockez le solaire pour le soir.`, badge: 'Kit + batterie', score: '7/10', price: cardPriceLabel('sunology-play-max') },
  { slug: 'ecoflow-powerstream', title: 'EcoFlow PowerStream : analyse complète (arrêté)', excerpt: 'Plus vendu par EcoFlow France (remplacé par la gamme STREAM). Notre analyse et les alternatives.', badge: 'Arrêté', score: '8/10', price: 'Arrêté' },
  { slug: 'sunology-city', title: 'Sunology CITY : le kit pour balcons étroits', excerpt: `Encore commandable sur sunology.eu mais absent de la gamme présentée : ${PRODUCTS['sunology-city'].powerWc} W au prix du PLAY ${PRODUCTS['sunology-play'].powerWc} W.`, badge: 'Garde-corps', score: '7.5/10', price: priceLabel('sunology-city') },
];

export default function AvisIndexPage() {
  return (
    <section className="section-padding">
      <SchemaCollectionPage name="Avis kits solaires balcon" url="https://monbalconsolaire.fr/avis" dateModified="2026-12-01" />
      <div className="container-brand max-w-4xl">
        <div className="badge-amber mb-4 inline-block">Avis et analyses</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Avis et analyses de kits solaires</h1>
        <p className="text-charcoal-light text-lg mb-10 max-w-2xl">Des avis detailles, sources et honnetes sur les kits solaires plug-and-play les plus populaires en France.</p>
        <div className="space-y-6">
          {reviews.map((r) => (
            <Link key={r.slug} href={`/avis/${r.slug}`} className="card-lg block hover:shadow-brand-lg transition-shadow duration-300 group">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="badge-green mb-2">{r.badge}</div>
                  <h2 className="font-bold text-xl group-hover:text-green transition-colors">{r.title}</h2>
                  <p className="text-sm text-charcoal-light mt-2 max-w-lg">{r.excerpt}</p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-green">{r.score}</div>
                  <div className="text-sm text-stone font-mono">{r.price}</div>
                </div>
              </div>
              <span className="text-green font-semibold text-sm mt-4 inline-block">Lire l&apos;avis complet &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
