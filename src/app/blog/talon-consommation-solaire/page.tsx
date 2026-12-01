import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { withCanonicalOg } from '@/lib/metadata';
import { AffLink } from '@/components/ui/AffLink';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { BUY } from '@/lib/affiliate';
import {
  KWH_PRICE_EUR,
  KWH_PRICE_LABEL,
  KWH_PRICE_SHORT,
  KWH_INFLATION_LABEL,
  PANEL_DEGRADATION_LABEL,
  AUTOCONSO_BATTERY,
  calculateProductionKwh,
  calculateFirstYearSavings,
  calculateROIYears,
  yearFactor,
} from '@/lib/pricing';
import { PRODUCTS, priceLabel, availabilityBadge } from '@/data/products';

// Tous les montants sont calculés avec le tarif de pricing.ts (aucun prix du kWh en dur).
const fr = (n: number) => n.toLocaleString('fr-FR');
/** Coût annuel d'une puissance permanente (W) au tarif réglementé. */
const costPerYear = (w: number, hoursPerDay = 24) => Math.round((w * hoursPerDay * 365 * KWH_PRICE_EUR) / 1000);
const kwhCost = (kwh: number) => Math.round(kwh * KWH_PRICE_EUR);
/** Consommation annuelle (kWh) et coût (€, 2 décimales) d'une veille permanente de w watts. */
const veilleKwh = (w: number) => Math.round(w * 8.76 * 10) / 10;
const veilleEur = (w: number) => (Math.round(w * 8.76 * KWH_PRICE_EUR * 100) / 100).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Consommation en veille relevée sur fiches techniques et mesures d'utilisateurs (juillet 2026).
const veilleData = [
  { kit: 'Sunology PLAY', detail: 'Micro-onduleur MX500, Wi-Fi intégré', min: 0.05, max: 0.05, prefix: '< ', note: 'Fiche MX500 : moins de 50 mW la nuit' },
  { kit: 'Sunethic F500', detail: 'APsystems EZ1-H, Wi-Fi intégré', min: 0.5, max: 0.5, prefix: '~', note: 'Module Wi-Fi maintenu actif' },
  { kit: 'DualSun PREASY', detail: 'Hoymiles HMS-400 + passerelle DTU-Lite', min: 1.3, max: 1.3, prefix: '~', note: 'La passerelle consomme ~1 W en permanence' },
  { kit: 'Beem On', detail: 'Micro-onduleur + Beembox', min: 1.5, max: 2, prefix: '~', note: 'Beembox alimentée 24 h/24 (suivi Linky)' },
  { kit: 'Batterie de balcon (Zendure, EcoFlow)', detail: 'Hub de gestion + Wi-Fi', min: 2, max: 4, prefix: '~', note: 'Hub actif en permanence : il pilote aussi la restitution de nuit' },
];

const PLAY = PRODUCTS['sunology-play'];
const BEEM = PRODUCTS['beem-on-500w'];
// SolarFlow 800 Plus épuisé chez Zendure (constaté le 23/11/2026) : exemple refait avec le SolarFlow 800 Pro 2.
// Ancien pack 800 Plus + 2 × 500 W : 719 € (prix du 05/11/2026, avant rupture).
const ZEN = PRODUCTS['zendure-solarflow-800-pro-2'];
// Pack Zendure SolarFlow 800 Pro 2 + 2 panneaux de 500 W : 959 € sur zendure.fr (vérifié le 23/11/2026)
const ZEN_PACK = { price: 959, power: 1000 };
const lyon = (price: number, power: number, extra: Record<string, unknown> = {}) => ({ kitPriceEur: price, kitPowerWc: power, ...extra });
const playStd = lyon(PLAY.priceEur, PLAY.powerWc);
const beemStd = lyon(BEEM.priceEur, BEEM.powerWc);
const zenStd = lyon(ZEN_PACK.price, ZEN_PACK.power, { hasBattery: true });
const roiPlay = calculateROIYears(playStd);
const roiBeem = calculateROIYears(beemStd);
const roiZen = calculateROIYears(zenStd);
const ecoPlay = Math.round(calculateFirstYearSavings(playStd));
const ecoBeem = Math.round(calculateFirstYearSavings(beemStd));
const ecoZen = Math.round(calculateFirstYearSavings(zenStd));

// Exemple chiffré : talon de 200 W à Lyon
const TALON_W = 200;
const talonKwh = Math.round((TALON_W * 24 * 365) / 1000);
const prodPlay = calculateProductionKwh(playStd);
const valPlay = Math.round(prodPlay * 0.45);
const prodZen = calculateProductionKwh(zenStd);
const valZen = Math.round(prodZen * 0.8);
const ecoZenEx = kwhCost(valZen);
const ecoZenYear3 = Math.round(ecoZenEx * yearFactor(3));

export const metadata: Metadata = withCanonicalOg({
  title: 'Talon de consommation : le calculer et l\'effacer au solaire',
  description: 'Mesurer son talon de consommation avec Linky, le réduire, le couvrir avec un kit solaire de balcon, et ce que le kit consomme lui-même en veille.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/talon-consommation-solaire',
  },
});

const faqData = [
  {
    question: 'C\'est quoi le talon de consommation ?',
    answer: 'Le talon de consommation (ou "bruit de fond électrique") est la quantité minimale d\'électricité que votre foyer consomme en permanence, même quand vous dormez ou êtes absent. Il est composé des appareils qui tournent 24h/24 : frigo, congélateur, box internet, VMC, veilles diverses. Un foyer moyen a un talon de 150 à 400 W, soit 1 300 à 3 500 kWh/an.',
  },
  {
    question: 'Comment mesurer mon talon de consommation avec le compteur Linky ?',
    answer: 'Éteignez tous les appareils non essentiels (lumières, TV, ordinateur, plaques, four). Appuyez sur le bouton "+" de votre Linky jusqu\'à voir la puissance instantanée en VA (Volt-Ampère). Cette valeur est votre talon. Par exemple, si vous lisez 250 VA, votre talon est d\'environ 250 W, soit 2 190 kWh/an (250 × 24 × 365 / 1 000).',
  },
  {
    question: 'Un kit solaire de balcon peut-il couvrir le talon ?',
    answer: 'Oui, c\'est même son usage idéal. Un kit de 400-460 W produit en moyenne 150-200 W en continu sur la journée (pas en crête). C\'est pile dans la fourchette du talon moyen. L\'avantage : le talon consomme en permanence, donc chaque watt produit par le panneau est immédiatement autoconsommé, sans perte. C\'est pour ça qu\'un kit solaire couvre d\'abord le talon.',
  },
  {
    question: 'Quelle puissance de kit pour effacer mon talon ?',
    answer: 'Règle simple : un kit de 400-500 W couvre un talon de 150-250 W (le plus courant). Si votre talon dépasse 300 W (congélateur + chauffe-eau + VMC + box), visez environ 800-1 000 W de panneaux avec une batterie de balcon (par exemple Zendure SolarFlow 800 Pro 2 + 2 panneaux ; le 800 Plus est épuisé chez Zendure au 23/11/2026). La batterie couvre aussi une partie de la nuit.',
  },
  {
    question: 'Pourquoi le talon est-il important pour la rentabilité solaire ?',
    answer: 'Le talon, c\'est de la consommation garantie 24h/24. Tout watt solaire produit pendant que le talon tourne est automatiquement autoconsommé : il ne part pas sur le réseau gratuitement. Plus votre talon est élevé et stable, plus un kit solaire est rentable. C\'est pour ça qu\'on dit qu\'il faut "dimensionner son kit sur son talon".',
  },
  {
    question: 'Le talon existe-t-il la nuit aussi ?',
    answer: 'Oui, c\'est même là qu\'il est le plus visible : frigo, congélateur, box internet, VMC, veilles. Votre Linky montre la consommation la plus basse entre 2h et 5h du matin. Sans batterie, un panneau solaire ne couvre pas ce talon nocturne. Avec une batterie de balcon (Zendure SolarFlow 800 Pro 2, EcoFlow STREAM Ultra…), vous stockez le surplus du jour pour alimenter le talon de nuit.',
  },
  {
    question: 'Un kit solaire consomme-t-il de l\'électricité la nuit ?',
    answer: `Oui, très peu. Un micro-onduleur avec Wi-Fi absorbe en général 0,05 à 0,5 W la nuit, soit au plus ${veilleKwh(0.5)} kWh et ${veilleEur(0.5)} € par an à ${KWH_PRICE_LABEL}. Une passerelle ou une box de suivi ajoute 1 à 2 W, un hub de batterie 2 à 4 W (jusqu'à ${veilleEur(4)} € par an). C'est négligeable face à la production d'un kit.`,
  },
  {
    question: 'Faut-il débrancher son kit solaire la nuit ?',
    answer: `Non. Pour un kit simple, le gain serait de quelques centimes à ${veilleEur(0.5)} € par an, et les branchements répétés usent la fiche et la prise. Pour une box de suivi type Beembox, la couper casse le suivi de consommation. Pour une batterie, c'est contre-productif : c'est la nuit qu'elle restitue l'énergie stockée.`,
  },
];

const appareils = [
  { nom: 'Réfrigérateur', puissance: '30-50 W', annuel: '260-440 kWh', permanent: true },
  { nom: 'Congélateur', puissance: '30-60 W', annuel: '260-525 kWh', permanent: true },
  { nom: 'Box internet + TV box', puissance: '15-30 W', annuel: '130-260 kWh', permanent: true },
  { nom: 'VMC', puissance: '15-40 W', annuel: '130-350 kWh', permanent: true },
  { nom: 'Chauffe-eau (cumulus)', puissance: '50-80 W (moyenné)', annuel: '440-700 kWh', permanent: true },
  { nom: 'Veilles (TV, décodeur, micro-ondes, etc.)', puissance: '20-50 W', annuel: '175-440 kWh', permanent: false },
  { nom: 'Chargeurs branchés à vide', puissance: '5-15 W', annuel: '44-130 kWh', permanent: false },
  { nom: 'Éclairage LED (3-5 ampoules)', puissance: '15-25 W', annuel: '50-90 kWh (12h/j)', permanent: false },
];

export default function TalonConsommationPage() {
  return (
    <>
      <SchemaArticle
        title="Talon de consommation : comment le calculer et l'effacer avec le solaire"
        description="Mesurer son talon de consommation, le réduire, le couvrir avec un kit solaire de balcon, et consommation en veille du kit lui-même."
        url="https://monbalconsolaire.fr/blog/talon-consommation-solaire"
        datePublished="2026-05-10"
        dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: 'Talon de consommation' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: 'Talon de consommation' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Comprendre</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Talon de consommation : comment le calculer et l&apos;effacer avec le solaire
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Le talon de consommation, c&apos;est l&apos;électricité que votre foyer brûle <strong>en permanence</strong>, même quand vous dormez. Frigo, box internet, VMC, veilles : ça tourne 24h/24 et ça vous coûte <strong>environ {kwhCost(1300)} à {kwhCost(3500)} € par an</strong> sans que vous le voyiez. Bonne nouvelle : c&apos;est exactement ce qu&apos;un kit solaire de balcon peut couvrir.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>10 mai 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>13 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel en 30 secondes</h2>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li>&bull; Le <strong>talon</strong> = consommation minimale permanente de votre foyer (150-400 W)</li>
              <li>&bull; Il représente <strong>30 à 50 %</strong> de votre facture EDF annuelle</li>
              <li>&bull; Vous pouvez le mesurer en 2 minutes avec votre <strong>compteur Linky</strong></li>
              <li>&bull; Un kit solaire de 400-460 W <strong>couvre le talon moyen</strong> pendant les heures ensoleillées</li>
              <li>&bull; Avec une batterie, vous effacez aussi le talon <strong>de nuit</strong></li>
              <li>&bull; Le kit lui-m&ecirc;me consomme <strong>0,05 &agrave; 4&nbsp;W</strong> en veille selon l&apos;&eacute;quipement&nbsp;: inutile de le d&eacute;brancher la nuit</li>
            </ul>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Qu&apos;est-ce que le talon de consommation ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Le talon de consommation (aussi appelé &laquo; bruit de fond électrique &raquo;) est la <strong>puissance minimale que votre foyer consomme en permanence</strong>. C&apos;est ce que vous consommez à 3h du matin un mardi, quand tout le monde dort et que rien n&apos;est allumé volontairement.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Ce talon est composé d&apos;appareils qui tournent <strong>24 heures sur 24, 365 jours par an</strong> : votre réfrigérateur, votre congélateur, votre box internet, votre VMC, votre chauffe-eau, et toutes les veilles de vos appareils électroniques.
              </p>
              <div className="grid md:grid-cols-3 gap-3 my-6">
                <div className="card text-center">
                  <div className="font-mono font-bold text-amber-dark text-2xl">150-400 W</div>
                  <div className="text-xs text-stone mt-1">Talon moyen d&apos;un foyer</div>
                </div>
                <div className="card text-center">
                  <div className="font-mono font-bold text-amber-dark text-2xl">1 300-3 500</div>
                  <div className="text-xs text-stone mt-1">kWh/an consommés en talon</div>
                </div>
                <div className="card text-center">
                  <div className="font-mono font-bold text-amber-dark text-2xl">{kwhCost(1300)}-{kwhCost(3500)} €</div>
                  <div className="text-xs text-stone mt-1">Coût annuel ({KWH_PRICE_LABEL})</div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                Autrement dit : <strong>un tiers &agrave; la moiti&eacute; de <Link href="/blog/facture-edf-kit-solaire" className="text-green hover:underline font-semibold">votre facture EDF</Link></strong> sert &agrave; alimenter des appareils que vous n&apos;utilisez m&ecirc;me pas activement. C&apos;est de l&apos;argent qui part en silence, et c&apos;est exactement la cible id&eacute;ale du solaire.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les appareils qui composent votre talon</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Voici la liste des coupables habituels, avec leur consommation réelle :
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Appareil</th>
                      <th className="p-3 text-left font-bold">Puissance</th>
                      <th className="p-3 text-left font-bold">kWh/an</th>
                      <th className="p-3 text-left font-bold">24h/24 ?</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appareils.map((a, i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{a.nom}</td>
                        <td className="p-3 font-mono text-xs">{a.puissance}</td>
                        <td className="p-3 font-mono text-xs">{a.annuel}</td>
                        <td className="p-3">{a.permanent ? <span className="text-amber-dark font-bold">Oui</span> : <span className="text-stone">Variable</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card-lg bg-amber-pale/30 border-amber/10">
                <p className="text-sm text-charcoal-light leading-relaxed">
                  <strong>Le calcul rapide :</strong> additionnez les puissances de vos appareils permanents. Si vous avez un frigo (40 W) + congélateur (40 W) + box (20 W) + VMC (25 W) + veilles (30 W) = <strong>155 W de talon</strong>. Ajoutez le chauffe-eau (50-80 W moyennés) et vous êtes à <strong>200-235 W</strong>. C&apos;est le talon typique d&apos;un appartement.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Méthode 1 : mesurer avec le compteur Linky</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                La méthode la plus fiable et la plus rapide. Tout le monde a un Linky, voici comment faire :
              </p>
              <div className="space-y-4">
                <div className="card border-l-4 border-l-green">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                    <div>
                      <h3 className="font-bold text-sm mb-1">Éteignez tout ce qui n&apos;est pas permanent</h3>
                      <p className="text-xs text-charcoal-light leading-relaxed">Lumières, TV, ordinateur, plaques, four, lave-linge, lave-vaisselle. Laissez tourner uniquement ce qui tourne toujours : frigo, congélateur, box, VMC, chauffe-eau.</p>
                    </div>
                  </div>
                </div>
                <div className="card border-l-4 border-l-green">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                    <div>
                      <h3 className="font-bold text-sm mb-1">Appuyez sur le bouton &laquo; + &raquo; du Linky</h3>
                      <p className="text-xs text-charcoal-light leading-relaxed">Appuyez plusieurs fois jusqu&apos;à voir la <strong>puissance instantanée en VA</strong> (Volt-Ampère). C&apos;est votre talon en temps réel.</p>
                    </div>
                  </div>
                </div>
                <div className="card border-l-4 border-l-green">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                    <div>
                      <h3 className="font-bold text-sm mb-1">Calculez le coût annuel</h3>
                      <p className="text-xs text-charcoal-light leading-relaxed">Talon annuel = VA × 24h × 365j / 1 000 = kWh/an. Multipliez par {KWH_PRICE_SHORT} pour le coût.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-lg bg-cream/40 mt-6">
                <h3 className="font-bold text-sm mb-3">Exemple concret</h3>
                <ul className="text-sm text-charcoal-light space-y-2">
                  <li>&bull; Linky affiche : <strong className="font-mono">220 VA</strong></li>
                  <li>&bull; Consommation annuelle : 220 × 24 × 365 / 1 000 = <strong className="font-mono">1 927 kWh/an</strong></li>
                  <li>&bull; Coût annuel : 1 927 × {KWH_PRICE_SHORT.replace(' €', '')} = <strong className="font-mono text-amber-dark">{kwhCost(1927)} €/an</strong></li>
                  <li>&bull; C&apos;est <strong>{kwhCost(1927)} € par an qui partent en silence</strong>, sans que vous utilisiez activement quoi que ce soit.</li>
                </ul>
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed mt-4">
                Le Linky donne le total du foyer, pas le d&eacute;tail. Pour savoir quel appareil p&egrave;se le plus dans ce talon (vieux cong&eacute;lateur, box, d&eacute;codeur), branchez-les un par un sur un <Link href="/blog/wattmetre-prise-mesurer-consommation" className="text-green hover:underline">wattm&egrave;tre prise pour mesurer la consommation</Link> pendant 24&nbsp;h.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Méthode 2 : via l&apos;app Enedis ou Ma Conso+</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Si vous ne voulez pas vous accroupir devant le compteur, l&apos;app <strong>Enedis à mes côtés</strong> (ou le site enedis.fr) montre votre consommation heure par heure. Cherchez la consommation la plus basse, typiquement entre <strong>2h et 5h du matin</strong>. C&apos;est votre talon.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Multipliez cette valeur horaire par 8 760 (heures dans une année) pour obtenir votre talon annuel en kWh.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Étape 1 : réduire le talon (gratuit)</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Avant d&apos;investir dans un kit solaire, réduisez d&apos;abord ce qui est inutile. C&apos;est gratuit et immédiat :
              </p>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Multiprises à interrupteur</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Branchez TV + décodeur + console sur une multiprise et coupez-la le soir. Gain : 20-50 W soit <strong>{costPerYear(20)}-{costPerYear(50)} €/an</strong>. Investissement : 10 €.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Débranchez les chargeurs à vide</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un chargeur branché sans téléphone consomme 0,5-3 W. Avec 5 chargeurs : 15 W inutiles soit <strong>{costPerYear(15)} €/an</strong>.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Programmez le chauffe-eau</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un chauffe-eau électrique en marche forcée 24h/24 consomme bien plus qu&apos;en heures creuses (6h/jour suffisent). Le gain dépend de la taille du ballon et de votre option tarifaire : mesurez-le avec un wattmètre ou votre compteur Linky.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Éteignez la box la nuit</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Votre box internet consomme 15-30 W en permanence. Une prise programmable qui la coupe de minuit à 6h économise <strong>{costPerYear(15, 6)}-{costPerYear(30, 6)} €/an</strong>. Pas énorme, mais c&apos;est gratuit en effort.</p>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4 text-sm">
                En appliquant ces gestes, vous pouvez réduire votre talon de <strong>50 à 100 W</strong>, soit {costPerYear(50)}-{costPerYear(100)} €/an d&apos;économies sans investissement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Étape 2 : effacer le talon avec un kit solaire</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Une fois le talon réduit au minimum incompressible (frigo + congélateur + VMC), un kit solaire de balcon peut <strong>le couvrir entièrement pendant les heures ensoleillées</strong>. Voici pourquoi c&apos;est si efficace :
              </p>
              <div className="card-lg bg-green-pale/30 border-green/10 mb-4">
                <h3 className="font-bold text-sm mb-3 text-green">Pourquoi le talon + le solaire = match parfait</h3>
                <ul className="text-sm text-charcoal-light space-y-2">
                  <li><span className="text-green font-bold mr-2">1.</span> Le talon consomme <strong>en continu</strong> → chaque watt produit par le panneau est autoconsommé instantanément</li>
                  <li><span className="text-green font-bold mr-2">2.</span> Pas de surplus perdu → le talon &laquo; absorbe &raquo; toute la production tant que le soleil est là</li>
                  <li><span className="text-green font-bold mr-2">3.</span> Taux d&apos;autoconsommation maximal → 80-100 % de la production est valorisée</li>
                  <li><span className="text-green font-bold mr-2">4.</span> Rentabilité optimale → ROI de {fr(roiBeem)} à {fr(roiPlay)} ans pour un kit de 500 W à Lyon plein sud</li>
                </ul>
              </div>

              <h3 className="font-bold text-lg mb-3 mt-8">Quel kit pour quel talon ?</h3>
              <div className="space-y-4">
                <div className="card-lg border-l-4 border-l-green">
                  <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
                    <div className="flex items-start gap-3">
                      <ProductThumb src="/images/produits/sunology-play-2-1.webp" alt="Sunology PLAY" href="/avis/sunology-play-2" size="sm" />
                      <div>
                      <h4 className="font-bold text-base">Talon 100-200 W (appartement standard)</h4>
                      <p className="text-xs text-stone uppercase tracking-wider font-semibold mt-1">Frigo + box + veilles</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal-light leading-relaxed mb-2">
                    Un kit mono-panneau suffit : <Link href="/avis/sunology-play-2" className="text-green hover:underline font-semibold">Sunology PLAY</Link> (ex-PLAY 2, {PLAY.powerWc}&nbsp;W, {priceLabel('sunology-play')}) ou <Link href="/avis/beem-on-500w" className="text-green hover:underline font-semibold">Beem On 500 Wc</Link> ({priceLabel('beem-on-500w')}, {availabilityBadge('beem-on-500w')?.toLowerCase() ?? 'disponible'}). Production moyenne de 150-200 W en journée, pile sur votre talon.
                  </p>
                  <p className="text-xs text-stone">ROI estimé (Lyon, plein sud, 85 % autoconsommés) : {fr(roiBeem)}-{fr(roiPlay)} ans · Économies : {ecoBeem}-{ecoPlay} €/an la 1<sup>re</sup> année</p>
                </div>
                <div className="card-lg border-l-4 border-l-green">
                  <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
                    <div>
                      <h4 className="font-bold text-base">Talon 200-350 W (appartement + congélateur/chauffe-eau)</h4>
                      <p className="text-xs text-stone uppercase tracking-wider font-semibold mt-1">Frigo + congélateur + VMC + box + cumulus</p>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal-light leading-relaxed mb-2">
                    Visez 800-1 000 W de panneaux avec batterie : par exemple le <strong>Zendure SolarFlow 800 Pro 2 + 2 panneaux de 500 W</strong> ({ZEN_PACK.price}&nbsp;&euro; en pack, prix relevé le 23/11/2026&nbsp;; {priceLabel('zendure-solarflow-800-pro-2')} sans panneaux). Le <Link href="/avis/zendure-solarflow" className="text-green hover:underline">SolarFlow 800 Plus</Link> que nous citions ici est épuisé chez Zendure (constaté le 23/11/2026). Avec la batterie de {fr(ZEN.batteryKwh!)}&nbsp;kWh, vous couvrez aussi une partie du talon de nuit.{' '}
                    <AffLink item={BUY.solarflow800Pro2} position="mid_article">Voir le prix du SolarFlow 800 Pro 2 chez Zendure &rarr;</AffLink>
                  </p>
                  <p className="text-xs text-stone">ROI estimé (Lyon, plein sud, {Math.round(AUTOCONSO_BATTERY * 100)} % autoconsommés grâce à la batterie) : {fr(roiZen)} ans · Économies : {ecoZen} €/an la 1<sup>re</sup> année</p>
                </div>
                <div className="card-lg border-l-4 border-l-amber">
                  <div className="flex items-start justify-between gap-4 mb-2 flex-wrap">
                    <div>
                      <h4 className="font-bold text-base">Talon 350+ W (maison ou tout-électrique)</h4>
                      <p className="text-xs text-stone uppercase tracking-wider font-semibold mt-1">Tout ce qui précède + PAC + domotique</p>
                    </div>
                  </div>
                  <p className="text-sm text-charcoal-light leading-relaxed mb-2">
                    Un kit plug-and-play de balcon ne suffira pas seul. Vous pouvez couvrir une partie du talon avec 800-1 000 W de panneaux + batterie, mais pour un talon de 400+ W, une installation toiture devient plus pertinente. Notre guide reste focalisé sur le solaire de balcon.
                  </p>
                  <p className="text-xs text-stone">Le solaire de balcon reste utile : il couvre 50-70 % du talon</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le talon de nuit : faut-il une batterie ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Votre talon tourne aussi la nuit. Sans batterie, un panneau solaire ne produit rien entre le coucher et le lever du soleil. Faut-il investir dans du stockage ?
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2 text-green">Sans batterie</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>&bull; Vous couvrez le talon <strong>de jour uniquement</strong> (~10-14h)</li>
                    <li>&bull; Taux d&apos;autoconsommation : 40-50 %</li>
                    <li>&bull; Budget : {priceLabel('sunology-go')}-{priceLabel('sunology-play')} (1 kit)</li>
                    <li>&bull; ROI : {fr(roiBeem)}-{fr(roiPlay)} ans à Lyon si vous décalez vos usages en journée, nettement plus sinon</li>
                    <li>&bull; <strong>Suffisant pour la plupart des foyers</strong></li>
                  </ul>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2 text-amber-dark">Avec batterie</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>&bull; Vous couvrez le talon <strong>jour ET nuit</strong></li>
                    <li>&bull; Taux d&apos;autoconsommation : 70-85 %</li>
                    <li>&bull; Budget : à partir de {ZEN_PACK.price} € (SolarFlow 800 Pro 2 + 2 panneaux, prix du 23/11/2026)</li>
                    <li>&bull; ROI : {fr(roiZen)} ans à Lyon plein sud</li>
                    <li>&bull; <strong>Intéressant si talon &gt; 200 W</strong></li>
                  </ul>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4 text-sm">
                <strong>Notre recommandation :</strong> si vous êtes absent la journée et consommez surtout le soir/nuit, la batterie fait sens. Si vous êtes souvent chez vous (télétravail, retraite), un kit sans batterie suffit car vous autoconsommez déjà pendant la production.
              </p>
            </section>

            <section id="veille-kit">
              <h2 className="text-2xl font-extrabold mb-4">Et le kit lui-m&ecirc;me&nbsp;: combien consomme-t-il en veille&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Branch&eacute; sur une prise, un kit reste aliment&eacute; la nuit. Le <Link href="/blog/micro-onduleur-solaire-fonctionnement" className="text-green hover:underline font-semibold">micro-onduleur</Link> n&apos;injecte plus rien mais reste en veille&nbsp;: il surveille la tension du panneau pour red&eacute;marrer au lever du soleil, et maintient sa liaison Wi-Fi ou Bluetooth avec l&apos;application. Selon les fiches APsystems, l&apos;&eacute;lectronique de conversion consomme moins de 20&nbsp;mW&nbsp;; c&apos;est le module de communication (0,3 &agrave; 0,5&nbsp;W) et, le cas &eacute;ch&eacute;ant, la passerelle, la box de suivi ou le hub de batterie qui p&egrave;sent. Ce petit talon s&apos;ajoute au v&ocirc;tre.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Kit</th>
                      <th className="p-3 text-left font-bold">Veille</th>
                      <th className="p-3 text-left font-bold">kWh/an</th>
                      <th className="p-3 text-left font-bold">Co&ucirc;t/an</th>
                    </tr>
                  </thead>
                  <tbody>
                    {veilleData.map((v, i) => (
                      <tr key={v.kit} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3">
                          <span className="font-semibold">{v.kit}</span>
                          <span className="block text-xs text-stone">{v.detail}&nbsp;&middot; {v.note}</span>
                        </td>
                        <td className="p-3 font-mono text-xs whitespace-nowrap">{v.prefix}{v.min === v.max ? fr(v.min) : `${fr(v.min)}-${fr(v.max)}`}&nbsp;W</td>
                        <td className="p-3 font-mono text-xs whitespace-nowrap">{v.min === v.max ? `${v.prefix}${fr(veilleKwh(v.min))}` : `${fr(veilleKwh(v.min))}-${fr(veilleKwh(v.max))}`}</td>
                        <td className="p-3 font-mono text-xs whitespace-nowrap">{v.min === v.max ? `${v.prefix}${veilleEur(v.min)}` : `${veilleEur(v.min)}-${veilleEur(v.max)}`}&nbsp;&euro;</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mb-4">Fiches techniques des fabricants et mesures d&apos;utilisateurs avec prise connect&eacute;e (relev&eacute;s de juillet 2026). Les valeurs varient avec le firmware et la qualit&eacute; du signal Wi-Fi. Tarif {KWH_PRICE_LABEL}.</p>
              <h3 className="font-bold text-lg mb-2">Faut-il d&eacute;brancher le kit la nuit&nbsp;?</h3>
              <ul className="text-sm text-charcoal-light space-y-2 mb-4">
                <li>&bull; <strong>Kit simple&nbsp;:</strong> non. Le gain ne d&eacute;passe pas {veilleEur(0.5)}&nbsp;&euro; par an, et brancher-d&eacute;brancher chaque jour use la fiche et la prise.</li>
                <li>&bull; <strong>Kit avec box de suivi (Beembox)&nbsp;:</strong> non plus. La box suit votre consommation Linky la nuit&nbsp;: c&apos;est justement elle qui mesure votre talon.</li>
                <li>&bull; <strong>Batterie de balcon&nbsp;:</strong> surtout pas. Le hub consomme 2 &agrave; 4&nbsp;W, mais c&apos;est la nuit qu&apos;il restitue l&apos;&eacute;nergie stock&eacute;e pour couvrir votre talon.</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed text-sm">
                <strong>Pour mesurer&nbsp;:</strong> branchez une prise connect&eacute;e avec mesure (Tapo P110, Shelly Plug) entre le kit et la prise murale et lisez la valeur entre 23&nbsp;h et 6&nbsp;h. Plus de 2&nbsp;W la nuit pour un kit simple sans box&nbsp;: un composant consomme anormalement, contactez le fabricant. Notre comparatif des <Link href="/blog/prises-connectees-suivi-solaire" className="text-green hover:underline">prises connect&eacute;es pour le suivi solaire</Link> d&eacute;taille les mod&egrave;les.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le calcul complet : combien vous économisez</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Prenons un exemple concret avec un talon mesuré à <strong>200 W</strong> (appartement 3 pièces, Lyon) :
              </p>
              <div className="card-lg bg-cream/40 mb-4">
                <ul className="text-sm text-charcoal-light space-y-2">
                  <li>&bull; <strong>Talon annuel</strong> : {TALON_W} W × 24h × 365j / 1 000 = <strong className="font-mono">{fr(talonKwh)} kWh/an</strong></li>
                  <li>&bull; <strong>Coût sans solaire</strong> : {fr(talonKwh)} × {KWH_PRICE_SHORT.replace(' €', '')} = <strong className="font-mono text-amber-dark">{kwhCost(talonKwh)} €/an</strong></li>
                  <li>&bull; <strong>Kit Sunology PLAY</strong> (ex-PLAY 2, {PLAY.powerWc}&nbsp;W, {priceLabel('sunology-play')}) → produit {fr(prodPlay)} kWh/an</li>
                  <li>&bull; <strong>Autoconsommation à 45 %</strong> = {fr(valPlay)} kWh valorisés → <strong className="font-mono text-green">{kwhCost(valPlay)} €/an</strong> d&apos;économies</li>
                  <li>&bull; <strong>Zendure SolarFlow 800 Pro 2 + 2 × 500 W</strong> ({ZEN_PACK.price} €) → {fr(prodZen)} kWh/an, 80 % autoconsommé</li>
                  <li>&bull; <strong>{fr(valZen)} kWh valorisés</strong> → <strong className="font-mono text-green">{ecoZenEx} €/an</strong> d&apos;économies</li>
                </ul>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                Avec le setup Zendure, vous effacez <strong>{Math.round((valZen / talonKwh) * 100)} % de votre talon annuel</strong> ({fr(valZen)} kWh sur {fr(talonKwh)}). Avec notre hypothèse de hausse du tarif ({KWH_INFLATION_LABEL}) et une dégradation des panneaux de {PANEL_DEGRADATION_LABEL}, les économies atteignent environ {ecoZenYear3} €/an la 3<sup>e</sup> année.
              </p>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-10">
              <p className="font-semibold text-lg mb-2">Combien coûte votre talon ?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Calculez vos économies solaires selon votre département et votre exposition.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer mes économies &rarr;
              </Link>
            </div>

            <OuAcheter
              intro="Pour mesurer puis r&eacute;duire votre talon&nbsp;: un wattm&egrave;tre (celui retenu dans notre comparatif des wattm&egrave;tres) et la batterie de balcon cit&eacute;e plus haut."
              rows={[
                { item: BUY.wattmetreAmazon, note: 'wattm\u00e8tre prise type E, pour mesurer chaque appareil' },
                { item: BUY.solarflow800Pro2, note: 'batterie de balcon pour couvrir une partie du talon de nuit' },
              ]}
              position="footer-box"
            />

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles liés</h2>
              <div className="space-y-3">
                <Link href="/blog/panneau-solaire-location-meublee-airbnb" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire en location meubl&eacute;e et Airbnb</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le talon de base (frigo, veille, box) — calcul de rentabilit&eacute; en location</p>
                </Link>
                <Link href="/guide/optimiser-autoconsommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Autoconsommation solaire : comment ça marche</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le principe technique du talon, du surplus et de l&apos;injection réseau</p>
                </Link>
                <Link href="/blog/linky-panneau-solaire-injection" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Linky et panneau solaire : injection, index, surplus</h3>
                  <p className="text-xs text-charcoal-light mt-1">Lire les index EAST / EAIT sur votre Linky et comprendre le surplus</p>
                </Link>
                <Link href="/blog/panneau-solaire-balcon-voiture-electrique" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire balcon et voiture électrique : peut-on recharger ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pourquoi un kit ne remplace jamais une wallbox, et ce qu&apos;il change sur la facture</p>
                </Link>
                <Link href="/avis/zendure-solarflow" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Zendure SolarFlow 800 Plus</h3>
                  <p className="text-xs text-charcoal-light mt-1">La batterie plug-and-play pour effacer le talon de nuit</p>
                </Link>
                <Link href="/blog/combien-rapporte-panneau-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Combien rapporte un panneau solaire de balcon ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Calcul réel de rentabilité par ville et par kit</p>
                </Link>
                <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Mon kit produit moins que pr&eacute;vu&nbsp;: le diagnostic</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pourquoi 0&nbsp;W au Linky est souvent une bonne nouvelle</p>
                </Link>
                <Link href="/guide/orientation-panneau-solaire-balcon#est-ouest" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Balcon est/ouest : pourquoi c&apos;est mieux pour le talon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Production &eacute;tal&eacute;e = autoconsommation naturelle 50-60 %</p>
                </Link>
                <Link href="/blog/prises-connectees-suivi-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Prises connect&eacute;es pour le suivi solaire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Mesurer la production du kit et sa consommation en veille</p>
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
                <strong>Méthodologie :</strong> données de consommation ADEME, fiches techniques constructeurs (APsystems EZ1-H, Sunology MX500, Hoymiles DTU-Lite, Zendure), relevés Linky communautaires forum-photovoltaique.fr (mai 2026). Tarif EDF Base 6 kVA en vigueur : {KWH_PRICE_LABEL}. Prix des kits vérifiés le 5 novembre 2026.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus sur notre méthode</Link>.
                {' '}<strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
