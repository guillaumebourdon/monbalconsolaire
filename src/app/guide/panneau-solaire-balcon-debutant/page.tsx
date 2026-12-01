import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { withCanonicalOg } from '@/lib/metadata';
import { calculateProductionKwh, calculateFirstYearSavings, calculateROIYears, KWH_PRICE_LABEL, KWH_PRICE_SINCE } from '@/lib/pricing';
import { productibleSite } from '@/lib/rentabilite-departements';
import { DEPARTMENTS } from '@/data/departments';
import { PRODUCTS, priceLabel, availabilityBadge } from '@/data/products';
import { BUY } from '@/lib/affiliate';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { BlackFridayCallout } from '@/components/ui/BlackFriday';

// Chiffres calculés au build (pricing.ts + products.ts), jamais écrits à la main.
const fr = (n: number) => n.toLocaleString('fr-FR');
const PLAY = PRODUCTS['sunology-play'];
const BEEM = PRODUCTS['beem-on-500w'];
const prodOf = (code: string) => productibleSite(DEPARTMENTS.find((d) => d.code === code)!.irradiation);
const REGIONS: [string, string][] = [
  ['Marseille / PACA', '13'],
  ['Lyon / Rhône-Alpes', '69'],
  ['Nantes / Ouest', '44'],
  ['Paris / Île-de-France', '75'],
  ['Lille / Nord', '59'],
];
const REGION_ROWS = REGIONS.map(([label, code]) => {
  const input = { kitPriceEur: PLAY.priceEur, kitPowerWc: PLAY.powerWc, productibleKwhPerKwc: prodOf(code) };
  return {
    label,
    production: calculateProductionKwh(input),
    savings: Math.round(calculateFirstYearSavings(input)),
    roi: calculateROIYears(input),
  };
});
const kit500 = (code: string) => ({ kitPriceEur: 0, kitPowerWc: 500, productibleKwhPerKwc: prodOf(code) });
const PROD500_MIN = calculateProductionKwh(kit500('59'));
const PROD500_MAX = calculateProductionKwh(kit500('13'));
const SAV500_MIN = Math.round(calculateFirstYearSavings(kit500('59')));
const SAV500_MAX = Math.round(calculateFirstYearSavings(kit500('13')));
const BEEM_EUR_WC = fr(Math.round((BEEM.priceEur / BEEM.powerWc) * 100) / 100);
const PLAY_EUR_WC = fr(Math.round((PLAY.priceEur / PLAY.powerWc) * 100) / 100);
const BEEM_ROI = fr(calculateROIYears({ kitPriceEur: BEEM.priceEur, kitPowerWc: BEEM.powerWc }));
const BEEM_DISPO = (availabilityBadge('beem-on-500w') ?? 'disponible').replace('Précommande –', 'en précommande,');
// Balcon vs toiture : production de la toiture calculée avec la même méthode (Lyon plein sud, pricing.ts).
// Les prix et ROI d'installations en toiture ne sont pas donnés : les devis relevés dataient de l'ancienne TVA à 10 %.
const KITS_BALCON = (['sunology-go', 'beem-on-500w', 'sunology-play'] as const).map((id) => {
  const p = PRODUCTS[id];
  const input = { kitPriceEur: p.priceEur, kitPowerWc: p.powerWc };
  return { prod: calculateProductionKwh(input), eco: Math.round(calculateFirstYearSavings(input)), roi: calculateROIYears(input), price: p.priceEur };
});
const BALCON_PROD = `${fr(Math.min(...KITS_BALCON.map((k) => k.prod)))} à ${fr(Math.max(...KITS_BALCON.map((k) => k.prod)))}`;
const BALCON_ECO = `${Math.min(...KITS_BALCON.map((k) => k.eco))} à ${Math.max(...KITS_BALCON.map((k) => k.eco))}`;
const BALCON_ROI = `${fr(Math.min(...KITS_BALCON.map((k) => k.roi)))} à ${fr(Math.max(...KITS_BALCON.map((k) => k.roi)))}`;
const BALCON_PRIX = `${fr(Math.min(...KITS_BALCON.map((k) => k.price)))} à ${fr(Math.max(...KITS_BALCON.map((k) => k.price)))}`;
const TOITURE_PROD = [3, 6, 9].map((kwc) => ({ kwc, prod: calculateProductionKwh({ kitPriceEur: 0, kitPowerWc: kwc * 1000 }) }));

// Checklist avant achat (fusion de l'ancien guide « checklist avant achat »). Chiffres lus dans pricing.ts et products.ts.
const MOYENNE_450_W = Math.round(calculateProductionKwh({ kitPriceEur: 0, kitPowerWc: 450 }) / 8.76);
const roiRegion = (label: string) => fr(REGION_ROWS.find((r) => r.label.startsWith(label))!.roi);
const CHECKLIST: { categorie: string; points: { num: number; titre: string; texte: string; alerte?: boolean }[] }[] = [
  {
    categorie: 'Emplacement',
    points: [
      { num: 1, titre: 'L’orientation du balcon', texte: 'Boussole du téléphone en main. Panneau incliné, selon PVGIS : sud = 100 %, sud-est ou sud-ouest ≈ 93 à 95 %, est ou ouest ≈ 77 à 82 %, nord ≈ 50 %. Plein nord, le retour sur investissement dépasse en général notre seuil de 12 ans.' },
      { num: 2, titre: 'La surface disponible', texte: `Un panneau de ${PLAY.powerWc} W comme le ${PLAY.name} mesure 1,80 × 1,13 m : prévoyez environ 2 m² libres, meubles compris, et la distance jusqu’à la prise. Les kits à petits panneaux s’adaptent aux balcons étroits, pour moins de puissance.` },
      { num: 3, titre: 'Les ombres', texte: 'Observez le balcon entre 10 h et 16 h, si possible en hiver et en été. Une ombre partielle (rambarde, balcon du dessus, arbre, immeuble voisin) coûte souvent bien plus que la surface qu’elle couvre.', alerte: true },
    ],
  },
  {
    categorie: 'Installation électrique',
    points: [
      { num: 4, titre: 'Une prise avec terre, protégée par un différentiel 30 mA', texte: 'Prise murale 230 V reliée à la terre, jamais de multiprise ni de rallonge non prévue pour l’extérieur. Un testeur de prise (une dizaine d’euros) vérifie la terre et la polarité.' },
      { num: 5, titre: 'Le circuit', texte: 'Repère de 900 W par circuit : c’est une recommandation, pas une limite légale. Au-delà (deux kits ou plus), faites poser un circuit dédié par un électricien.' },
      { num: 6, titre: 'Votre talon de consommation', texte: `Un kit de 450 W produit en moyenne environ ${MOYENNE_450_W} W sur 24 h, bien davantage à midi. Ce que vos appareils permanents (réfrigérateur, box, veilles) consomment pendant la production est économisé ; le reste part sur le réseau sans rémunération. Mesurez votre talon sur le Linky avant de choisir la puissance.` },
      { num: 7, titre: 'Votre numéro de PDL', texte: 'Il figure sur votre facture d’électricité et sert à déclarer le kit à Enedis. Le Linky distingue ensuite ce que vous soutirez et ce que vous injectez.' },
    ],
  },
  {
    categorie: 'Statut d’occupation',
    points: [
      { num: 8, titre: 'Le bail, si vous êtes locataire', texte: 'Un kit amovible (lests, fixation sans perçage) ne modifie pas le logement : l’accord du propriétaire n’est pas nécessaire. Percer un mur ou la rambarde le rend obligatoire. Relisez tout de même le bail.' },
      { num: 9, titre: 'Le règlement de copropriété', texte: 'Un kit amovible ne demande en général pas de vote en assemblée générale, mais certains règlements interdisent tout objet visible depuis la rue sur les balcons. Lisez l’article sur l’aspect extérieur et informez le syndic en cas de doute.', alerte: true },
    ],
  },
  {
    categorie: 'Budget et choix du kit',
    points: [
      { num: 10, titre: 'Le retour sur investissement chez vous', texte: `Un ${PLAY.name} plein sud se rembourse en ${roiRegion('Lyon')} ans à Lyon, ${roiRegion('Marseille')} ans à Marseille et ${roiRegion('Lille')} ans à Lille selon notre méthode. Le calculateur l’adapte à votre département et à votre orientation.` },
      { num: 11, titre: 'La puissance', texte: `Moins de 300 W (${PRODUCTS['sunology-go'].name}, ${PRODUCTS['sunology-go'].powerWc} W, ${priceLabel('sunology-go')}) pour un petit balcon ; environ 500 W (${PLAY.name}, ${BEEM.name}, Sunethic F500) pour le meilleur compromis ; 800 W en deux panneaux si la place et le circuit le permettent.` },
      { num: 12, titre: 'Batterie ou pas', texte: 'Une batterie ajoute plusieurs centaines d’euros. Elle se justifie si vous consommez surtout le soir ; si vous êtes chez vous en journée, un kit sans batterie suffit.' },
    ],
  },
  {
    categorie: 'Démarches et qualité',
    points: [
      { num: 13, titre: 'La déclaration à Enedis', texte: 'Obligatoire et gratuite : CACSI si le kit est réglé en zéro injection, sinon cession gratuite du surplus (3 kW maximum en sortie d’onduleur). À faire avant de brancher.' },
      { num: 14, titre: 'L’assurance habitation', texte: 'Prévenez votre assureur et demandez une confirmation écrite que le kit est couvert (grêle, tempête, vol, responsabilité civile).' },
      { num: 15, titre: 'Conformité, garantie et SAV', texte: 'Marquage CE, micro-onduleur conforme à la norme NF EN 50549-1, notice et fiche technique en français, garantie de performance des panneaux, SAV joignable en France. La garantie légale de conformité de 2 ans s’applique à tout kit vendu en France.' },
    ],
  },
];


export const metadata: Metadata = withCanonicalOg({
  title: 'Panneau solaire balcon débutant : guide et checklist 2026',
  description: 'Kit solaire de balcon : fonctionnement, prix, rentabilité, démarches Enedis, checklist en 15 points avant d\'acheter et comparaison avec la toiture.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/guide/panneau-solaire-balcon-debutant',
  },
});

const faqData = [
  { question: 'Peut-on installer un panneau solaire sur un balcon ?', answer: 'Oui. Les kits solaires plug-and-play se posent au sol ou contre la rambarde de votre balcon et se branchent sur une prise électrique standard. Aucun travaux, aucun outil, installation en quelques minutes.' },
  { question: 'Faut-il une autorisation pour un panneau solaire de balcon ?', answer: 'Pour un kit de moins de 3 kWc installé à moins de 1,80 m de hauteur, aucune déclaration préalable de travaux n\'est nécessaire. Une déclaration à Enedis est en revanche obligatoire, gratuite et en ligne, avant de brancher le kit : la CACSI si l\'installation est réglée pour ne rien injecter sur le réseau, sinon la cession gratuite du surplus à Enedis.' },
  { question: 'Combien produit un panneau solaire de balcon ?', answer: `Selon notre méthode (plein sud, inclinaison optimale, ratio de performance 0,85), un kit de 500 Wc produit environ ${fr(PROD500_MIN)} kWh par an à Lille et ${fr(PROD500_MAX)} kWh à Marseille. Avec 85 % d'autoconsommation et le tarif réglementé de ${KWH_PRICE_LABEL}, cela représente ${SAV500_MIN} à ${SAV500_MAX} € d'économies la première année.` },
  { question: 'Quel est le meilleur rapport qualité-prix en 2026 ?', answer: `Le Beem On 500 Wc (${priceLabel('beem-on-500w')}, ${BEEM_EUR_WC} €/Wc) a le meilleur ratio prix/puissance des kits complets que nous suivons, mais il est ${BEEM_DISPO}. Le Sunology PLAY est à ${priceLabel('sunology-play')} pour ${PLAY.powerWc} W (${PLAY_EUR_WC} €/Wc) et reste le choix le plus simple à installer. Le Beem Kit 300 W (199 €) est en rupture chez Beem.` },
  { question: 'Que devient le surplus d\'électricité ?', answer: 'Deux cas. Si vous déclarez une CACSI, vous vous engagez à ne rien injecter : le kit doit être réglé en « zéro injection » (réglage de l\'onduleur, compteur de type Shelly ou boîtier du fabricant) ou le surplus doit aller dans une batterie. Si votre kit renvoie du surplus sur le réseau, ce qui est le cas de la plupart des kits simples, il faut déclarer la cession gratuite du surplus à Enedis (article L315-5 du Code de l\'énergie, installations de 3 kW maximum) : ce surplus n\'est pas rémunéré.' },
  { question: 'Kit solaire de balcon ou installation en toiture : que choisir ?', answer: `Ce sont deux projets différents. Un kit de balcon coûte ${BALCON_PRIX} €, s'installe soi-même et se rembourse en ${BALCON_ROI} ans à Lyon plein sud selon notre méthode, mais n'économise que ${BALCON_ECO} € par an. Une installation en toiture de 3 à 9 kWc produit ${fr(TOITURE_PROD[0].prod)} à ${fr(TOITURE_PROD[2].prod)} kWh par an (contre ${BALCON_PROD} kWh pour un kit), coûte plusieurs milliers d'euros et exige un installateur qualifié et une maison dont vous êtes propriétaire. Locataire ou en appartement, le kit est la seule option.` },
  { question: 'Faut-il déclarer son kit solaire à son assureur ?', answer: 'Oui, c\'est conseillé avant l\'installation. La plupart des multirisques habitation couvrent le kit (grêle, tempête, responsabilité civile si un panneau tombe) sans surcoût, mais vérifiez que les biens situés sur le balcon sont inclus et demandez une confirmation écrite.' },
  { question: 'Faut-il une batterie avec un panneau solaire de balcon ?', answer: 'Non, une batterie n\'est pas indispensable. Sans batterie, vous consommez l\'électricité produite en temps réel (talon de consommation : frigo, box, veilles). Une batterie permet de stocker pour le soir mais ajoute plusieurs centaines d\'euros au prix du kit, ce qui allonge en général le retour sur investissement. Notre calculateur compare les deux selon votre profil.' },
];

export default function GuidePage() {
  return (
    <>
      <SchemaArticle title="Panneau solaire balcon débutant : guide et checklist 2026" description="Fonctionnement, prix, rentabilité, démarches, checklist en 15 points avant d'acheter et comparaison avec une installation en toiture." url="https://monbalconsolaire.fr/guide/panneau-solaire-balcon-debutant" datePublished="2026-03-18" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: "Guides", href: "/guide" }, { label: "Guide débutants" }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: "Guides", href: "/guide" }, { label: "Guide débutants" }]} />
          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Guide complet</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Panneau solaire balcon&nbsp;: le guide complet pour d&eacute;butants, avec la checklist avant d&apos;acheter</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Tout ce que vous devez savoir avant d&apos;installer un kit solaire sur votre balcon en 2026 : fonctionnement, prix (&agrave; partir de {priceLabel('sunology-go')} pour un petit kit disponible), rentabilit&eacute;, r&eacute;glementation, la checklist en 15 points &agrave; passer avant de commander, la comparaison avec une installation en toiture et les erreurs &agrave; &eacute;viter.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>18 mars 2026</span><span>&middot;</span><span>Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>20 min de lecture</span></div>
          </div>

          <div className="card-lg bg-amber-pale/30 border-amber/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Ce que vous allez apprendre</h2>
            <ul className="space-y-2 text-sm text-charcoal-light">
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> Comment fonctionne un kit solaire plug-and-play (en termes simples)</li>
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> Combien ca coute et combien ca rapporte réellement</li>
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> Ce que dit la loi : droits des locataires, copropriété, démarchés</li>
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> Balcon ou toiture&nbsp;: deux projets, deux budgets</li>
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> La checklist en 15 points avant d&apos;acheter, et l&apos;ordre des d&eacute;marches</li>
              <li className="flex gap-2"><span className="text-green font-bold">&rarr;</span> Les 5 erreurs à éviter absolument</li>
            </ul>
          </div>

          <BlackFridayCallout />

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Comment fonctionne un panneau solaire de balcon ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Un kit solaire plug-and-play, c&apos;est un panneau photovoltaique relie à un micro-onduleur, le tout se branchant sur une prise électrique classique 230V. Le panneau convertit la lumiere du soleil en électricité. Le micro-onduleur transforme cette électricité (courant continu) en courant alternatif compatible avec votre installation domestique.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Une fois branché, le courant produit par le panneau circule dans votre reseau domestique et alimente vos appareils en priorite : refrigerateur, box internet, appareils en veille, eclairage. C&apos;est ce qu&apos;on appelle le <strong>talon de consommation</strong> — l&apos;électricité que votre logement consomme en permanence, meme quand vous n&apos;y etes pas.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Concrêtement, votre compteur Linky voit moins d&apos;électricité arriver du reseau pendant la journee, car une partie est fournie par votre panneau. Votre facture EDF baisse d&apos;autant.</p>
              <div className="card bg-green-pale/30 border-green/10 my-6">
                <p className="text-sm text-green-dark"><strong>Le point cle :</strong> vous ne stockez pas l&apos;électricité (sauf avec une batterie en option). Vous la consommez au moment ou elle est produite. Les appareils qui tournent en journee (frigo, box, veilles) sont alimentes par votre panneau au lieu du reseau EDF.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Combien ca coute ? Et combien ca rapporte ?</h2>
              <h3 className="font-bold text-lg mb-3">Le coût d&apos;un kit solaire de balcon</h3>
              <div className="flex items-center gap-3 mb-4">
                <ProductThumb src="/images/produits/sunology-play-2-1.webp" alt="Sunology PLAY" href="/avis/sunology-play-2" size="sm" />
                <ProductThumb src="/images/produits/beem-on-500-1.webp" alt="Beem On 500 Wc" href="/avis/beem-on-500w" size="sm" />
                <ProductThumb src="/images/produits/beem-kit-300-1.webp" alt="Beem Kit 300W" href="/avis/beem-kit-300w" size="sm" />
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Au 5 novembre 2026, les kits complets que nous suivons co&ucirc;tent de <span className="data-highlight">{priceLabel('sunology-go')}</span> (Sunology GO, {PRODUCTS['sunology-go'].powerWc}&nbsp;W, pour petit balcon) &agrave; <span className="data-highlight">{priceLabel('sunethic-f500')}</span> (Sunethic F500, 500&nbsp;Wc), et davantage avec une batterie. Le meilleur rapport prix/puissance&nbsp;: le <Link href="/avis/beem-on-500w" className="text-green hover:underline font-semibold">Beem On 500 Wc</Link> &agrave; <span className="data-highlight">{priceLabel('beem-on-500w')}</span> ({BEEM_EUR_WC}&nbsp;&euro;/Wc), {BEEM_DISPO}, devant le Sunology PLAY ({PLAY.powerWc}&nbsp;W) &agrave; <span className="data-highlight">{priceLabel('sunology-play')}</span>. Le Beem Kit 300W (199&nbsp;&euro;) est en rupture chez Beem.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Le <Link href="/avis/beem-on-500w" className="text-green hover:underline font-semibold">Beem On 500 Wc</Link> remplace le mod&egrave;le 460 Wc, retir&eacute; du catalogue Beem. Avec notre m&eacute;thode (Lyon, plein sud), son retour sur investissement est d&apos;environ {BEEM_ROI}&nbsp;ans. Pour stocker l&apos;&eacute;nergie, le Zendure SolarFlow 800 Pro 2 (batterie 1&nbsp;920&nbsp;Wh, onduleur 800&nbsp;W) est vendu {priceLabel('zendure-solarflow-800-pro-2')} seul ou 959&nbsp;&euro; en pack avec 2 panneaux de 500&nbsp;W (prix constat&eacute;s le 23/11/2026). Il prend le relais du <Link href="/avis/zendure-solarflow" className="text-green hover:underline font-semibold">SolarFlow 800 Plus</Link>, &eacute;puis&eacute; chez Zendure &agrave; cette date. <AffiliateCTA productName={BUY.solarflow800Pro2.product} merchantName="Zendure" affiliateUrl={BUY.solarflow800Pro2.url} label="Voir le prix actuel chez Zendure" variant="inline" position="mid_article" /></p>
              <p className="text-charcoal-light leading-relaxed mb-4">Pas de co&ucirc;ts cach&eacute;s : l&apos;h&eacute;bergement est gratuit (votre balcon), l&apos;installation est gratuite (vous le faites vous-m&ecirc;me en quelques minutes), et la maintenance est quasi-inexistante (un coup de chiffon sur le panneau de temps en temps).</p>

              <h3 className="font-bold text-lg mb-3 mt-6">La rentabilité réelle</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">Avec le tarif r&eacute;glement&eacute; EDF &agrave; <span className="data-highlight">{KWH_PRICE_LABEL}</span> (en vigueur depuis le {KWH_PRICE_SINCE}), voici ce que donne un {PLAY.name} ({PLAY.powerWc}&nbsp;W, {priceLabel('sunology-play')}) plein sud&nbsp;:</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse min-w-[500px]">
                  <thead><tr className="bg-green text-white">
                    <th className="text-left p-3 rounded-tl-xl">R&eacute;gion</th><th className="text-center p-3">Production</th><th className="text-center p-3">&Eacute;conomies (1<sup>re</sup> ann&eacute;e)</th><th className="text-center p-3 rounded-tr-xl">ROI</th>
                  </tr></thead>
                  <tbody>
                    {REGION_ROWS.map((r, i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{r.label}</td>
                        <td className="text-center p-3 font-mono text-sm text-green">{fr(r.production)} kWh</td>
                        <td className="text-center p-3 font-mono text-sm text-amber-dark">{r.savings} &euro;</td>
                        <td className="text-center p-3 font-mono text-sm">{fr(r.roi)} ans</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">Source&nbsp;: donn&eacute;es PVGIS (Commission europ&eacute;enne) par d&eacute;partement, orientation sud, ratio de performance 0,85, autoconsommation 85&nbsp;%, tarif {KWH_PRICE_LABEL}, inflation 3,3&nbsp;%/an et d&eacute;gradation des panneaux 0,5&nbsp;%/an (<Link href="/methodologie" className="text-green hover:underline">m&eacute;thodologie</Link>). Prix v&eacute;rifi&eacute; le 5 novembre 2026.</p>

              <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-8">
                <p className="font-semibold mb-2">Quelle rentabilité pour VOTRE balcon ?</p>
                <p className="text-sm text-charcoal-light mb-4">Entrez votre ville et votre exposition pour un résultat personnalise.</p>
                <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes économies &rarr;</Link>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que dit la loi en 2026</h2>
              <h3 className="font-bold text-lg mb-3">Pour les locataires</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">Bonne nouvelle : un kit solaire plug-and-play <strong>amovible</strong> (pose au sol ou accroche sans perçage) ne constitue pas une modification du logement. Vous n&apos;avez besoin ni de l&apos;accord du propriétaire ni de l&apos;autorisation de la copropriété, tant que le kit peut etre retire sans laisser de traces.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">En revanche, si vous percez le mur ou la rambarde pour fixer le panneau, cela devient une modification du logement et nécessite l&apos;accord du propriétaire.</p>

              <h3 className="font-bold text-lg mb-3 mt-6">Démarchés obligatoires</h3>
              <div className="space-y-3 my-4">
                {[
                  { title: 'Déclaration à Enedis (CACSI ou cession du surplus)', desc: 'Obligatoire et gratuite, en ligne, avant de brancher le kit. CACSI si le kit est réglé en zéro injection (ou avec batterie qui absorbe le surplus) ; sinon, cession gratuite du surplus à Enedis (installations de 3 kW maximum). Injecter avant la mise en service par Enedis est interdit.', status: 'Obligatoire' },
                  { title: 'Déclaration préalable de travaux en mairie', desc: 'Uniquement si le panneau est installé à plus de 1,80m de hauteur ou en zone classée (monuments historiques, etc.).', status: 'Selon cas' },
                  { title: 'Accord de la copropriété', desc: 'Uniquement si l\'installation modifie l\'aspect exterieur du bâtiment (fixation permanente en facade). Pas nécessaire pour un kit amovible.', status: 'Selon cas' },
                  { title: 'Attestation Consuel', desc: 'Enedis peut en dispenser un kit déjà assemblé et conforme à la norme NF EN 50549-1-4, sur attestation sur l\'honneur au moment de la déclaration.', status: 'Selon cas' },
                ].map((d, i) => (
                  <div key={i} className="card">
                    <div className="flex items-start justify-between gap-4">
                      <div><h4 className="font-bold text-sm mb-1">{d.title}</h4><p className="text-xs text-charcoal-light">{d.desc}</p></div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-md whitespace-nowrap ${d.status === 'Obligatoire' ? 'bg-amber-pale text-amber-dark' : d.status === 'Non requis' ? 'bg-green-lighter text-green' : 'bg-cream-dark text-stone'}`}>{d.status}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card bg-amber-pale/30 border-amber/10 my-6">
                <p className="text-sm text-amber-dark"><strong>Attention — Norme NF C 15-100 (sept. 2025) :</strong> Son point 551.7.2 interdit de raccorder un générateur à un circuit terminal par une prise. Les kits, mobiles, sont dans une zone grise et restent vendus ; aucun plafond en watts n&apos;est fixé par la norme. Le repère de 900W par prise est une recommandation (UFC-Que Choisir, fabricants). Avec un seul kit de 450W, vous êtes largement en dessous. Au-delà (2 kits ou plus), prévoyez un circuit dédié posé par un électricien.</p>
              </div>
            </section>

            <section id="balcon-ou-toiture">
              <h2 className="text-2xl font-extrabold mb-4">Balcon ou toiture&nbsp;: deux projets diff&eacute;rents</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Propri&eacute;taire d&apos;une maison, vous h&eacute;sitez peut-&ecirc;tre avec une installation en toiture. Ce ne sont pas deux concurrents&nbsp;: le kit de balcon co&ucirc;te peu, se rembourse vite et s&apos;installe seul, mais n&apos;efface qu&apos;une petite partie de la facture&nbsp;; la toiture produit beaucoup plus, mais engage plusieurs milliers d&apos;euros, un installateur qualifi&eacute; et un toit dont vous &ecirc;tes propri&eacute;taire.</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse min-w-[520px]">
                  <thead><tr className="bg-green text-white">
                    <th className="text-left p-3 rounded-tl-xl">Crit&egrave;re</th><th className="text-left p-3">Kit de balcon</th><th className="text-left p-3 rounded-tr-xl">Installation en toiture</th>
                  </tr></thead>
                  <tbody>
                    {[
                      ['Prix', `${BALCON_PRIX} € (kits suivis, sans batterie)`, 'Plusieurs milliers d’euros, sur devis'],
                      ['Production (Lyon, plein sud)', `${BALCON_PROD} kWh/an`, TOITURE_PROD.map((t) => `${t.kwc} kWc : ${fr(t.prod)} kWh`).join(' · ')],
                      ['Économies et retour sur investissement', `${BALCON_ECO} €/an, ${BALCON_ROI} ans`, 'Selon le devis et la part de la production réellement consommée'],
                      ['Installation', 'Soi-même, sans travaux', 'Installateur qualifié (type RGE QualiPV), 1 à 2 jours'],
                      ['Locataire', 'Oui, si le kit est amovible', 'Non'],
                      ['TVA', '20 % dans la plupart des cas ; 5,5 % admis par le BOFiP si l’équipement remplit toutes les conditions techniques, ce que peu de kits de balcon font', '5,5 % sous conditions (voir ci-dessous) ; batterie à 20 %'],
                      ['Prime à l’autoconsommation', 'Jamais éligible', 'Supprimée (0-100 kWc) pour les demandes complètes de raccordement déposées depuis le 5 juin 2026'],
                      ['Revente du surplus', 'Non (CACSI ou cession gratuite à Enedis)', 'Possible avec EDF OA : 1,1 c€/kWh HT'],
                      ['Déménagement', 'Le kit part avec vous', 'Fixée au bâtiment'],
                    ].map(([c, b, t], i) => (
                      <tr key={c} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold text-xs">{c}</td>
                        <td className="p-3 text-xs text-charcoal-light">{b}</td>
                        <td className="p-3 text-xs text-charcoal-light">{t}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mb-4">Kit de balcon&nbsp;: {PRODUCTS['sunology-go'].name}, {BEEM.name} et {PLAY.name}, prix de notre catalogue v&eacute;rifi&eacute;. Production calcul&eacute;e pour les deux colonnes avec la m&ecirc;me m&eacute;thode (Lyon plein sud, ratio de performance 0,85). Nous ne donnons pas de prix ni de retour sur investissement pour la toiture&nbsp;: les devis que nous avions relev&eacute;s dataient de l&apos;ancienne TVA &agrave; 10&nbsp;%.</p>
              <h3 className="font-bold text-lg mb-3 mt-6">Ce qu&apos;il faut savoir sur la toiture en 2026</h3>
              <ul className="text-sm text-charcoal-light space-y-2 mb-4">
                <li>&bull; <strong>TVA &agrave; 5,5&nbsp;%</strong> depuis le 1er octobre 2025 (article 278-0 bis P du CGI) pour la livraison et la pose dans un logement d&apos;un &eacute;quipement de 9&nbsp;kWc au plus respectant l&apos;arr&ecirc;t&eacute; du 8 septembre 2025 (bilan carbone inf&eacute;rieur &agrave; 530&nbsp;kgCO2eq/kWc, limites argent, plomb, cadmium), avec un syst&egrave;me de gestion de l&apos;&eacute;nergie pilotant au moins deux usages, pos&eacute; par un professionnel qualifi&eacute;. Le taux de 10&nbsp;% ne s&apos;applique plus depuis le 1er janvier 2026 (sauf devis sign&eacute; avec acompte avant cette date). Une batterie est &agrave; 20&nbsp;%&nbsp;; vendue dans la m&ecirc;me prestation que les panneaux, elle fait passer tout le lot &agrave; 20&nbsp;%.</li>
                <li>&bull; <strong>Prime &agrave; l&apos;autoconsommation supprim&eacute;e</strong> pour les installations de 0 &agrave; 100&nbsp;kWc dont la demande compl&egrave;te de raccordement est d&eacute;pos&eacute;e &agrave; partir du 5 juin 2026 (arr&ecirc;t&eacute; du 1er juin 2026, JO du 4 juin 2026).</li>
                <li>&bull; <strong>Rachat du surplus</strong>&nbsp;: tarif unique de 1,1&nbsp;c&euro;/kWh HT pour les demandes depuis le 5 juin 2026, index&eacute; de 2&nbsp;% par an. L&apos;int&eacute;r&ecirc;t d&apos;une toiture repose donc presque enti&egrave;rement sur l&apos;autoconsommation.</li>
                <li>&bull; <strong>MaPrimeR&eacute;nov&apos;</strong> ne finance pas les panneaux photovolta&iuml;ques.</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed mb-4"><strong>Faire les deux&nbsp;?</strong> C&apos;est possible si la toiture fonctionne en autoconsommation sans vente&nbsp;: le kit s&apos;ajoute, d&eacute;clar&eacute; &agrave; Enedis. Si la toiture vend son surplus &agrave; EDF OA, ajouter un kit sur prise est en pratique incompatible, car on ne peut plus garantir que l&apos;&eacute;lectricit&eacute; vendue vient uniquement des panneaux du contrat (<a href="https://www.photovoltaique.info/fr/realiser-une-installation/choix-du-materiel/batteries-stockage-virtuel-et-autres-accesoires/les-kits-solaires-plug-and-play/" target="_blank" rel="noopener noreferrer" className="text-green hover:underline">photovoltaique.info</a>). Le d&eacute;tail des aides&nbsp;: <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="text-green hover:underline font-semibold">aides et subventions 2026</Link>.</p>
            </section>

            <section id="checklist">
              <h2 className="text-2xl font-extrabold mb-4">La checklist avant d&apos;acheter&nbsp;: 15 points</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Trente minutes de v&eacute;rifications &eacute;vitent l&apos;essentiel des mauvaises surprises&nbsp;: balcon trop ombrag&eacute;, prise sans terre, r&egrave;glement de copropri&eacute;t&eacute; bloquant, kit trop grand pour l&apos;espace disponible.</p>
              <div className="space-y-6">
                {CHECKLIST.map((cat) => (
                  <div key={cat.categorie}>
                    <h3 className="font-bold text-lg mb-3">{cat.categorie}</h3>
                    <div className="space-y-3">
                      {cat.points.map((pt) => (
                        <div key={pt.num} className={`card border-l-4 ${pt.alerte ? 'border-l-amber' : 'border-l-green'}`}>
                          <h4 className="font-bold text-sm mb-1"><span className="font-mono text-green mr-2">{pt.num}.</span>{pt.titre}</h4>
                          <p className="text-xs text-charcoal-light leading-relaxed">{pt.texte}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="card bg-amber-pale/30 border-amber/10 my-6">
                <p className="text-sm text-charcoal"><strong>Les trois points &eacute;liminatoires&nbsp;:</strong> balcon plein nord ou &agrave; l&apos;ombre en permanence (point 1 ou 3), prise sans terre qu&apos;on ne peut pas faire mettre aux normes (point 4), r&egrave;glement de copropri&eacute;t&eacute; qui interdit tout objet visible en fa&ccedil;ade (point 9). Et si le calculateur annonce un retour sur investissement au-del&agrave; de 12&nbsp;ans, il vous le dit&nbsp;: mieux vaut ne pas acheter.</p>
              </div>
              <Link href="/comparatif/meilleur-kit-solaire-2026" className="text-green font-semibold text-sm hover:underline">&rarr; Voir notre comparatif complet des kits solaires 2026</Link>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">L&apos;ordre des d&eacute;marches</h2>
              <div className="space-y-3">
                {[
                  { etape: 'Avant l’achat', items: 'Orientation, surface, ombres, prise, bail ou règlement de copropriété, simulation sur le calculateur.' },
                  { etape: 'Avant de brancher', items: 'Déclaration à Enedis (CACSI si zéro injection, sinon cession gratuite du surplus) avec votre numéro de PDL. Le kit se branche après acceptation de la convention, ou 15 jours sans réponse après un dossier complet. Gardez facture et notice.' },
                  { etape: 'Le jour de l’installation', items: 'Testez la prise (terre, polarité), prévenez votre assureur, installez le kit selon la notice (lestage, fixation).' },
                  { etape: 'Le premier mois', items: 'Suivez la production dans l’application ou avec une prise connectée, comparez avec la production attendue du mois.' },
                ].map((ph, i) => (
                  <div key={ph.etape} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1"><span className="font-mono text-green mr-2">{i + 1}</span>{ph.etape}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{ph.items}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 5 erreurs à éviter</h2>
              <div className="space-y-4 my-6">
                {[
                  { title: 'Acheter un kit trop puissant pour son balcon', desc: 'Un panneau en partie à l\'ombre produit beaucoup moins. Mieux vaut un petit kit bien expose qu\'un grand kit partiellement ombre.' },
                  { title: 'Ignorer l\'orientation', desc: 'Un balcon plein nord produit 55% de moins qu\'un balcon plein sud. Verifiez votre orientation avant d\'investir.' },
                  { title: 'Oublier la déclaration Enedis', desc: 'Même si c\'est une formalité, la déclaration à Enedis (CACSI ou cession du surplus) est obligatoire. Faites-la avant de brancher le kit : injecter avant la mise en service par Enedis est interdit.' },
                  { title: 'Utiliser une multiprise', desc: 'Ne branchéz jamais votre kit sur une multiprise ou une rallonge non adaptée. Utilisez une prise murale dédiée avec terre, protegee par un différentiel 30mA.' },
                  { title: 'Surestimer ses économies', desc: 'Un kit de 450W ne couvre pas toute votre consommation. Il efface le talon de consommation (frigo, box, veilles) mais pas le chauffage ou le chauffe-eau électrique.' },
                ].map((e, i) => (
                  <div key={i} className="card border-l-4 border-l-amber">
                    <h3 className="font-bold text-sm mb-1">Erreur n&deg;{i+1} : {e.title}</h3>
                    <p className="text-xs text-charcoal-light">{e.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions frequentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">{faq.question}<span className="text-stone group-open:rotate-180 transition-transform">&#9660;</span></summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-8">
              <p className="font-semibold text-lg mb-2">Pret à passer au solaire ?</p>
              <p className="text-sm text-charcoal-light mb-4">Decouvrez en 30 secondes combien vous pouvez économiser avec un kit solaire sur votre balcon.</p>
              <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes économies &rarr;</Link>
            </div>
            <div className="my-8 space-y-4">
              <AffiliateCTA
                productName="Beem On 500 Wc"
                merchantName="Beem Energy"
                affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge"
                label={`Voir le Beem On 500 Wc — ${priceLabel('beem-on-500w')} (précommande)`}
                variant="box"
                position="article_bottom"
              />
              <AffiliateCTA
                productName="Sunology PLAY"
                merchantName="Sunology"
                affiliateUrl="https://sunology.eu/products/play-kit-solaire-plug-play"
                label={`Voir le Sunology PLAY — ${priceLabel('sunology-play')}`}
                variant="inline"
                position="article_bottom_2"
              />
            </div>

            <OuAcheter
              title="Pour suivre la production de votre kit"
              intro="Une prise connect&eacute;e branch&eacute;e entre le kit et la prise murale affiche les watts produits et garde l&rsquo;historique : le moyen le plus simple de v&eacute;rifier que le kit produit ce qui &eacute;tait pr&eacute;vu. La Tapo P110 est celle que nous recommandons dans notre comparatif des prises connect&eacute;es."
              rows={[
                { item: BUY.tapoP110Amazon, note: 'prise française type E, mesure en temps réel' },
                { item: BUY.tapoP110ManoMano },
              ]}
            />

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles liés</h2>
              <div className="space-y-3">
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comparatif des meilleurs kits 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le comparatif complet</p>
                </Link>
                <Link href="/guide/panneau-solaire-balcon-locataire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Panneau solaire de balcon et locataire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Bail, accord du propri&eacute;taire, kits amovibles&nbsp;: vos droits en d&eacute;tail</p>
                </Link>
                <Link href="/guide/installer-kit-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comment installer un kit</h3>
                  <p className="text-xs text-charcoal-light mt-1">Guide d'installation pas à pas</p>
                </Link>
                <Link href="/blog/combien-rapporte-panneau-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Combien ça rapporte ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le calcul détaillé de rentabilité</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-terrasse-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire terrasse 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Vous avez une terrasse ? Les kits adapt&eacute;s aux grandes surfaces</p>
                </Link>
                <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;clarer son kit &agrave; Enedis pas &agrave; pas</h3>
                  <p className="text-xs text-charcoal-light mt-1">CACSI ou cession gratuite du surplus&nbsp;: la proc&eacute;dure compl&egrave;te</p>
                </Link>
                <Link href="/avis/hoymiles-hms-800w" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Hoymiles HMS-800W-2T : assemblez votre kit DIY moins cher</h3>
                  <p className="text-xs text-charcoal-light mt-1">Vous avez d&eacute;j&agrave; des panneaux ou voulez ma&icirc;triser chaque composant&nbsp;? Le micro-onduleur de r&eacute;f&eacute;rence, environ 170&nbsp;&euro; (Wattuneed, 05/11/2026).</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />
            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed"><strong>Sources :</strong> PVGIS (Commission europ&eacute;enne), grille Tarif Bleu EDF au {KWH_PRICE_SINCE}, Enedis (CACSI et cession du surplus), Code de l&apos;&eacute;nergie (articles L315-5 et D.315-10), ADEME, arr&ecirc;t&eacute; du 1er juin 2026 (tarif de rachat du surplus, suppression de la prime &agrave; l&apos;autoconsommation), article 278-0 bis P du CGI et BOFiP BOI-TVA-LIQ-30-20-97-20260610 (TVA), photovoltaique.info (kits plug-and-play), sites fabricants (Sunology, Beem Energy, Sunethic, Zendure&nbsp;; prix et disponibilit&eacute; lus dans notre catalogue v&eacute;rifi&eacute;). Mis &agrave; jour le 1er d&eacute;cembre 2026. Ce guide est ind&eacute;pendant — <Link href="/a-propos" className="text-green hover:underline">en savoir plus sur notre m&eacute;thode</Link>. <strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
