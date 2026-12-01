import Link from 'next/link';
import { regionHref } from '@/data/regions';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { withCanonicalOg } from '@/lib/metadata';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { BUY } from '@/lib/affiliate';
import {
  KWH_PRICE_EUR,
  KWH_PRICE_LABEL,
  KWH_PRICE_SHORT,
  KWH_PRICE_SINCE,
  KWH_PRICE_SOURCE_URL,
  KWH_INFLATION_RATE,
  KWH_INFLATION_LABEL,
  KWH_INFLATION_SOURCE,
  PANEL_DEGRADATION_RATE,
  PANEL_DEGRADATION_LABEL,
  AUTOCONSO_STANDARD,
  calculateProductionKwh,
  calculateFirstYearSavings,
  calculateROIYears,
  calculateTotalSavings25Years,
} from '@/lib/pricing';
import { productibleDepartement } from '@/lib/rentabilite-departements';
import { PRODUCTS, priceLabel, verifiedLabel } from '@/data/products';
import ORIENT from '@/data/pvgis-orientations.json';

export const metadata: Metadata = withCanonicalOg({
  title: 'Combien rapporte un panneau solaire de balcon ? Calcul 2026',
  description: 'Combien rapporte un panneau solaire de balcon en 2026 : économies par ville, prix du kWh, scénarios de hausse, abonnement et heures creuses.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/combien-rapporte-panneau-solaire-balcon',
  },
});

// Chiffres calculés avec pricing.ts (méthode du site) et products.ts (prix et puissances vérifiés).
const fr = (n: number) => n.toLocaleString('fr-FR');
const fr2 = (n: number) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const round10 = (n: number) => Math.round(n / 10) * 10;
const PLAY = PRODUCTS['sunology-play'];
const GO = PRODUCTS['sunology-go'];

// ─── Production et économies par ville ────────────────────────────────────
// Productible du département de la ville (PVGIS 5.3 à la préfecture, recalé sur la référence Lyon).
const CITIES = [
  { city: 'Marseille', region: "Provence-Alpes-Côte d'Azur", irr: productibleDepartement('13') },
  { city: 'Toulouse', region: 'Occitanie', irr: productibleDepartement('31') },
  { city: 'Lyon', region: 'Auvergne-Rhône-Alpes', irr: productibleDepartement('69') },
  { city: 'Nantes', region: 'Pays de la Loire', irr: productibleDepartement('44') },
  { city: 'Paris', region: 'Île-de-France', irr: productibleDepartement('75') },
  { city: 'Strasbourg', region: 'Grand Est', irr: productibleDepartement('67') },
  { city: 'Lille', region: 'Hauts-de-France', irr: productibleDepartement('59') },
];
function sim(kit: { priceEur: number; powerWc: number }, irr: number) {
  const input = { kitPriceEur: kit.priceEur, kitPowerWc: kit.powerWc, productibleKwhPerKwc: irr };
  return {
    prod: calculateProductionKwh(input),
    eco: Math.round(calculateFirstYearSavings(input)),
    roi: calculateROIYears(input),
    tot25: round10(calculateTotalSavings25Years(input)),
  };
}
const cityData = CITIES.map((c) => ({ ...c, big: sim(PLAY, c.irr), small: sim(GO, c.irr) }));
const city = (name: string) => cityData.find((c) => c.city === name)!;
const MRS = city('Marseille');
const PAR = city('Paris');
const LIL = city('Lille');
const MRS_VS_LIL = Math.round((MRS.irr / LIL.irr - 1) * 100);

// ─── Scénarios de prix (PLAY, Lyon sud, 85 % autoconsommés) ──────────────
const EX = { kitPriceEur: PLAY.priceEur, kitPowerWc: PLAY.powerWc };
const productionLyon = calculateProductionKwh(EX);
const savings1 = calculateFirstYearSavings(EX);
/** Scénario à inflation fixe (dégradation des panneaux incluse) : ROI et cumul 25 ans. */
function scenario(inflation: number) {
  let cumul = 0;
  let roi: number | null = null;
  for (let y = 1; y <= 25; y++) {
    const yearSavings = savings1 * Math.pow(1 + inflation, y - 1) * Math.pow(1 - PANEL_DEGRADATION_RATE, y - 1);
    if (roi === null && cumul + yearSavings >= PLAY.priceEur) roi = Math.round((y - 1 + (PLAY.priceEur - cumul) / yearSavings) * 10) / 10;
    cumul += yearSavings;
  }
  return { roi: roi ?? 25, total25: Math.round(cumul) };
}
const flat = scenario(0);
const high = scenario(0.05);
const standardRoi = calculateROIYears(EX);
const standardTotal = calculateTotalSavings25Years(EX);
const tarifIn10y = (rate: number) => fr(Math.round(KWH_PRICE_EUR * Math.pow(1 + rate, 10) * 100) / 100);

// Tarif Bleu Base 6 kVA TTC au 1er février 2026 (historique, grille EDF) : sert à la variation d'août.
const KWH_FEB_2026 = 0.194;
const kwhChangePct = Math.round(((KWH_PRICE_EUR - KWH_FEB_2026) / KWH_FEB_2026) * 1000) / 10;
const KWH_FEB_2026_LABEL = `${KWH_FEB_2026.toLocaleString('fr-FR', { minimumFractionDigits: 4 })} €`;
// Abonnement Base 6 kVA TTC au 1er août 2026 (grille EDF Tarif Bleu) : un kit ne le fait pas baisser.
const ABO_MOIS = 15.86;
const aboAn = Math.round(ABO_MOIS * 12 * 100) / 100;
// Tarif d'achat du surplus (installations sous contrat, arrêté du 1er juin 2026) : 1,1 c€/kWh HT.
const OA_SURPLUS_EUR_HT = 0.011;
const ratioAutoconsoVsVente = Math.round(KWH_PRICE_EUR / OA_SURPLUS_EUR_HT);

// ─── Orientation : PVGIS 5.3 à Paris (scripts/pvgis-orientations.mjs) ─────
type OrRes = { E_y: number };
const PARIS_OR = (ORIENT as unknown as { villes: Record<string, { resultats: Record<string, OrRes> }> }).villes['75'].resultats;
const pctOf = (key: string) => Math.round((PARIS_OR[key].E_y / PARIS_OR['sud-30'].E_y) * 100);

const faqData = [
  { question: 'Combien rapporte un panneau solaire de balcon par an ?', answer: `Avec un kit comme le Sunology PLAY (${PLAY.powerWc} W, ${priceLabel('sunology-play')}) et le tarif réglementé à ${KWH_PRICE_LABEL}, comptez environ ${LIL.big.eco} à ${MRS.big.eco} € d'économies la première année en exposition sud selon votre région (85 % d'autoconsommation), pour une production de ${fr(LIL.big.prod)} à ${fr(MRS.big.prod)} kWh par an.` },
  { question: 'Est-ce que ça vaut le coup à Paris ?', answer: `Oui, si le balcon est bien exposé. Le Sunology PLAY (${PLAY.powerWc} W) produit environ ${fr(PAR.big.prod)} kWh/an à Paris plein sud, soit ~${PAR.big.eco} € d'économies la première année. Il est remboursé en ~${fr(PAR.big.roi)} ans (inflation de ${KWH_INFLATION_LABEL}, dégradation des panneaux de ${PANEL_DEGRADATION_LABEL}). C'est moins qu'à Marseille, mais l'investissement reste rentable sur la durée de vie des panneaux.` },
  { question: 'Quel est le prix du kWh en 2026 ?', answer: `Le tarif réglementé EDF (Tarif Bleu, option Base, 6 kVA) est de ${KWH_PRICE_LABEL} TTC depuis le ${KWH_PRICE_SINCE}, contre ${KWH_FEB_2026_LABEL} au 1er février 2026, soit +${fr(kwhChangePct)} % sur le prix du kWh. En moyenne, les tarifs bleus résidentiels ont augmenté de 2,51 % TTC au 1er août 2026 (délibération CRE n° 2026-147).` },
  { question: 'Le prix de l’électricité va-t-il encore augmenter ?', answer: `Personne ne peut le garantir. La hausse d'août 2026 vient surtout du tarif d'utilisation des réseaux (TURPE) et du nouveau mécanisme de capacité, mis en place depuis la fin de l'ARENH le 31 décembre 2025. Entre 2012 et 2026, le tarif Base est passé d'environ 0,126 € à ${KWH_PRICE_SHORT} le kWh : nos calculs reprennent cette moyenne (${KWH_INFLATION_LABEL}), ce n'est pas une prévision. Chaque hausse améliore la rentabilité du kit, chaque baisse la réduit.` },
  { question: 'Un kit solaire fait-il baisser l’abonnement ?', answer: `Non. Le kit réduit uniquement les kWh achetés. L'abonnement Base 6 kVA (${fr2(ABO_MOIS)} € TTC par mois au 1er août 2026) ne dépend pas de la consommation et reste identique. C'est pourquoi une hausse du prix du kWh profite au kit, alors qu'une hausse de l'abonnement ne change rien à sa rentabilité.` },
  { question: 'Les nouvelles heures creuses changent-elles quelque chose pour un kit solaire ?', answer: 'Seulement si vous avez l’option heures pleines / heures creuses. Enedis déplace progressivement une partie des 8 heures creuses en journée (entre 11 h et 17 h en hiver, entre 10 h et 18 h en été) : la deuxième phase commence le 1er décembre 2026 et s’étale jusqu’à fin octobre 2027. Pendant ces heures creuses de l’après-midi, chaque kWh produit remplace un kWh acheté moins cher, donc fait un peu moins économiser. En option Base, rien ne change.' },
  { question: 'Faut-il une batterie pour être rentable ?', answer: 'Non. Sans batterie, le kit alimente en temps réel le talon de consommation (frigo, box, veilles) : c’est déjà rentable. Une batterie augmente l’autoconsommation, mais coûte plusieurs centaines d’euros de plus, ce qui allonge le retour sur investissement, sauf si vous êtes absent toute la journée.' },
];

export default function CombienRapportePage() {
  return (
    <>
      <SchemaArticle title="Combien rapporte un panneau solaire de balcon ? Calcul réel 2026" description="Économies d'un panneau solaire de balcon par ville, prix du kWh en 2026 et scénarios d'évolution du tarif." url="https://monbalconsolaire.fr/blog/combien-rapporte-panneau-solaire-balcon" datePublished="2026-03-21" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: 'Combien rapporte un panneau solaire' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: 'Combien rapporte un panneau solaire' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Analyse chiffr&eacute;e</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Combien rapporte un panneau solaire de balcon&nbsp;? Calcul r&eacute;el 2026</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Pas de promesses marketing, pas d&apos;estimations floues&nbsp;: la production et les &eacute;conomies d&apos;un kit dans 7 villes fran&ccedil;aises, calcul&eacute;es avec les donn&eacute;es PVGIS et le tarif r&eacute;glement&eacute; en vigueur, puis ce que changent le prix du kWh, l&apos;abonnement et les nouvelles heures creuses.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>21 mars 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>12 min de lecture</span></div>
          </div>

          <div className="card-lg bg-amber-pale/30 border-amber/10 mb-10">
            <h2 className="font-bold text-lg mb-3">La formule de calcul</h2>
            <div className="bg-white rounded-brand p-4 font-mono text-sm text-charcoal text-center mb-3">
              <strong>Production (kWh/an)</strong> = Puissance (kWc) &times; Productible (kWh/kWc/an) &times; 0,85
            </div>
            <div className="bg-white rounded-brand p-4 font-mono text-sm text-charcoal text-center mb-3">
              <strong>&Eacute;conomies (&euro;/an)</strong> = Production (kWh) &times; 85&nbsp;% autoconsomm&eacute;s &times; Tarif r&eacute;glement&eacute; ({KWH_PRICE_LABEL})
            </div>
            <p className="text-xs text-stone">Le coefficient 0,85 int&egrave;gre les pertes r&eacute;elles&nbsp;: c&acirc;blage, temp&eacute;rature, ombrage partiel, poussi&egrave;re. Le productible vient de PVGIS (Commission europ&eacute;enne). Le tarif est celui en vigueur depuis le {KWH_PRICE_SINCE} (option Base, 6 kVA).</p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Production et &eacute;conomies par ville</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Deux kits de r&eacute;f&eacute;rence disponibles&nbsp;: le Sunology PLAY ({PLAY.powerWc}&nbsp;W, {priceLabel('sunology-play')}, prix v&eacute;rifi&eacute; le {verifiedLabel('sunology-play')}) et le Sunology GO ({GO.powerWc}&nbsp;W, {priceLabel('sunology-go')}, v&eacute;rifi&eacute; le {verifiedLabel('sunology-go')}). Toutes les estimations supposent une orientation plein sud et une inclinaison d&apos;environ 30&deg;. Pour l&apos;effet de l&apos;orientation, voir notre <Link href="/guide/orientation-panneau-solaire-balcon" className="text-green font-semibold hover:underline">guide sur l&apos;orientation</Link>.</p>

              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[700px]">
                  <thead><tr className="bg-green text-white">
                    <th className="text-left p-3 rounded-tl-xl">Ville</th>
                    <th className="text-center p-3">Productible</th>
                    <th className="text-center p-3">Prod. PLAY</th>
                    <th className="text-center p-3">&Eacute;co. PLAY</th>
                    <th className="text-center p-3">ROI PLAY</th>
                    <th className="text-center p-3">Prod. GO</th>
                    <th className="text-center p-3">&Eacute;co. GO</th>
                    <th className="text-center p-3 rounded-tr-xl">ROI GO</th>
                  </tr></thead>
                  <tbody>
                    {cityData.map((c, i) => (
                      <tr key={c.city} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3"><span className="font-semibold">{c.city}</span><br /><Link href={regionHref(c.region)} className="text-xs text-green hover:underline">{c.region}</Link></td>
                        <td className="text-center p-3 font-mono text-xs">{fr(c.irr)} kWh/kWc</td>
                        <td className="text-center p-3 font-mono text-sm text-green">{fr(c.big.prod)} kWh</td>
                        <td className="text-center p-3 font-mono text-sm font-medium text-amber-dark">{c.big.eco} &euro;</td>
                        <td className="text-center p-3 font-mono text-sm">{fr(c.big.roi)} ans</td>
                        <td className="text-center p-3 font-mono text-sm text-green">{fr(c.small.prod)} kWh</td>
                        <td className="text-center p-3 font-mono text-sm text-amber-dark">{c.small.eco} &euro;</td>
                        <td className="text-center p-3 font-mono text-sm">{fr(c.small.roi)} ans</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">Source&nbsp;: PVGIS 5.3 (Commission europ&eacute;enne) &agrave; la pr&eacute;fecture du d&eacute;partement. Tarif {KWH_PRICE_LABEL}, pertes 0,85, autoconsommation 85&nbsp;%, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}.</p>
              <p className="text-sm text-charcoal-light mt-2">&rarr; Retrouvez ces kits dans notre <Link href="/comparatif/meilleur-kit-solaire-2026" className="text-green font-semibold hover:underline">comparatif des meilleurs kits solaires 2026</Link>, ou votre d&eacute;partement sur la <Link href="/etude/rentabilite-kit-solaire-balcon-departement" className="text-green font-semibold hover:underline">carte de rentabilit&eacute; par d&eacute;partement</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que ces chiffres signifient concr&egrave;tement</h2>
              <div className="space-y-4 my-6">
                <div className="card border-l-4 border-l-green">
                  <div className="flex items-start gap-3">
                    <ProductThumb src={PLAY.image!} alt={PLAY.name} href={PLAY.reviewSlug!} size="sm" />
                    <div>
                      <h3 className="font-bold text-sm mb-1">&Agrave; Marseille avec un Sunology PLAY ({PLAY.powerWc}&nbsp;W)</h3>
                      <p className="text-xs text-charcoal-light">{fr(MRS.big.prod)}&nbsp;kWh par an, de quoi couvrir un r&eacute;frig&eacute;rateur, une box et les veilles d&apos;un logement. &Eacute;conomies&nbsp;: ~{MRS.big.eco}&nbsp;&euro; la premi&egrave;re ann&eacute;e, kit rembours&eacute; en {fr(MRS.big.roi)} ans, environ {fr(MRS.big.tot25)}&nbsp;&euro; &eacute;conomis&eacute;s sur 25 ans.</p>
                    </div>
                  </div>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">&Agrave; Paris avec un Sunology GO ({GO.powerWc}&nbsp;W)</h3>
                  <p className="text-xs text-charcoal-light">{fr(PAR.small.prod)}&nbsp;kWh par an. C&apos;est moins, mais &agrave; {priceLabel('sunology-go')} le kit, il est rembours&eacute; en {fr(PAR.small.roi)} ans. Sur 25 ans&nbsp;: environ {fr(PAR.small.tot25)}&nbsp;&euro;.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1">&Agrave; Lille avec un Sunology PLAY ({PLAY.powerWc}&nbsp;W)</h3>
                  <p className="text-xs text-charcoal-light">M&ecirc;me dans la r&eacute;gion la moins ensoleill&eacute;e, les chiffres restent positifs&nbsp;: {fr(LIL.big.prod)}&nbsp;kWh par an, ~{LIL.big.eco}&nbsp;&euro; la premi&egrave;re ann&eacute;e, ROI en {fr(LIL.big.roi)} ans, environ {fr(LIL.big.tot25)}&nbsp;&euro; sur 25 ans &agrave; condition d&apos;une bonne exposition.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le prix du kWh en 2026</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Ce que rapporte un kit, c&apos;est le prix des kWh que vous n&apos;achetez plus. Depuis le {KWH_PRICE_SINCE}, le tarif r&eacute;glement&eacute; EDF (Tarif Bleu) est de <span className="data-highlight">{KWH_PRICE_LABEL} TTC</span> en option Base, 6 kVA.</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[400px]">
                  <thead><tr className="bg-green text-white">
                    <th className="text-left p-3 rounded-tl-xl">Date d&apos;effet</th><th className="text-center p-3">Prix du kWh Base 6 kVA TTC</th><th className="text-center p-3 rounded-tr-xl">Variation du kWh</th>
                  </tr></thead>
                  <tbody>
                    <tr className="border-b border-border-light bg-white"><td className="p-3 font-semibold">1er f&eacute;vrier 2026</td><td className="text-center p-3 font-mono">{KWH_FEB_2026_LABEL}</td><td className="text-center p-3 font-mono text-sm">&mdash;</td></tr>
                    <tr className="border-b border-border-light bg-cream/50"><td className="p-3 font-semibold">{KWH_PRICE_SINCE}</td><td className="text-center p-3 font-mono">{KWH_PRICE_LABEL.replace('/kWh', '')}</td><td className="text-center p-3 font-mono text-sm">+{fr(kwhChangePct)}&nbsp;%</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">La CRE a propos&eacute; une hausse moyenne de 2,51&nbsp;% TTC des tarifs bleus r&eacute;sidentiels au 1<sup>er</sup> ao&ucirc;t 2026 (d&eacute;lib&eacute;ration n&deg;&nbsp;2026-147 du 15 juillet 2026). Elle l&apos;explique surtout par la hausse du tarif d&apos;utilisation des r&eacute;seaux (TURPE, environ +1,14&nbsp;% TTC) et par le nouveau m&eacute;canisme de capacit&eacute;, qui p&egrave;se sur tous les volumes depuis la fin de l&apos;ARENH le 31 d&eacute;cembre 2025 (environ +1,73&nbsp;%), en partie compens&eacute;es par la baisse des co&ucirc;ts commerciaux et des certificats d&apos;&eacute;conomies d&apos;&eacute;nergie (&minus;0,32&nbsp;%) et une l&eacute;g&egrave;re baisse de l&apos;accise.</p>
              <p className="text-charcoal-light leading-relaxed">Sur plus longue p&eacute;riode, la hausse est nette&nbsp;: {KWH_INFLATION_SOURCE.charAt(0).toLowerCase() + KWH_INFLATION_SOURCE.slice(1)}, soit environ {KWH_INFLATION_LABEL}. Le prochain mouvement possible est le 1<sup>er</sup> f&eacute;vrier 2027&nbsp;; aucune proposition de la CRE n&apos;&eacute;tait publi&eacute;e au 23 novembre 2026.</p>
              <p className="text-xs text-stone mt-3">Source&nbsp;: <a href={KWH_PRICE_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-green underline">grille EDF &laquo;&nbsp;Tarif Bleu&nbsp;&raquo; applicable au 1<sup>er</sup> ao&ucirc;t 2026</a>, CRE d&eacute;lib&eacute;ration n&deg;&nbsp;2026-147.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Si le tarif monte, stagne ou s&apos;envole</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Personne ne conna&icirc;t le tarif de 2036. Voici trois sc&eacute;narios pour un {PLAY.name} ({PLAY.powerWc}&nbsp;W, {priceLabel('sunology-play')}, {fr(productionLyon)}&nbsp;kWh par an &agrave; Lyon plein sud, {Math.round(AUTOCONSO_STANDARD * 100)}&nbsp;% autoconsomm&eacute;s, d&eacute;gradation {PANEL_DEGRADATION_LABEL}), en partant du tarif actuel&nbsp;:</p>
              <div className="grid md:grid-cols-3 gap-4 my-6">
                {[
                  { label: 'Tarif figé', hyp: 'aucune hausse', tarif: `${KWH_PRICE_SHORT} en 2036`, roi: flat.roi, total25: flat.total25 },
                  { label: 'Hypothèse du site', hyp: `+${KWH_INFLATION_LABEL}`, tarif: `~${tarifIn10y(KWH_INFLATION_RATE)} € en 2036`, roi: standardRoi, total25: standardTotal },
                  { label: 'Hausse forte', hyp: '+5 % par an', tarif: `~${tarifIn10y(0.05)} € en 2036`, roi: high.roi, total25: high.total25 },
                ].map((s) => (
                  <div key={s.label} className="card text-center">
                    <div className="text-xs text-stone font-semibold mb-2">{s.label}</div>
                    <div className="font-mono text-lg font-medium text-amber-dark mb-1">{s.hyp}</div>
                    <div className="text-xs text-stone mb-2">kWh &agrave; {s.tarif}</div>
                    <div className="text-sm text-charcoal-light">ROI&nbsp;: {fr(s.roi)} ans</div>
                    <div className="text-sm text-charcoal-light">Sur 25 ans&nbsp;: <span className="font-semibold text-green">~{fr(round10(s.total25))}&nbsp;&euro;</span></div>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed"><strong>Le constat&nbsp;:</strong> ce kit rapporterait entre {fr(round10(flat.total25))}&nbsp;&euro; (tarif fig&eacute;) et {fr(round10(high.total25))}&nbsp;&euro; (hausse de 5&nbsp;%/an) sur 25 ans. M&ecirc;me sans aucune hausse, il est rembours&eacute; en {fr(flat.roi)}&nbsp;ans dans ce cas favorable (Lyon, plein sud, foyer pr&eacute;sent en journ&eacute;e). Chaque kWh produit et consomm&eacute; chez vous est un kWh que vous n&apos;achetez pas, quel que soit le tarif futur.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que le kit fait baisser, et ce qu&apos;il ne touche pas</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Votre facture a deux parties. Le kit ne r&eacute;duit que la premi&egrave;re&nbsp;:</p>
              <ul className="text-charcoal-light leading-relaxed space-y-2 mb-4 pl-5">
                <li>&bull; <strong>les kWh consomm&eacute;s</strong>, factur&eacute;s {KWH_PRICE_LABEL} TTC en option Base&nbsp;;</li>
                <li>&bull; <strong>l&apos;abonnement</strong>, {fr2(ABO_MOIS)}&nbsp;&euro; TTC par mois en 6 kVA, soit {fr2(aboAn)}&nbsp;&euro; par an&nbsp;: il ne d&eacute;pend pas de votre consommation et ne bouge pas avec un kit.</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed mb-4">Une hausse du prix du kWh profite donc au kit, une hausse de l&apos;abonnement ne change rien &agrave; sa rentabilit&eacute;. Pour v&eacute;rifier sur votre propre facture&nbsp;: <Link href="/blog/facture-edf-kit-solaire" className="text-green hover:underline">comment lire sa facture avec un kit solaire</Link>.</p>
              <h3 className="font-bold text-lg mb-3">Autoconsommer rapporte bien plus que vendre</h3>
              <p className="text-charcoal-light leading-relaxed">Une installation sous contrat d&apos;achat revend son surplus 1,1&nbsp;c&euro;/kWh HT, tarif unique pour les demandes d&eacute;pos&eacute;es depuis le 5 juin 2026 (<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054190669" target="_blank" rel="noopener noreferrer" className="text-green hover:underline">arr&ecirc;t&eacute; du 1<sup>er</sup> juin 2026</a>). Un kWh consomm&eacute; chez vous vaut {KWH_PRICE_LABEL} TTC, environ {ratioAutoconsoVsVente} fois plus. Et un kit branch&eacute; sur une prise ne vend rien&nbsp;: son surplus est bloqu&eacute; (convention d&apos;autoconsommation sans injection) ou c&eacute;d&eacute; gratuitement au r&eacute;seau. D&apos;o&ugrave; l&apos;int&eacute;r&ecirc;t de <Link href="/guide/optimiser-autoconsommation-solaire" className="text-green hover:underline">consommer pendant que le panneau produit</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Heures creuses l&apos;apr&egrave;s-midi&nbsp;: ce qui change &agrave; partir du 1<sup>er</sup> d&eacute;cembre 2026</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Si vous avez l&apos;option heures pleines / heures creuses, vos horaires peuvent changer. Chaque client garde 8 heures creuses par jour, mais Enedis peut d&eacute;sormais en placer une partie en journ&eacute;e&nbsp;:</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse min-w-[400px]">
                  <thead><tr className="bg-green text-white"><th className="text-left p-3 rounded-tl-xl">Saison</th><th className="text-center p-3">Plage possible en journ&eacute;e</th><th className="text-center p-3 rounded-tr-xl">Plage possible la nuit</th></tr></thead>
                  <tbody>
                    {[
                      ['Hiver (1er novembre – 31 mars)', '11 h – 17 h', '21 h – 7 h'],
                      ['Été (1er avril – 31 octobre)', '10 h – 18 h', '23 h – 7 h'],
                    ].map(([saison, jour, nuit], i) => (
                      <tr key={saison} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}><td className="p-3 font-semibold">{saison}</td><td className="text-center p-3 font-mono">{jour}</td><td className="text-center p-3 font-mono">{nuit}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Ce sont des fen&ecirc;tres, pas vos horaires&nbsp;: Enedis les fixe selon le r&eacute;seau local, et votre fournisseur vous pr&eacute;vient environ un mois avant. La deuxi&egrave;me phase commence le 1<sup>er</sup> d&eacute;cembre 2026 pour 9,3 millions de clients et s&apos;&eacute;tale jusqu&apos;&agrave; fin octobre 2027.</p>
              <p className="text-charcoal-light leading-relaxed">Pour un kit de balcon, l&apos;effet est simple&nbsp;: pendant des heures creuses plac&eacute;es l&apos;apr&egrave;s-midi, chaque kWh produit remplace un kWh achet&eacute; moins cher, donc fait un peu moins &eacute;conomiser. En option Base, rien ne change. Nos calculs utilisent l&apos;option Base.</p>
              <p className="text-xs text-stone mt-3">Source&nbsp;: <a href="https://www.enedis.fr/magazine/modification-des-heures-creuses-comprendre-ce-qui-change-partir-du-1er-novembre-2025" target="_blank" rel="noopener noreferrer" className="text-green hover:underline">Enedis, &laquo;&nbsp;Heures creuses&nbsp;: ce qui change &agrave; partir du 1<sup>er</sup> d&eacute;cembre 2026&nbsp;&raquo;</a> (9 novembre 2026, consult&eacute;e le 23 novembre 2026).</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les facteurs qui changent le r&eacute;sultat</h2>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  { t: 'Orientation', impact: 'Fort', d: `À Paris (PVGIS), par rapport au plein sud incliné à 30° : sud-est ${pctOf('sud-est-30')} %, est ${pctOf('est-30')} %, nord ${pctOf('nord-30')} % de la production.` },
                  { t: 'Inclinaison', impact: 'Fort', d: `Un panneau vertical plein sud, fixé au garde-corps, produit ${pctOf('sud-90')} % de ce que donne le même panneau incliné à 30° (Paris, PVGIS).` },
                  { t: 'Ombrage', impact: 'Fort', d: 'Un arbre, un immeuble voisin ou un balcon au-dessus qui projette de l’ombre réduit fortement la production, même partielle.' },
                  { t: 'Région', impact: 'Moyen', d: `Le productible de Marseille dépasse celui de Lille d’environ ${MRS_VS_LIL} %. Le kit reste rentable partout si l’exposition est bonne.` },
                ].map((f) => (
                  <div key={f.t} className="card">
                    <div className="flex items-center gap-2 mb-2"><h3 className="font-bold text-sm">{f.t}</h3><span className={`text-xs font-bold px-2 py-0.5 rounded ${f.impact === 'Fort' ? 'bg-amber-pale text-amber-dark' : 'bg-cream-dark text-stone'}`}>Impact {f.impact}</span></div>
                    <p className="text-xs text-charcoal-light">{f.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-amber-pale/50 via-white to-green-pale/30 border-amber/10 text-center mt-8">
              <p className="font-semibold text-lg mb-2">Ces chiffres sont des moyennes. Et votre balcon&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">Le calculateur utilise les donn&eacute;es PVGIS de votre d&eacute;partement et votre orientation.</p>
              <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes &eacute;conomies &rarr;</Link>
            </div>

            <OuAcheter
              title="Mesurer ce que votre kit rapporte vraiment"
              intro="Les chiffres ci-dessus sont des estimations. Pour connaître votre gain réel, mesurez les kWh produits avec une prise connectée branchée entre le kit et la prise murale, puis multipliez par votre tarif et votre taux d’autoconsommation (versions françaises, prise type E)."
              rows={[{ item: BUY.tapoP110Amazon }, { item: BUY.tapoP110ManoMano }]}
              position="footer-box"
            />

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
            <div className="my-8">
              <AffiliateCTA
                productName="Sunology PLAY"
                merchantName="Sunology"
                affiliateUrl={PLAY.url}
                label="Voir le Sunology PLAY"
                variant="box"
                position="article_bottom"
                price={priceLabel('sunology-play')}
              />
            </div>

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/etude/rentabilite-kit-solaire-balcon-departement" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Carte&nbsp;: la rentabilit&eacute; d&apos;un kit solaire par d&eacute;partement</h3>
                  <p className="text-xs text-charcoal-light mt-1">Production, &eacute;conomies et ann&eacute;es de ROI dans les 96 d&eacute;partements</p>
                </Link>
                <Link href="/guide/panneau-solaire-balcon-debutant#balcon-ou-toiture" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Balcon vs toiture&nbsp;: quelle diff&eacute;rence de rentabilit&eacute;&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le comparatif avec les chiffres r&eacute;els</p>
                </Link>
                <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">R&eacute;glementation, aides et TVA 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Ce qui s&apos;applique vraiment &agrave; un kit de balcon</p>
                </Link>
                <Link href="/comparatif/kit-solaire-batterie-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire avec batterie&nbsp;: est-ce rentable&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le calcul selon votre pr&eacute;sence en journ&eacute;e</p>
                </Link>
                <Link href="/comparatif/300w-vs-400w-vs-500w-puissance" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">300W vs 400W vs 500W&nbsp;: quelle puissance choisir&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Impact de la puissance sur le ROI et les &eacute;conomies annuelles</p>
                </Link>
                <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Mon panneau produit moins que pr&eacute;vu</h3>
                  <p className="text-xs text-charcoal-light mt-1">Checklist de diagnostic et solutions par ordre de co&ucirc;t</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />
            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed"><strong>M&eacute;thodologie&nbsp;:</strong> productions calcul&eacute;es &agrave; partir des donn&eacute;es PVGIS 5.3 (Commission europ&eacute;enne), orientation sud, inclinaison 30&deg;, coefficient de pertes 0,85, autoconsommation 85&nbsp;%, inflation {KWH_INFLATION_LABEL} (ROI et cumul 25 ans), d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}. Tarif {KWH_PRICE_LABEL} TTC (option Base 6 kVA, en vigueur depuis le {KWH_PRICE_SINCE}). <strong>Sources&nbsp;:</strong> CRE, d&eacute;lib&eacute;ration n&deg;&nbsp;2026-147 du 15 juillet 2026&nbsp;; grille EDF Tarif Bleu au 1<sup>er</sup> ao&ucirc;t 2026&nbsp;; arr&ecirc;t&eacute; du 1<sup>er</sup> juin 2026 (tarif d&apos;achat du surplus)&nbsp;; Enedis, r&eacute;forme des heures creuses. Contenu ind&eacute;pendant&nbsp;&mdash; <Link href="/a-propos" className="text-green hover:underline">en savoir plus</Link>. <strong>Transparence&nbsp;:</strong> certains liens de cette page sont affili&eacute;s&nbsp;; si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
