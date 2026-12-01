import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { BUY, type BuyLink } from '@/lib/affiliate';
import { AffLink } from '@/components/ui/AffLink';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { withCanonicalOg } from '@/lib/metadata';
import {
  KWH_PRICE_LABEL,
  KWH_PRICE_SINCE,
  KWH_INFLATION_LABEL,
  PANEL_DEGRADATION_LABEL,
  calculateProductionKwh,
  calculateFirstYearSavings,
  calculateROIYears,
  calculateTotalSavings25Years,
  ANALYSIS_DURATION_YEARS,
} from '@/lib/pricing';
import { PRODUCTS, priceLabel, type ProductId } from '@/data/products';

// ─── Données produits (src/data/products.ts) ─────────────────────────────
const fr = (n: number) => n.toLocaleString('fr-FR');
const P = PRODUCTS;
const PLAY = P['sunology-play'];
const MAX = P['sunology-play-max'];
const MAX_OUTPUT_W = 450; // sortie plafonnée du PLAY MAX
const MAX_PRICE = priceLabel('sunology-play-max');
const PLAY_PRICE = priceLabel('sunology-play');
const MAX_PROMO = MAX.priceNote ?? '';
const EXTRA = MAX.priceEur - PLAY.priceEur;

// Talon de consommation retenu pour l'autonomie (frigo + box + veilles).
const TALON_W = 140;
const autonomyH = (kwh: number) => Math.floor((kwh * 1000) / TALON_W);
const perKwh = (price: number, kwh: number) => Math.round(price / kwh);

const kwhOf = (id: ProductId) => P[id].batteryKwh ?? 0;
const SF_PRO2 = P['zendure-solarflow-800-pro-2'];
const SF_PLUS = P['zendure-solarflow-800-plus'];
const BALCO = P['bluetti-balco-260'];
const JACKERY = P['jackery-solarvault-3-pro'];
const STREAM = P['ecoflow-stream-ultra'];
const BS2500 = P['allpowers-bs2500-pro'];
const VAULT = P['sunology-vault'];
const MIX = P['zendure-solarflow-mix'];
const BEEM_BAT = P['beem-battery'];
const HOYMILES = P['hoymiles-hms-800w-2t'];
const MIX_KWH = 8; // SolarFlow 3000 Mix AC+, batterie de base
// Sunology STOREY : absente du catalogue (prix relevé en juin 2026, non revérifié).
const STOREY = { price: 1390, kwh: 2.2 };

type Row = {
  name: string;
  href?: string;
  img?: string;
  kwh: number;
  price: string;
  ratio: string;
  warranty: string;
  panels: string;
  buy?: BuyLink;
  highlight?: boolean;
};

const ROWS: Row[] = [
  { name: SF_PRO2.name, href: SF_PRO2.reviewSlug, kwh: kwhOf('zendure-solarflow-800-pro-2'), price: priceLabel('zendure-solarflow-800-pro-2'), ratio: `${perKwh(SF_PRO2.priceEur, kwhOf('zendure-solarflow-800-pro-2'))} €`, warranty: 'Non vérifiée', panels: 'Non inclus (pack 2 × 515 W : 959 €)', buy: BUY.solarflow800Pro2, highlight: true },
  { name: JACKERY.name, href: JACKERY.reviewSlug, img: JACKERY.image, kwh: kwhOf('jackery-solarvault-3-pro'), price: priceLabel('jackery-solarvault-3-pro'), ratio: `${perKwh(JACKERY.priceEur, kwhOf('jackery-solarvault-3-pro'))} €`, warranty: '10 ans', panels: 'Non inclus (pack 2 × 450 W : 839 €)' },
  { name: BALCO.name, href: BALCO.reviewSlug, img: BALCO.image, kwh: kwhOf('bluetti-balco-260'), price: priceLabel('bluetti-balco-260'), ratio: `${perKwh(BALCO.priceEur, kwhOf('bluetti-balco-260'))} €`, warranty: '10 ans', panels: 'Non inclus (pack 2 × 450 W : 1 019 €)', buy: BUY.balco260 },
  { name: STREAM.name, href: STREAM.reviewSlug, img: STREAM.image, kwh: kwhOf('ecoflow-stream-ultra'), price: priceLabel('ecoflow-stream-ultra'), ratio: `${perKwh(STREAM.priceEur, kwhOf('ecoflow-stream-ultra'))} €`, warranty: '10 ans annoncés (à reconfirmer)', panels: 'Non inclus', buy: BUY.streamUltra },
  { name: BS2500.name, href: BS2500.reviewSlug, img: BS2500.image, kwh: kwhOf('allpowers-bs2500-pro'), price: priceLabel('allpowers-bs2500-pro'), ratio: `${perKwh(BS2500.priceEur, kwhOf('allpowers-bs2500-pro'))} €`, warranty: '5 ans', panels: 'Non inclus' },
  { name: `${VAULT.name} (Li-ion)`, href: VAULT.reviewSlug, kwh: kwhOf('sunology-vault'), price: priceLabel('sunology-vault'), ratio: `${perKwh(VAULT.priceEur, kwhOf('sunology-vault'))} €`, warranty: '10 ans', panels: 'Intégrée au PLAY MAX' },
  { name: 'Sunology STOREY', kwh: STOREY.kwh, price: `${fr(STOREY.price)} € (juin 2026)`, ratio: `${perKwh(STOREY.price, STOREY.kwh)} €`, warranty: 'Non vérifiée', panels: 'Non inclus' },
  { name: 'Zendure SolarFlow 3000 Mix AC+', href: MIX.reviewSlug, kwh: MIX_KWH, price: `dès ${priceLabel('zendure-solarflow-mix')}`, ratio: `${perKwh(MIX.priceEur, MIX_KWH)} €`, warranty: '10 ans', panels: 'Non inclus (couplage à un onduleur)' },
  { name: BEEM_BAT.name, href: BEEM_BAT.reviewSlug, kwh: kwhOf('beem-battery'), price: `dès ${priceLabel('beem-battery')}`, ratio: `${perKwh(BEEM_BAT.priceEur, kwhOf('beem-battery'))} €`, warranty: 'Voir notre avis', panels: 'Sur devis, pose par un électricien' },
  { name: `${SF_PLUS.name} (épuisé)`, href: SF_PLUS.reviewSlug, img: SF_PLUS.image, kwh: kwhOf('zendure-solarflow-800-plus'), price: `${priceLabel('zendure-solarflow-800-plus')} (05/11/2026)`, ratio: `${perKwh(SF_PLUS.priceEur, kwhOf('zendure-solarflow-800-plus'))} €`, warranty: 'Non vérifiée', panels: 'Plus en vente chez Zendure' },
];

// ─── Calculs (src/lib/pricing.ts) ─────────────────────────────────────────
// 1. Kit de 450 W à Lyon plein sud, selon le profil de présence.
const KIT_W = 450;
const sc = (autoconso: number, price = 0) => ({ kitPriceEur: price, kitPowerWc: KIT_W, autoconsoOverride: autoconso });
const PROD = calculateProductionKwh(sc(0.85));
const eur = (ac: number) => Math.round(calculateFirstYearSavings(sc(ac)));
// Surcoût réel d'une batterie de balcon par rapport à un simple micro-onduleur :
// boîtier batterie + onduleur (SolarFlow 800 Pro 2, Balco 260) moins un Hoymiles HMS-800W-2T.
const SURCOUT_MIN = SF_PRO2.priceEur - HOYMILES.priceEur;
const SURCOUT_MAX = BALCO.priceEur - HOYMILES.priceEur;
const PROFILES = [
  { label: 'Présent en journée (télétravail, retraite)', sans: 0.85, avec: 0.95 },
  { label: 'Présence variable (bureau 2 à 3 jours)', sans: 0.65, avec: 0.85 },
  { label: 'Absent en journée (bureau, études)', sans: 0.4, avec: 0.75 },
].map((p) => {
  const delta = p.avec - p.sans;
  return {
    ...p,
    eurSans: eur(p.sans),
    eurAvec: eur(p.avec),
    gain: eur(p.avec) - eur(p.sans),
    roiMin: calculateROIYears(sc(delta, SURCOUT_MIN)),
    roiMax: calculateROIYears(sc(delta, SURCOUT_MAX)),
  };
});
const [PRESENT, MID, ABSENT] = PROFILES;
const roiLabel = (y: number) => (y >= ANALYSIS_DURATION_YEARS ? `plus de ${ANALYSIS_DURATION_YEARS}` : fr(y));

// 2. Exemple concret : Sunology PLAY (sans batterie) vs PLAY MAX (avec VAULT).
const scen = (price: number, power: number, autoconso: number) => {
  const input = { kitPriceEur: price, kitPowerWc: power, autoconsoOverride: autoconso };
  return { savings: Math.round(calculateFirstYearSavings(input)), roi: calculateROIYears(input), total25: calculateTotalSavings25Years(input) };
};
const absentSans = scen(PLAY.priceEur, PLAY.powerWc, 0.4);
const absentAvec = scen(MAX.priceEur, MAX_OUTPUT_W, 0.7);
const presentSans = scen(PLAY.priceEur, PLAY.powerWc, 0.85);
const presentAvec = scen(MAX.priceEur, MAX_OUTPUT_W, 0.95);

const CHEAPEST_IN_STOCK = [
  { name: JACKERY.name, ratio: perKwh(JACKERY.priceEur, kwhOf('jackery-solarvault-3-pro')) },
  { name: BALCO.name, ratio: perKwh(BALCO.priceEur, kwhOf('bluetti-balco-260')) },
  { name: SF_PRO2.name, ratio: perKwh(SF_PRO2.priceEur, kwhOf('zendure-solarflow-800-pro-2')) },
];

export const metadata: Metadata = withCanonicalOg({
  title: 'Kit solaire avec batterie 2026 : comparatif et capacité',
  description: 'Batterie pour kit solaire de balcon : quelle capacité, quel prix au kWh, quelle rentabilité selon votre profil. Zendure, Bluetti, Jackery, EcoFlow.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/comparatif/kit-solaire-batterie-2026',
  },
});

const faqData = [
  {
    question: 'Faut-il une batterie avec un kit solaire de balcon ?',
    answer: `Non, pas dans la plupart des cas. Sans batterie, le kit alimente en temps réel le talon de consommation (frigo, box, veilles). Si vous êtes présent en journée, une batterie n'ajoute qu'environ ${PRESENT.gain} € d'économies par an pour un kit de 450 W à Lyon, et son surcoût (${SURCOUT_MIN} à ${SURCOUT_MAX} € par rapport à un simple micro-onduleur) met ${roiLabel(PRESENT.roiMin)} ans à se rembourser. Elle devient intéressante si vous êtes absent toute la journée.`,
  },
  {
    question: 'Quelle capacité de batterie choisir pour un balcon ?',
    answer: `Pour 1 ou 2 panneaux, 2 à 2,5 kWh est la bonne plage : de quoi couvrir une soirée et une partie de la nuit sur un talon de ${TALON_W} W (environ ${autonomyH(2)} heures pour 2 kWh). 700 Wh, comme la VAULT du Sunology PLAY MAX, ne couvre qu'une soirée courte. Au-delà de 5 kWh, on parle de stockage résidentiel, surdimensionné pour un kit de balcon qui ne pourrait pas le remplir.`,
  },
  {
    question: 'Quelle est la batterie de balcon la moins chère au kWh ?',
    answer: `Parmi les modèles en stock, ${CHEAPEST_IN_STOCK.map((c) => `${c.name} (${c.ratio} €/kWh)`).join(', ')}, tous vendus sans panneaux. Le Zendure SolarFlow 800 Plus (${perKwh(SF_PLUS.priceEur, kwhOf('zendure-solarflow-800-plus'))} €/kWh au 5 novembre 2026) est épuisé chez Zendure. En kit complet avec panneau, le Sunology PLAY MAX coûte ${MAX_PRICE}, soit ${fr(EXTRA)} € de plus que le PLAY sans batterie, pour seulement 700 Wh.`,
  },
  {
    question: 'Une batterie solaire de balcon est-elle rentable ?',
    answer: `Rarement sur le seul plan financier. Pour un foyer absent en journée, l'autoconsommation passe d'environ 40 % à 75 % et le gain atteint ${ABSENT.gain} € la première année (kit de 450 W, ${KWH_PRICE_LABEL}) : le surcoût de la batterie se rembourse en ${roiLabel(ABSENT.roiMin)} à ${roiLabel(ABSENT.roiMax)} ans. Pour un foyer présent en journée, c'est ${roiLabel(PRESENT.roiMin)} ans, au-delà de la durée de vie probable de la batterie.`,
  },
  {
    question: 'Peut-on ajouter une batterie à un kit solaire existant ?',
    answer: 'Oui, de deux façons. Une batterie de balcon à entrée solaire (Zendure SolarFlow 800 Pro 2, Bluetti Balco 260, Jackery SolarVault 3 Pro, EcoFlow STREAM Ultra) remplace le micro-onduleur de votre kit : on y rebranche les panneaux, et l’ancien micro-onduleur ne sert plus. Une batterie couplée côté réseau (comme la Beem Battery, posée par un électricien) garde le kit tel quel mais coûte nettement plus cher. Pour un Sunology PLAY déjà installé, la compatibilité avec la VAULT n’est pas documentée par Sunology : demandez une confirmation écrite.',
  },
  {
    question: 'Pourquoi préférer une batterie LFP (LiFePO4) ?',
    answer: 'Les cellules LFP supportent en général 3 000 à 6 000 cycles, contre 500 à 1 000 pour les anciennes Li-ion NMC, et sont beaucoup moins sujettes à l’emballement thermique. La plupart des batteries de balcon de 2026 sont en LFP ; la VAULT de Sunology est une exception (Li-ion). Une garantie inférieure à 5 ans sur une batterie « LiFePO4 » est un signal d’alerte.',
  },
  {
    question: 'L’EcoFlow PowerStream est-il encore une bonne option ?',
    answer: `Il n’est plus vendu par EcoFlow France : on ne le trouve qu’en occasion ou en fin de stock. Son successeur, l’EcoFlow STREAM Ultra, intègre directement sa batterie (1,92 kWh, extensible à 11,52 kWh) et son micro-onduleur pour ${priceLabel('ecoflow-stream-ultra')} seul. Un PowerStream d’occasion n’a d’intérêt que si vous possédez déjà une station EcoFlow (DELTA, RIVER).`,
  },
];

export default function BatteriePage() {
  return (
    <>
      <SchemaArticle title="Kit solaire avec batterie 2026 : comparatif, capacité et rentabilité" description="Comparatif des batteries et kits solaires de balcon avec stockage en 2026 : capacité, prix au kWh, rentabilité selon le profil de présence." url="https://monbalconsolaire.fr/comparatif/kit-solaire-batterie-2026" datePublished="2026-03-31" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Kits avec batterie' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Kits avec batterie' }]} />
          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Comparatif 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Kit solaire avec batterie 2026&nbsp;: comparatif, capacit&eacute; et rentabilit&eacute;</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Stocker l&apos;&eacute;nergie solaire pour le soir, c&apos;est tentant. Mais quelle capacit&eacute; choisir, combien co&ucirc;te le kWh stock&eacute; et, surtout, la batterie est-elle rentable pour <em>votre</em> profil&nbsp;? Comparatif des batteries de balcon Zendure, Bluetti, Jackery, EcoFlow, ALLPOWERS et Sunology.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>31 mars 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>14 min de lecture</span></div>

            <div className="card bg-cream/50 border-border-light mt-6 py-3 px-5 flex items-start gap-3">
              <span className="text-stone text-sm mt-0.5">&#x2139;</span>
              <p className="text-xs text-stone leading-relaxed">
                <strong>Transparence&nbsp;:</strong> certains liens de cette page sont affili&eacute;s. Notre classement repose sur le prix au kWh, la capacit&eacute;, la garantie et l&apos;ad&eacute;quation au profil. Aucun fabricant ne nous paie pour &ecirc;tre mieux class&eacute;. <Link href="/methodologie" className="text-green hover:underline">Voir notre m&eacute;thodologie &rarr;</Link>
              </p>
            </div>
          </div>

          <div className="card-lg bg-amber-pale/30 border-amber/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Notre avis en r&eacute;sum&eacute;</h2>
            <p className="text-charcoal-light text-sm leading-relaxed mb-3">Pour la majorit&eacute; des foyers, <strong>un kit sans batterie reste le meilleur investissement</strong>&nbsp;: le talon de consommation (frigo, box, veilles) absorbe une grande partie de la production en journ&eacute;e. La batterie se justifie surtout si vous &ecirc;tes absent toute la journ&eacute;e et consommez le soir.</p>
            <ul className="space-y-2 text-sm text-charcoal-light">
              <li className="flex gap-2"><span className="text-green font-bold flex-shrink-0">&#10003;</span><span><strong>Budget serr&eacute;</strong> &rarr; Zendure SolarFlow 800 Pro 2 ({priceLabel('zendure-solarflow-800-pro-2')}, 1,92&nbsp;kWh, onduleur 800&nbsp;W int&eacute;gr&eacute;)</span></li>
              <li className="flex gap-2"><span className="text-green font-bold flex-shrink-0">&#10003;</span><span><strong>Tout-en-un ext&eacute;rieur avec secours</strong> &rarr; Bluetti Balco 260 ({priceLabel('bluetti-balco-260')}, 2,56&nbsp;kWh, IP65)</span></li>
              <li className="flex gap-2"><span className="text-green font-bold flex-shrink-0">&#10003;</span><span><strong>Garantie 10 ans au meilleur prix/kWh</strong> &rarr; Jackery SolarVault 3 Pro ({priceLabel('jackery-solarvault-3-pro')}, 2,52&nbsp;kWh)</span></li>
              <li className="flex gap-2"><span className="text-green font-bold flex-shrink-0">&#10003;</span><span><strong>Tout dans un seul colis, panneau compris</strong> &rarr; Sunology PLAY MAX ({MAX_PRICE}), mais seulement 700&nbsp;Wh</span></li>
            </ul>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Faut-il une batterie&nbsp;? Votre profil de pr&eacute;sence d&eacute;cide</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Un kit plug-and-play produit entre le milieu de matin&eacute;e et la fin d&apos;apr&egrave;s-midi. Sans batterie, cette &eacute;lectricit&eacute; est consomm&eacute;e <strong>en temps r&eacute;el</strong>&nbsp;: ce que le logement ne consomme pas &agrave; cet instant part sur le r&eacute;seau, sans r&eacute;mun&eacute;ration dans le cas g&eacute;n&eacute;ral d&apos;un kit sur prise. Une batterie stocke ce surplus pour le soir. Son int&eacute;r&ecirc;t d&eacute;pend donc moins de sa capacit&eacute; que d&apos;une question&nbsp;: <strong>o&ugrave; &ecirc;tes-vous entre 10h et 16h&nbsp;?</strong></p>
              <div className="space-y-4">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2 text-green">Pr&eacute;sent la journ&eacute;e (t&eacute;l&eacute;travail, retraite, parent au foyer)</h3>
                  <p className="text-xs text-charcoal-light mb-2">Vous autoconsommez d&eacute;j&agrave; l&apos;essentiel de la production en direct (85&nbsp;% dans notre m&eacute;thodologie).</p>
                  <p className="text-xs font-semibold text-amber-dark">&#10007; Batterie peu utile&nbsp;: environ {PRESENT.gain}&nbsp;&euro; de plus par an</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2 text-amber-dark">Pr&eacute;sence variable (alternance bureau et t&eacute;l&eacute;travail)</h3>
                  <p className="text-xs text-charcoal-light mb-2">Situation interm&eacute;diaire&nbsp;: la batterie r&eacute;cup&egrave;re le surplus des jours d&apos;absence.</p>
                  <p className="text-xs font-semibold text-stone">&mdash; Batterie optionnelle&nbsp;: environ {MID.gain}&nbsp;&euro; de plus par an</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2 text-green">Absent en journ&eacute;e (bureau, &eacute;tudes)</h3>
                  <p className="text-xs text-charcoal-light mb-2">En votre absence, le logement ne consomme que quelques dizaines de watts&nbsp;: sans batterie, l&apos;essentiel de la production part sur le r&eacute;seau.</p>
                  <p className="text-xs font-semibold text-green">&#10003; Batterie utile&nbsp;: environ {ABSENT.gain}&nbsp;&euro; de plus par an</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le calcul honn&ecirc;te&nbsp;: ce que rapporte une batterie</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Kit de {KIT_W}&nbsp;W plein sud &agrave; Lyon, soit environ {fr(PROD)}&nbsp;kWh par an, au tarif de {KWH_PRICE_LABEL}. Le surco&ucirc;t de la batterie est celui d&apos;un bo&icirc;tier batterie + onduleur par rapport &agrave; un simple micro-onduleur ({HOYMILES.name}, {priceLabel('hoymiles-hms-800w-2t')})&nbsp;: {SURCOUT_MIN}&nbsp;&euro; avec le SolarFlow 800 Pro 2, {SURCOUT_MAX}&nbsp;&euro; avec le Balco 260.</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Profil</th>
                      <th className="text-center p-3">Autoconsommation</th>
                      <th className="text-center p-3">&Eacute;conomies ann&eacute;e 1</th>
                      <th className="text-center p-3 rounded-tr-xl">Surco&ucirc;t rembours&eacute; en</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROFILES.map((p, i) => (
                      <tr key={p.label} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{p.label}</td>
                        <td className="text-center p-3 font-mono text-sm">{Math.round(p.sans * 100)}&nbsp;% &rarr; {Math.round(p.avec * 100)}&nbsp;%</td>
                        <td className="text-center p-3 font-mono text-sm">{p.eurSans} &rarr; {p.eurAvec}&nbsp;&euro; <span className="text-green">(+{p.gain}&nbsp;&euro;)</span></td>
                        <td className="text-center p-3 font-mono text-sm">{roiLabel(p.roiMin)} &agrave; {roiLabel(p.roiMax)} ans</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mb-6">Calcul via notre formule ROI (PR 0,85, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation {PANEL_DEGRADATION_LABEL}). Les taux d&apos;autoconsommation par profil sont des hypoth&egrave;ses, pas des mesures. Le retour sur investissement indiqu&eacute; est celui du seul surco&ucirc;t de la batterie.</p>

              <h3 className="font-bold text-lg mb-3">Exemple concret&nbsp;: Sunology PLAY ou PLAY MAX&nbsp;?</h3>
              <div className="grid md:grid-cols-2 gap-4 my-4">
                <div className="card-lg border-green/20 bg-green-pale/20">
                  <p className="font-bold text-green mb-2">Sans batterie (PLAY {PLAY.powerWc}&nbsp;W)</p>
                  <div className="space-y-2 text-sm text-charcoal-light">
                    <p>Investissement&nbsp;: <span className="font-mono font-medium">{PLAY_PRICE}</span></p>
                    <p>Absent en journ&eacute;e (40&nbsp;%)&nbsp;: <span className="font-mono font-medium">~{absentSans.savings}&nbsp;&euro;/an, ROI {fr(absentSans.roi)} ans</span></p>
                    <p>Pr&eacute;sent en journ&eacute;e (85&nbsp;%)&nbsp;: <span className="font-mono font-medium">~{presentSans.savings}&nbsp;&euro;/an, ROI {fr(presentSans.roi)} ans</span></p>
                  </div>
                </div>
                <div className="card-lg border-amber/20 bg-amber-pale/20">
                  <p className="font-bold text-amber-dark mb-2">Avec batterie (PLAY MAX, VAULT 700&nbsp;Wh)</p>
                  <div className="space-y-2 text-sm text-charcoal-light">
                    <p>Investissement&nbsp;: <span className="font-mono font-medium">{MAX_PRICE}</span></p>
                    <p>Absent en journ&eacute;e (70&nbsp;%)&nbsp;: <span className="font-mono font-medium">~{absentAvec.savings}&nbsp;&euro;/an, ROI {fr(absentAvec.roi)} ans</span></p>
                    <p>Pr&eacute;sent en journ&eacute;e (95&nbsp;%)&nbsp;: <span className="font-mono font-medium">~{presentAvec.savings}&nbsp;&euro;/an, ROI {fr(presentAvec.roi)} ans</span></p>
                  </div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed">Le PLAY MAX co&ucirc;te {fr(EXTRA)}&nbsp;&euro; de plus et sa sortie est plafonn&eacute;e &agrave; {MAX_OUTPUT_W}&nbsp;W. M&ecirc;me pour un foyer absent en journ&eacute;e, son ROI ({fr(absentAvec.roi)} ans) reste moins bon que celui du PLAY seul ({fr(absentSans.roi)} ans)&nbsp;; sur 25 ans, il g&eacute;n&egrave;re ~{fr(absentAvec.total25)}&nbsp;&euro; d&apos;&eacute;conomies contre ~{fr(absentSans.total25)}&nbsp;&euro;. Prix Sunology v&eacute;rifi&eacute;s sur sunology.eu ({MAX_PROMO}).</p>
              <div className="card bg-amber-pale/30 border-amber/10 mt-6">
                <p className="text-sm text-amber-dark"><strong>La conclusion honn&ecirc;te&nbsp;:</strong> une batterie de balcon n&apos;est d&eacute;fendable financi&egrave;rement que si vous &ecirc;tes absent pendant les heures de production. Pour les autres profils, son surco&ucirc;t met {roiLabel(PRESENT.roiMin)} ans &agrave; se rembourser&nbsp;: elle s&apos;ach&egrave;te pour le confort (soir&eacute;e, secours), pas pour le calcul.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Quelle capacit&eacute; choisir&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le <strong>talon de consommation</strong> d&apos;un appartement (frigo, box, veilles, VMC) tourne autour de 100 &agrave; 250&nbsp;W en continu. Sur un talon de {TALON_W}&nbsp;W, 1&nbsp;kWh tient environ {autonomyH(1)} heures. Trois seuils structurent le march&eacute;&nbsp;:</p>

              <h3 className="font-bold text-lg mb-3">700&nbsp;Wh&nbsp;: le stockage d&apos;appoint</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">C&apos;est la VAULT, int&eacute;gr&eacute;e au <Link href="/avis/sunology-play-max" className="text-green hover:underline font-semibold">Sunology PLAY MAX</Link> ou vendue seule ({priceLabel('sunology-vault')}). Environ {autonomyH(0.7)} heures de talon&nbsp;: une soir&eacute;e courte, pas une nuit. Au kWh stock&eacute;, c&apos;est le plus cher du comparatif ({perKwh(VAULT.priceEur, kwhOf('sunology-vault'))}&nbsp;&euro;/kWh).</p>

              <h3 className="font-bold text-lg mb-3">2 &agrave; 2,5&nbsp;kWh&nbsp;: le bon &eacute;quilibre pour un balcon</h3>
              <div className="flex items-center gap-4 my-4">
                <ProductThumb src={JACKERY.image!} alt={JACKERY.name} href={JACKERY.reviewSlug!} size="sm" />
                <ProductThumb src={BALCO.image!} alt={BALCO.name} href={BALCO.reviewSlug!} size="sm" />
                <ProductThumb src={STREAM.image!} alt={STREAM.name} href={STREAM.reviewSlug!} size="sm" />
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">La plage recommand&eacute;e pour 1 ou 2 panneaux&nbsp;: {autonomyH(2)} &agrave; {autonomyH(2.5)} heures de talon, de quoi couvrir la soir&eacute;e et le d&eacute;but de nuit avec la production de l&apos;apr&egrave;s-midi. C&apos;est la capacit&eacute; des bo&icirc;tiers vendus sans panneaux (SolarFlow 800 Pro 2, STREAM Ultra, SolarVault 3 Pro, Balco 260, BS2500 PRO), qui offrent le meilleur prix au kWh.</p>

              <h3 className="font-bold text-lg mb-3">5&nbsp;kWh et plus&nbsp;: le stockage r&eacute;sidentiel</h3>
              <p className="text-charcoal-light leading-relaxed">Au-del&agrave;, on sort du kit de balcon. Le <Link href="/avis/zendure-solarflow-mix" className="text-green hover:underline font-semibold">Zendure SolarFlow Mix</Link> (8&nbsp;kWh, d&egrave;s {priceLabel('zendure-solarflow-mix')}, environ {perKwh(MIX.priceEur, MIX_KWH)}&nbsp;&euro;/kWh) ou la <Link href="/avis/beem-battery" className="text-green hover:underline font-semibold">Beem Battery</Link> (6,6&nbsp;kWh d&egrave;s {priceLabel('beem-battery')}, pos&eacute;e par un &eacute;lectricien, existe en 10 et 13,4&nbsp;kWh) visent des maisons avec panneaux en toiture et une forte consommation. Un balcon de 450 &agrave; 900&nbsp;W ne les remplirait jamais en une journ&eacute;e.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Tableau comparatif des batteries de balcon 2026</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[720px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Batterie</th>
                      <th className="text-center p-3">Capacit&eacute;</th>
                      <th className="text-center p-3">Prix</th>
                      <th className="text-center p-3">Prix/kWh</th>
                      <th className="text-center p-3">Autonomie*</th>
                      <th className="text-center p-3">Garantie</th>
                      <th className="text-center p-3 rounded-tr-xl">Panneaux</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((row, i) => (
                      <tr key={row.name} className={`border-b border-border-light ${row.highlight ? 'bg-green-pale/30' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">
                          <div className="flex items-center gap-3">
                            {row.img && row.href && <ProductThumb src={row.img} alt={row.name} href={row.href} size="sm" />}
                            <span>
                              {row.href ? <Link href={row.href} className="text-green hover:underline">{row.name}</Link> : row.name}
                              {row.highlight && <span className="badge-green ml-2 text-xs">Choix budget</span>}
                              {row.buy && <span className="block mt-1 font-normal text-xs"><AffLink item={row.buy} position="comparison-table">Voir le prix chez {row.buy.merchant} &rarr;</AffLink></span>}
                            </span>
                          </div>
                        </td>
                        <td className="text-center p-3 font-mono text-sm">{fr(row.kwh)}&nbsp;kWh</td>
                        <td className="text-center p-3 font-mono text-sm text-amber-dark">{row.price}</td>
                        <td className="text-center p-3 font-mono text-sm">{row.ratio}</td>
                        <td className="text-center p-3 text-sm">~{autonomyH(row.kwh)}&nbsp;h</td>
                        <td className="text-center p-3 text-xs">{row.warranty}</td>
                        <td className="text-center p-3 text-xs">{row.panels}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">* Autonomie estim&eacute;e pour un talon de consommation de {TALON_W}&nbsp;W, batterie pleine. Prix TTC lus sur les sites des fabricants (SolarFlow 800 Pro 2 le 01/12/2026, Bluetti, Jackery et Zendure SolarFlow Mix le 20/11/2026, EcoFlow et ALLPOWERS le 18/11/2026, Sunology le 05/11/2026), souvent promotionnels, sans date de fin annonc&eacute;e. Prix des packs avec panneaux relev&eacute;s le 20/11/2026 (Jackery, Bluetti) et le 01/12/2026 (Zendure). Sunology STOREY&nbsp;: prix de juin 2026, non rev&eacute;rifi&eacute;. Beem Battery&nbsp;: vendue sur devis avec pose, couplage c&ocirc;t&eacute; r&eacute;seau (pas plug-and-play). Le SolarFlow 800 Plus est &eacute;puis&eacute; chez Zendure sur toutes ses versions (constat&eacute; le 23/11/2026).</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Analyse d&eacute;taill&eacute;e</h2>
              <div className="space-y-6">
                <div className="card-lg border-green/20 bg-green-pale/20">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div><div className="badge-green mb-2">Choix budget</div><h3 className="font-bold text-xl">Zendure SolarFlow 800 Pro 2</h3><p className="text-sm text-stone">Batterie 1,92&nbsp;kWh + onduleur 800&nbsp;W int&eacute;gr&eacute;s</p></div>
                    <div className="text-right"><div className="font-mono text-2xl font-bold text-green">{priceLabel('zendure-solarflow-800-pro-2')}</div><div className="text-xs text-stone">sans panneaux (pack 2 &times; 515&nbsp;W&nbsp;: 959&nbsp;&euro;)</div></div>
                  </div>
                  <p className="text-sm text-charcoal-light mt-4 leading-relaxed">Le SolarFlow 800 Plus &eacute;tait notre r&eacute;f&eacute;rence budget ({priceLabel('zendure-solarflow-800-plus')} au 5 novembre 2026, {perKwh(SF_PLUS.priceEur, kwhOf('zendure-solarflow-800-plus'))}&nbsp;&euro;/kWh), mais il est &eacute;puis&eacute; chez Zendure. En stock, le 800 Pro 2 reprend la m&ecirc;me formule&nbsp;: batterie de 1,92&nbsp;kWh et onduleur de 800&nbsp;W dans un bo&icirc;tier, pour {perKwh(SF_PRO2.priceEur, kwhOf('zendure-solarflow-800-pro-2'))}&nbsp;&euro;/kWh (prix barr&eacute; 979&nbsp;&euro;). On y branche directement ses panneaux&nbsp;; l&apos;application Zendure permet de programmer les plages de d&eacute;charge. Nous n&apos;avons pas pu v&eacute;rifier la dur&eacute;e de garantie de cette version. <Link href="/avis/zendure-solarflow-800-pro-2" className="text-green hover:underline">Lire notre avis &rarr;</Link></p>
                </div>

                <div className="card-lg">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4"><ProductThumb src={BALCO.image!} alt={BALCO.name} href={BALCO.reviewSlug!} size="lg" /><div><div className="badge-amber mb-2">Tout-en-un IP65</div><h3 className="font-bold text-xl">Bluetti Balco 260</h3><p className="text-sm text-stone">Onduleur SiC + batterie LFP 2,56&nbsp;kWh + 4 MPPT</p></div></div>
                    <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">{priceLabel('bluetti-balco-260')}</div><div className="text-xs text-stone">sans panneaux (pack 2 &times; 450&nbsp;W&nbsp;: 1&nbsp;019&nbsp;&euro;)</div></div>
                  </div>
                  <p className="text-sm text-charcoal-light mt-4 leading-relaxed">Un seul bo&icirc;tier IP65 (28,5&nbsp;kg) int&egrave;gre onduleur, batterie LFP et 4 entr&eacute;es MPPT, extensible jusqu&apos;&agrave; 15&nbsp;kWh. Son vrai atout est la sortie de secours&nbsp;: 1&nbsp;200&nbsp;W hors r&eacute;seau (2&nbsp;300&nbsp;W en bypass) pour alimenter des appareils pendant une coupure, ce que ne font pas les kits classiques. Prix promotionnel constat&eacute; le 20 novembre 2026 (barr&eacute; 1&nbsp;049&nbsp;&euro;), garantie 10 ans. Points faibles&nbsp;: poids, panneaux non inclus, application Bluetti encore en progr&egrave;s. <Link href="/avis/bluetti-balco-260" className="text-green hover:underline">Lire notre avis &rarr;</Link></p>
                </div>

                <div className="card-lg">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4"><ProductThumb src={JACKERY.image!} alt={JACKERY.name} href={JACKERY.reviewSlug!} size="lg" /><div><div className="badge-amber mb-2">Garantie 10 ans</div><h3 className="font-bold text-xl">Jackery SolarVault 3 Pro</h3><p className="text-sm text-stone">Batterie LFP 2,52&nbsp;kWh &middot; 4 MPPT</p></div></div>
                    <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">{priceLabel('jackery-solarvault-3-pro')}</div><div className="text-xs text-stone">sans panneaux (barr&eacute; 1&nbsp;139&nbsp;&euro;)</div></div>
                  </div>
                  <p className="text-sm text-charcoal-light mt-4 leading-relaxed">Au prix promotionnel du 20 novembre 2026, c&apos;est le meilleur prix au kWh des batteries en stock ({perKwh(JACKERY.priceEur, kwhOf('jackery-solarvault-3-pro'))}&nbsp;&euro;/kWh), avec 10 ans de garantie. Jackery propose des packs &agrave; 839&nbsp;&euro; (2 panneaux de 450&nbsp;W) et 959&nbsp;&euro; (2 &times; 500&nbsp;W). Revers&nbsp;: un prix tr&egrave;s d&eacute;pendant des promotions et un &eacute;cosyst&egrave;me moins int&eacute;gr&eacute; que Zendure ou Bluetti. <Link href="/avis/jackery-solarvault-3-pro" className="text-green hover:underline">Lire notre avis &rarr;</Link></p>
                </div>

                <div className="card-lg">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4"><ProductThumb src={STREAM.image!} alt={STREAM.name} href={STREAM.reviewSlug!} size="lg" /><div><div className="badge-amber mb-2">Extensible</div><h3 className="font-bold text-xl">EcoFlow STREAM Ultra</h3><p className="text-sm text-stone">Batterie LFP 1,92&nbsp;kWh + onduleur 800&nbsp;W &middot; jusqu&apos;&agrave; 11,52&nbsp;kWh</p></div></div>
                    <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">{priceLabel('ecoflow-stream-ultra')}</div><div className="text-xs text-stone">sans panneaux (barr&eacute; 1&nbsp;299&nbsp;&euro;)</div></div>
                  </div>
                  <p className="text-sm text-charcoal-light mt-4 leading-relaxed">Le successeur du PowerStream, qui n&apos;est plus vendu par EcoFlow France. Contrairement &agrave; lui, le STREAM Ultra int&egrave;gre sa batterie&nbsp;: plus besoin d&apos;une station DELTA s&eacute;par&eacute;e. Il s&apos;&eacute;tend jusqu&apos;&agrave; 11,52&nbsp;kWh avec des batteries STREAM AC Pro et offre une sortie de secours. Plus cher au kWh ({perKwh(STREAM.priceEur, kwhOf('ecoflow-stream-ultra'))}&nbsp;&euro;) que Jackery ou Bluetti, il vaut surtout pour son application et son extensibilit&eacute;. <Link href="/avis/ecoflow-stream-ultra" className="text-green hover:underline">Lire notre avis &rarr;</Link></p>
                </div>

                <div className="card-lg">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4"><ProductThumb src={MAX.image!} alt={MAX.name} href={MAX.reviewSlug!} size="lg" /><div><div className="badge-amber mb-2">Kit + batterie tout compris</div><h3 className="font-bold text-xl">Sunology PLAY MAX</h3><p className="text-sm text-stone">Station {MAX.powerWc}&nbsp;W + VAULT 700&nbsp;Wh</p></div></div>
                    <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">{MAX_PRICE}</div><div className="text-xs text-stone">{MAX_PROMO}</div></div>
                  </div>
                  <p className="text-sm text-charcoal-light mt-4 leading-relaxed">La solution la plus simple&nbsp;: panneau, onduleur et batterie dans un seul colis, install&eacute;s comme un PLAY. La VAULT est amovible (3,7&nbsp;kg, IP65), utilisable en camping. Mais 700&nbsp;Wh ne couvrent qu&apos;environ {autonomyH(0.7)} heures de talon, les cellules sont en Li-ion (pas LFP) et la sortie est plafonn&eacute;e &agrave; {MAX_OUTPUT_W}&nbsp;W. Pour plus de capacit&eacute;, Sunology propose la batterie fixe STOREY (2,2&nbsp;kWh, {fr(STOREY.price)}&nbsp;&euro; en juin 2026), la plus ch&egrave;re au kWh apr&egrave;s la VAULT. <Link href="/avis/sunology-play-max" className="text-green hover:underline">Lire notre avis &rarr;</Link></p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">LFP&nbsp;: la chimie &agrave; privil&eacute;gier</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">La quasi-totalit&eacute; des batteries de ce comparatif utilisent la chimie <strong>LiFePO4 (LFP)</strong>&nbsp;; la VAULT de Sunology est l&apos;exception (Li-ion).</p>
              <div className="grid md:grid-cols-3 gap-4 my-6">
                <div className="card"><h3 className="font-bold text-sm mb-2 text-green">Dur&eacute;e de vie</h3><p className="text-xs text-charcoal-light">3&nbsp;000 &agrave; 6&nbsp;000 cycles annonc&eacute;s, contre 500 &agrave; 1&nbsp;000 pour les Li-ion NMC&nbsp;: 8 &agrave; 16 ans d&apos;usage quotidien.</p></div>
                <div className="card"><h3 className="font-bold text-sm mb-2 text-green">S&eacute;curit&eacute;</h3><p className="text-xs text-charcoal-light">Chimie stable, bien moins sujette &agrave; l&apos;emballement thermique qu&apos;une Li-ion NMC.</p></div>
                <div className="card"><h3 className="font-bold text-sm mb-2 text-green">Temp&eacute;ratures</h3><p className="text-xs text-charcoal-light">Bonne tenue en d&eacute;charge, mais la charge sous 0&nbsp;&deg;C est souvent bloqu&eacute;e&nbsp;: v&eacute;rifiez la fiche technique pour un bo&icirc;tier pos&eacute; dehors.</p></div>
              </div>
              <div className="card bg-amber-pale/30 border-amber/10">
                <p className="text-sm text-amber-dark"><strong>Point de vigilance&nbsp;:</strong> une batterie vendue &laquo;&nbsp;LiFePO4&nbsp;&raquo; avec un an de garantie seulement est un signal d&apos;alerte sur la qualit&eacute; des cellules. Les marques s&eacute;rieuses garantissent 5 &agrave; 10 ans.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ajouter une batterie &agrave; un kit existant</h2>
              <div className="space-y-3">
                <div className="card">
                  <h3 className="font-bold text-sm">Batterie &agrave; entr&eacute;e solaire (la plus courante)</h3>
                  <p className="text-xs text-charcoal-light mt-1">SolarFlow 800 Pro 2, Balco 260, SolarVault 3 Pro, STREAM Ultra, BS2500 PRO&nbsp;: les panneaux se branchent directement sur le bo&icirc;tier, qui int&egrave;gre son propre onduleur. Avec un kit d&eacute;j&agrave; install&eacute; (Sunology PLAY, Beem On, Sunethic F500&hellip;), vous r&eacute;utilisez les panneaux mais le micro-onduleur d&apos;origine ne sert plus.</p>
                </div>
                <div className="card">
                  <h3 className="font-bold text-sm">Batterie coupl&eacute;e c&ocirc;t&eacute; r&eacute;seau</h3>
                  <p className="text-xs text-charcoal-light mt-1">Elle se raccorde au circuit du logement et laisse le kit intact. C&apos;est le cas de la Beem Battery, pos&eacute;e par un &eacute;lectricien, &agrave; un tout autre niveau de prix.</p>
                </div>
                <div className="card">
                  <h3 className="font-bold text-sm">Sunology PLAY + VAULT</h3>
                  <p className="text-xs text-charcoal-light mt-1">La compatibilit&eacute; d&apos;une VAULT achet&eacute;e seule avec un PLAY ou un GO d&eacute;j&agrave; install&eacute; n&apos;est pas document&eacute;e par Sunology&nbsp;: demandez une confirmation &eacute;crite avant d&apos;acheter (voir notre <Link href="/avis/sunology-vault" className="text-green hover:underline">avis VAULT</Link>).</p>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">Si vous pensez ajouter une batterie un jour, <strong>anticipez ce choix d&egrave;s l&apos;achat</strong>&nbsp;: un bo&icirc;tier batterie + onduleur achet&eacute; d&egrave;s le d&eacute;part &eacute;vite de payer deux onduleurs.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Bien utiliser sa batterie</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green"><h3 className="font-bold text-sm mb-1">Lancez les gros appareils en journ&eacute;e</h3><p className="text-xs text-charcoal-light">Lave-linge et lave-vaisselle entre 11h et 15h consomment la production en direct et laissent la batterie pour le soir.</p></div>
                <div className="card border-l-4 border-l-green"><h3 className="font-bold text-sm mb-1">Gardez une r&eacute;serve d&apos;environ 10 &agrave; 20&nbsp;%</h3><p className="text-xs text-charcoal-light">La plupart des applications permettent de fixer un seuil de d&eacute;charge minimal&nbsp;; il m&eacute;nage les cellules et garde de quoi faire face &agrave; une coupure.</p></div>
                <div className="card border-l-4 border-l-green"><h3 className="font-bold text-sm mb-1">Programmez la d&eacute;charge sur vos heures de consommation</h3><p className="text-xs text-charcoal-light">Les applications Zendure, EcoFlow, Bluetti et Jackery permettent de choisir les plages horaires et la puissance restitu&eacute;e. Voir aussi notre guide pour <Link href="/guide/optimiser-autoconsommation-solaire" className="text-green hover:underline">optimiser l&apos;autoconsommation</Link>.</p></div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">&Agrave; &eacute;viter si&hellip;</h2>
              <div className="space-y-3">
                {[
                  <>Vous &ecirc;tes pr&eacute;sent toute la journ&eacute;e&nbsp;: le surco&ucirc;t met {roiLabel(PRESENT.roiMin)} ans &agrave; se rembourser.</>,
                  <>Votre kit fait moins de 300&nbsp;W&nbsp;: la production ne remplira pas une batterie de 2&nbsp;kWh.</>,
                  <>Votre balcon est orient&eacute; nord&nbsp;: le stockage ne compense pas une production trop faible.</>,
                  <>Vous d&eacute;m&eacute;nagez dans deux ans&nbsp;: m&ecirc;me dans le cas favorable, le surco&ucirc;t met {roiLabel(ABSENT.roiMin)} &agrave; {roiLabel(ABSENT.roiMax)} ans &agrave; se rembourser (le bo&icirc;tier se d&eacute;monte, mais l&apos;investissement est immobilis&eacute;).</>,
                  <>Vous n&apos;avez pas encore de kit&nbsp;: commencez sans batterie, mesurez votre autoconsommation r&eacute;elle quelques mois, puis d&eacute;cidez.</>,
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-amber-dark mt-0.5 text-sm font-bold">&#10007;</span>
                    <p className="text-sm text-charcoal-light">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict par profil</h2>
              <div className="space-y-4">
                <div className="card-lg border-green/20 bg-green-pale/20">
                  <h3 className="font-bold text-green mb-1">Pr&eacute;sent en journ&eacute;e &rarr; kit seul, sans batterie</h3>
                  <p className="text-sm text-charcoal-light">Le meilleur ROI, de loin. Commencez par un <Link href="/comparatif/meilleur-kit-solaire-2026" className="text-green hover:underline">kit Sunology PLAY ({PLAY_PRICE}) ou Beem On 500 Wc ({priceLabel('beem-on-500w')}, en pr&eacute;commande)</Link>. Vous pourrez ajouter une batterie plus tard.</p>
                </div>
                <div className="card-lg border-amber/20 bg-amber-pale/20">
                  <h3 className="font-bold text-amber-dark mb-1">Absent en journ&eacute;e, budget serr&eacute; &rarr; SolarFlow 800 Pro 2 ou SolarVault 3 Pro</h3>
                  <p className="text-sm text-charcoal-light">Les deux meilleurs prix au kWh en stock. Le Jackery offre plus de capacit&eacute; et 10 ans de garantie, le Zendure co&ucirc;te moins cher &agrave; l&apos;achat.</p>
                </div>
                <div className="card-lg">
                  <h3 className="font-bold mb-1">Besoin d&apos;un secours en cas de coupure &rarr; Bluetti Balco 260</h3>
                  <p className="text-sm text-charcoal-light">Bo&icirc;tier IP65 pos&eacute; dehors, 4 MPPT, sortie hors r&eacute;seau. Le plus polyvalent, si le budget suit.</p>
                </div>
                <div className="card-lg">
                  <h3 className="font-bold mb-1">Simplicit&eacute; avant tout &rarr; Sunology PLAY MAX</h3>
                  <p className="text-sm text-charcoal-light">Un seul colis, une seule installation. Vous payez la simplicit&eacute;&nbsp;: 700&nbsp;Wh pour {fr(EXTRA)}&nbsp;&euro; de plus que le PLAY.</p>
                </div>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
              <p className="font-semibold mb-1">Avec ou sans batterie&nbsp;: quel ROI pour votre situation&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-3">Le calculateur compare les deux sc&eacute;narios selon votre d&eacute;partement et votre pr&eacute;sence en journ&eacute;e.</p>
              <Link href="/calculateur" className="btn-primary inline-flex mt-1">Calculer mes &eacute;conomies &rarr;</Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">{faq.question}<span className="text-stone group-open:rotate-180 transition-transform">&#9660;</span></summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <OuAcheter
              intro="Trois batteries de balcon de ce comparatif, en stock chez leur fabricant et vendues sans panneaux. Vérifiez la compatibilité avec vos panneaux (tension, puissance) avant d’acheter."
              rows={[
                { item: BUY.solarflow800Pro2, note: `${priceLabel('zendure-solarflow-800-pro-2')}, 1,92 kWh, onduleur 800 W intégré` },
                { item: BUY.balco260, note: `${priceLabel('bluetti-balco-260')}, 2,56 kWh, IP65, sortie de secours` },
                { item: BUY.streamUltra, note: `${priceLabel('ecoflow-stream-ultra')}, 1,92 kWh extensible à 11,52 kWh` },
              ]}
            />

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/avis/bluetti-balco-260" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Bluetti Balco 260</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le tout-en-un onduleur + batterie 2,56&nbsp;kWh avec secours</p>
                </Link>
                <Link href="/avis/jackery-solarvault-3-pro" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Jackery SolarVault 3 Pro</h3>
                  <p className="text-xs text-charcoal-light mt-1">Stockage LFP 2,52&nbsp;kWh garanti 10 ans</p>
                </Link>
                <Link href="/avis/ecoflow-stream-ultra" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis EcoFlow STREAM Ultra</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le successeur du PowerStream, extensible &agrave; 11,52&nbsp;kWh</p>
                </Link>
                <Link href="/avis/sunology-play-max" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Sunology PLAY MAX</h3>
                  <p className="text-xs text-charcoal-light mt-1">Kit + batterie VAULT 700&nbsp;Wh dans un seul colis</p>
                </Link>
                <Link href="/guide/optimiser-autoconsommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Optimiser son autoconsommation solaire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Talon, surplus, d&eacute;calage des usages&nbsp;: les leviers avant d&apos;acheter une batterie</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comparatif des meilleurs kits 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les kits sans batterie, class&eacute;s par profil</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />
            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed"><strong>M&eacute;thodologie&nbsp;:</strong> tarif {KWH_PRICE_LABEL} (TRV EDF en vigueur depuis le {KWH_PRICE_SINCE}), inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, Performance Ratio 0,85, r&eacute;f&eacute;rence Lyon exposition sud, dur&eacute;e 25 ans. Taux d&apos;autoconsommation par profil indiqu&eacute;s dans chaque tableau. Produits analys&eacute;s sur fiches techniques et prix publics, pas test&eacute;s physiquement. <strong>Transparence&nbsp;:</strong> certains liens sont affili&eacute;s&nbsp;; si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Comparatif ind&eacute;pendant&nbsp;&mdash; <Link href="/a-propos" className="text-green hover:underline">en savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
