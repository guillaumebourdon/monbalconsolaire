import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { AffLink } from '@/components/ui/AffLink';
import { BUY } from '@/lib/affiliate';
import { withCanonicalOg } from '@/lib/metadata';
import { calculateProductionKwh, calculateFirstYearSavings, calculateROIYears, KWH_PRICE_LABEL, KWH_PRICE_SINCE, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL } from '@/lib/pricing';
import { PRODUCTS, priceLabel, availabilityBadge, type ProductId } from '@/data/products';
import { BlackFridayCallout } from '@/components/ui/BlackFriday';

export const metadata: Metadata = withCanonicalOg({
  title: 'Meilleur kit solaire plug and play 2026 : lequel acheter ?',
  description: 'Sunology PLAY pour la simplicité, Beem On 500 W pour le prix, Sunology GO pour un petit balcon. Prix, stocks et ROI vérifiés le 1er décembre 2026.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/comparatif/meilleur-kit-solaire-2026',
  },
});

// Prix, puissance et disponibilité : src/data/products.ts (vérifiés le 01/12/2026) ;
// production et ROI : src/lib/pricing.ts (Lyon, sud, autoconsommation 85 %).
const fr = (n: number) => n.toLocaleString('fr-FR');
function kitRow(id: ProductId, opts: { name?: string; highlight?: boolean; image?: string } = {}) {
  const p = PRODUCTS[id];
  const input = { kitPriceEur: p.priceEur, kitPowerWc: p.powerWc };
  return {
    id,
    name: opts.name ?? p.name,
    power: `${p.powerWc} ${p.id === 'sunology-play' ? 'W' : 'Wc'}`,
    price: priceLabel(id),
    ratio: `${fr(Math.round((p.priceEur / p.powerWc) * 100) / 100)} €`,
    prod: `${fr(calculateProductionKwh(input))} kWh`,
    roiNum: calculateROIYears(input),
    roi: `${fr(calculateROIYears(input))} ans`,
    savings: Math.round(calculateFirstYearSavings(input)),
    guarantee: p.brand === 'Beem Energy' ? '25 ans annoncés**' : '25 ans',
    highlight: opts.highlight ?? false,
    availability: availabilityBadge(id),
    image: opts.image ?? p.image,
    slug: p.reviewSlug ?? '/avis',
  };
}
const kits = [
  kitRow('sunology-play', { name: 'Sunology PLAY (ex-PLAY 2)', highlight: true }),
  kitRow('beem-on-500w'),
  kitRow('sunethic-f500'),
  kitRow('sunology-go'),
  kitRow('beem-kit-300w'),
];
const [PLAY, BEEM, SUNETHIC, GO, BEEM300] = kits;

const faqData = [
  { question: 'Quel est le meilleur kit solaire plug-and-play en 2026 ?', answer: `Parmi les kits disponibles immédiatement, le Sunology PLAY (ex-PLAY 2, ${PRODUCTS['sunology-play'].powerWc} W, ${PRODUCTS['sunology-play'].priceEur} €) est notre choix n°1 : installation en 1 minute, ROI d'environ ${PLAY.roi} (Lyon, sud). Le Beem On 500 Wc (${PRODUCTS['beem-on-500w'].priceEur} €, 0,86 €/Wc) a le meilleur rapport qualité-prix avec un ROI d'environ ${BEEM.roi}, mais il est en précommande chez Beem (${PRODUCTS['beem-on-500w'].availabilityNote}) ; Leroy Merlin le livre en 3 jours ouvrés (vérifié le 1er décembre 2026). Le Beem Kit 300W est en rupture de stock (vérifié le 1er décembre 2026) : pour un petit budget ou un petit balcon, le Sunology GO (${PRODUCTS['sunology-go'].priceEur} €) est l'option disponible.` },
  { question: 'Combien coute un kit solaire pour balcon ?', answer: `Parmi les kits disponibles que nous analysons, les prix vont de ${PRODUCTS['sunology-go'].priceEur} € (Sunology GO, ${PRODUCTS['sunology-go'].powerWc} W) à ${PRODUCTS['sunethic-f500'].priceEur} € (Sunethic F500), prix vérifiés le 1er décembre 2026. Le Beem On 500 Wc est à ${PRODUCTS['beem-on-500w'].priceEur} € (en précommande) et le Sunology PLAY (${PRODUCTS['sunology-play'].powerWc} W, ex-PLAY 2) à ${PRODUCTS['sunology-play'].priceEur} €. Le Beem Kit 300W (199 €) est en rupture.` },
  { question: 'Un kit solaire de balcon est-il rentable ?', answer: `Oui, si vous consommez ce qu'il produit. Au tarif réglementé de ${KWH_PRICE_LABEL}, un kit de 450 W produit environ 360 à 530 kWh/an selon la région (du Nord aux Bouches-du-Rhône), soit 61 à 90 € d'économies la première année (85 % d'autoconsommation). Le retour sur investissement des kits de ce comparatif va d'environ ${BEEM.roi} à ${SUNETHIC.roi} à Lyon plein sud, pour une garantie annoncée de 25 ans (chez Beem, 25 ans sur la fiche mais 3 ans par défaut et 10 ans pour l'onduleur dans ses CGV).` },
  { question: 'Peut-on installer un panneau solaire sur un balcon en tant que locataire ?', answer: 'Oui. Les kits plug-and-play installés au sol ou en appui sur une rambarde (sans perçage) ne nécessitent ni autorisation de travaux ni accord du propriétaire, tant que l\'installation est amovible et ne modifie pas le bâtiment.' },
  { question: 'Quelle est la différence entre Sunology et Beem ?', answer: 'Sunology propose un panneau unique de 515 W (PLAY, ex-PLAY 2 de 450 W) avec châssis intégré (installation en 1 min). Beem propose un panneau unique (Beem On 500 Wc à 429 €, en précommande) ou un kit de petits panneaux (Beem Kit 300W, en rupture). Beem est nettement moins cher au Wc, Sunology a une finition plus premium et est disponible tout de suite.' },
  { question: 'Le Sunology GO est-il un bon choix face au PLAY ou au Beem Kit 300W ?', answer: `Le Sunology GO (${PRODUCTS['sunology-go'].priceEur} €, ${PRODUCTS['sunology-go'].powerWc} W) comble le segment des tout petits balcons grâce à sa double pose (sol ou garde-corps sans perçage), mais son ROI d'environ ${GO.roi} est plus long que celui du Sunology PLAY (${PLAY.roi}). Le Beem Kit 300W (${BEEM300.roi} à 199 €) serait plus rentable mais il est en rupture : le GO est donc l'option disponible pour les tout petits balcons. Ne le choisissez que si l'espace disponible exclut un kit plus grand.` },
];



const sunologySpecs = [
  ['Puissance', '500 Wc (avant), gain face arri\u00e8re annonc\u00e9 5 \u00e0 30 %'],
  ['Technologie', 'Back-contact N-Type HIBC, bifacial bi-verre'],
  ['Rendement', '24,5 % (245 W/m\u00b2)'],
  ['Micro-onduleur', 'MX500 (500 W AC), WiFi intégré'],
  ['Dimensions', '180 x 113,4 x 3 cm'],
  ['Poids', '24,8 kg panneau, 30 kg station'],
  ['Installation', '1 minute, aucun outil'],
  ['Garantie', 'Panneau 30 ans produit et performance, onduleur et châssis 25 ans'],
  ['Charges admissibles', 'Vent 2 400 Pa, neige 5 400 Pa (panneau)'],
  ['App de suivi', 'Sunology STREAM (gratuite)'],
];

export default function ComparatifPage() {
  return (
    <>
      <SchemaArticle title="Meilleur kit solaire plug and play 2026 : comparatif complet" description="Comparatif indépendant des meilleurs kits solaires plug-and-play pour balcon en 2026." url="https://monbalconsolaire.fr/comparatif/meilleur-kit-solaire-2026" datePublished="2026-03-17" dateModified="2026-12-22" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: "Comparatifs", href: "/comparatif" }, { label: "Meilleur kit solaire 2026" }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: "Comparatifs", href: "/comparatif" }, { label: "Meilleur kit solaire 2026" }]} />

          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Comparatif 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Meilleur kit solaire plug and play 2026&nbsp;: lequel acheter pour votre balcon</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Il n&apos;y a pas un meilleur kit, mais un bon choix selon votre balcon et votre budget. Les cinq kits de marque que nous comparons produisent &agrave; peu pr&egrave;s la m&ecirc;me chose par watt&nbsp;; ce qui les distingue, c&apos;est le prix, la facilit&eacute; de pose et la disponibilit&eacute;. Prix et stocks relev&eacute;s sur les sites des fabricants le 1er d&eacute;cembre 2026, rentabilit&eacute; calcul&eacute;e avec la m&ecirc;me m&eacute;thode pour tous.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>Mis &agrave; jour le 22 d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>12 min de lecture</span>
            </div>

          <div className="card bg-cream/50 border-border-light mb-6 py-3 px-5 flex items-start gap-3">
            <span className="text-stone text-sm mt-0.5">&#x2139;</span>
            <p className="text-xs text-stone leading-relaxed">
              <strong>Transparence :</strong> certains liens de cette page sont affili&eacute;s. Notre classement est bas&eacute; sur le prix, la puissance, la facilit&eacute; d&apos;installation, la garantie et l&apos;ad&eacute;quation au profil. Aucun fabricant ne nous paie pour &ecirc;tre mieux not&eacute;. <a href="/methodologie" className="text-green hover:underline">Voir notre m&eacute;thodologie &rarr;</a>
            </p>
          </div>
          </div>

          <div className="card-lg border-2 border-green/20 bg-green-pale/20 mb-10">
            <h2 className="font-bold text-lg mb-3">Notre verdict en 3 lignes</h2>
            <ul className="text-sm text-charcoal-light space-y-2 mb-3">
              <li><strong>Pour la plupart des balcons&nbsp;: <Link href="/avis/sunology-play-2" className="text-green hover:underline">Sunology PLAY</Link></strong> ({priceLabel('sunology-play')}, {PRODUCTS['sunology-play'].powerWc}&nbsp;W, en stock). Pos&eacute; et branch&eacute; sans outil, Wi-Fi int&eacute;gr&eacute;, rentabilis&eacute; en {PLAY.roi}.</li>
              <li><strong>Pour payer moins&nbsp;: <Link href="/avis/beem-on-500w" className="text-green hover:underline">Beem On 500&nbsp;W</Link></strong> ({priceLabel('beem-on-500w')}, rentabilis&eacute; en {BEEM.roi}). En pr&eacute;commande chez Beem ({PRODUCTS['beem-on-500w'].availabilityNote}), mais livr&eacute; en 3 jours ouvr&eacute;s par <Link href="/avis/beem-on-500w#leroy-merlin" className="text-green hover:underline">Leroy Merlin</Link> au m&ecirc;me prix.</li>
              <li><strong>Petit balcon&nbsp;: <Link href="/avis/sunology-go" className="text-green hover:underline">Sunology GO</Link></strong> ({priceLabel('sunology-go')}, {PRODUCTS['sunology-go'].powerWc}&nbsp;W, pos&eacute; sur garde-corps). <strong>Panneau fran&ccedil;ais&nbsp;: <Link href="/avis/sunethic-f500" className="text-green hover:underline">Sunethic F500</Link></strong> ({priceLabel('sunethic-f500')}, {SUNETHIC.roi}).</li>
            </ul>
            <p className="text-xs text-stone mb-2">Prix et stocks v&eacute;rifi&eacute;s le 1er d&eacute;cembre 2026. ROI&nbsp;: Lyon, plein sud, 85&nbsp;% d&apos;autoconsommation.</p>
            <Link href="/calculateur" className="text-green font-semibold text-sm hover:underline">&rarr; Calculez la rentabilit&eacute; pour votre d&eacute;partement et votre orientation</Link>
          </div>

          <div className="card mb-10">
            <h3 className="font-bold text-sm mb-3 text-stone">Sommaire</h3>
            <nav className="space-y-2 text-sm">
              {['Pourquoi un kit solaire de balcon en 2026\u00a0?', 'Nos crit\u00e8res de s\u00e9lection', 'Tableau comparatif', 'Sunology PLAY (ex-PLAY 2) : notre choix n\u00b01', 'Beem On 500 Wc : meilleur rapport qualit\u00e9-prix', 'Beem Kit 300W : en rupture de stock', 'Sunethic F500 : le Made in France', 'Sunology GO : petit balcon et petit budget', 'Verdict : quel kit choisir\u00a0?', 'Questions fr\u00e9quentes', 'Les pi\u00e8ges \u00e0 \u00e9viter avant d\u2019acheter', 'Sur une terrasse'].map((item, i) => (
                <a key={i} href={`#section-${i+1}`} className="block text-green hover:underline">{item}</a>
              ))}
            </nav>
          </div>

          <BlackFridayCallout />

          <div className="space-y-10">

            <section id="section-1">
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi un kit solaire de balcon en 2026&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le tarif r&eacute;glement&eacute; EDF (option Base, 6&nbsp;kVA) est pass&eacute; de 0,1263&nbsp;&euro; en 2012 &agrave; <span className="data-highlight">{KWH_PRICE_LABEL} TTC</span> depuis le {KWH_PRICE_SINCE}, soit +58&nbsp;% en 14 ans (environ {KWH_INFLATION_LABEL} en moyenne).</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Parall&egrave;lement, un kit de marque disponible d&eacute;marre aujourd&apos;hui &agrave; <span className="data-highlight">{priceLabel('sunology-go')}</span> (Sunology GO, {PRODUCTS['sunology-go'].powerWc}&nbsp;W) et les mod&egrave;les de r&eacute;f&eacute;rence de 500&nbsp;W co&ucirc;tent entre <span className="data-highlight">{priceLabel('beem-on-500w')}</span> et <span className="data-highlight">{priceLabel('sunology-play')}</span>. Le retour sur investissement se situe entre {BEEM.roi.replace(' ans', '')} et {SUNETHIC.roi} &agrave; Lyon plein sud, pour une garantie annonc&eacute;e de 25 ans (Beem&nbsp;: 25 ans sur la fiche, mais 3 ans par d&eacute;faut et 10 ans sur l&apos;onduleur dans ses CGV, voir <Link href="/avis/beem" className="text-green hover:underline">notre avis sur Beem</Link>).</p>
              <p className="text-charcoal-light leading-relaxed mb-4">La bonne nouvelle pour les locataires et propriétaires d&apos;appartement : ces kits se branchént sur une simple prise électrique, ne nécessitent aucun travaux, et peuvent etre installés en quelques minutes. Seule une déclaration gratuite auprès d&apos;Enedis est requise (CACSI ou cession gratuite du surplus).</p>
              <div className="card bg-green-pale/30 border-green/10 my-6">
                <p className="text-sm text-green-dark"><strong>Point réglementation 2026 :</strong> La NF C 15-100 applicable depuis le 1er septembre 2025 (point 551.7.2) interdit de raccorder un générateur à un circuit terminal par une prise ; les kits, mobiles, restent dans une zone grise et continuent d&apos;être vendus. Elle ne fixe pas de plafond en watts : 900W par prise est une recommandation courante (UFC-Que Choisir, fabricants). Au-delà, un circuit dédié est recommandé.</p>
              </div>
            </section>

            <section id="section-2">
              <h2 className="text-2xl font-extrabold mb-4">Nos crit&egrave;res de s&eacute;lection</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Pour ce comparatif, nous evaluons chaque kit sur 6 critères objectifs et mesurables :</p>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                {[
                  { t: 'Puissance (Wc)', d: 'La puissance crête determine la production maximale. Plus elle est élevée, plus vous produisez.' },
                  { t: 'Prix et \u20ac/Wc', d: 'Le rapport prix/puissance permet de comparer objectivement. Un bon ratio est inferieur à 1,40\u20ac/Wc.' },
                  { t: 'Production estimée (kWh/an)', d: 'La production estimée en conditions réelles, basee sur les données PVGIS et les retours utilisateurs.' },
                  { t: 'Facilite d\'installation', d: 'Temps de montage, outils nécessaires, options de pose (sol, mur, balcon).' },
                  { t: 'Garantie et SAV', d: 'Duree de garantie produit et performance, qualité du service apres-vente, avis clients.' },
                  { t: 'Suivi et app mobile', d: 'Possibilite de suivre sa production en temps réel via une application.' },
                ].map((c, i) => (
                  <div key={i} className="card"><h3 className="font-bold text-sm mb-1">{c.t}</h3><p className="text-xs text-charcoal-light">{c.d}</p></div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed"><strong>Notre méthode :</strong> nos données proviennent des specs fabricants, des données PVGIS (Commission europeenne) pour l&apos;ensoleillement, des avis clients vérifiés (Trustpilot), et des retours d&apos;experience publies par des utilisateurs réels.</p>
            </section>

            <section id="section-3">
              <h2 className="text-2xl font-extrabold mb-4">Tableau comparatif</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-green text-white">
                      {['Kit', 'Puissance', 'Prix', '\u20ac/Wc', 'Production*', 'ROI*', 'Garantie'].map((h, i) => (
                        <th key={i} className={`p-3 ${i === 0 ? 'text-left rounded-tl-xl' : 'text-center'} ${i === 6 ? 'rounded-tr-xl' : ''}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {kits.map((kit, i) => (
                      <tr key={i} className={`border-b border-border-light ${kit.highlight ? 'bg-green-pale/30' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold"><div className="flex items-center gap-3">{kit.image && <ProductThumb src={kit.image} alt={kit.name} href={kit.slug} size="sm" />}<span>{kit.name} {kit.highlight && <span className="badge-green ml-2 text-xs">Choix n&deg;1</span>}{kit.availability && <span className="block text-xs text-amber-dark font-semibold mt-1">{kit.availability}</span>}</span></div></td>
                        <td className="text-center p-3 font-mono text-sm">{kit.power}</td>
                        <td className="text-center p-3 font-mono text-sm font-medium text-amber-dark">{kit.price}</td>
                        <td className="text-center p-3 font-mono text-sm">{kit.ratio}</td>
                        <td className="text-center p-3 font-mono text-sm text-green">{kit.prod}</td>
                        <td className="text-center p-3 font-mono text-sm">{kit.roi}</td>
                        <td className="text-center p-3">{kit.guarantee}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-3">* Production estim&eacute;e pour une installation en r&eacute;gion lyonnaise, orientation sud, inclinaison 30&deg;. Source&nbsp;: donn&eacute;es PVGIS. Le ROI est calcul&eacute; avec le tarif EDF de {KWH_PRICE_LABEL} (en vigueur depuis le {KWH_PRICE_SINCE}), inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;%, Performance Ratio 0,85, productible 1&nbsp;200&nbsp;kWh/kWc. Prix et disponibilit&eacute;s v&eacute;rifi&eacute;s le 1er d&eacute;cembre 2026 sur les sites des fabricants.</p>
              <p className="text-xs text-stone mt-1">** Beem&nbsp;: 25 ans annonc&eacute;s sur la fiche produit&nbsp;; les CGV pr&eacute;voient 3 ans par d&eacute;faut, 10 ans sur l&apos;onduleur.</p>
            </section>

            <section id="section-4">
              <h2 className="text-2xl font-extrabold mb-4">Sunology PLAY (ex-PLAY 2) : notre choix n&deg;1</h2>
              <div className="card-lg border-green/20 bg-green-pale/20 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <ProductThumb src="/images/produits/sunology-play-2-1.webp" alt="Sunology PLAY 2" href="/avis/sunology-play-2" size="lg" />
                    <div><div className="badge-green mb-2">Meilleur choix global</div><h3 className="font-bold text-xl">Sunology PLAY 515 W</h3><p className="text-sm text-stone">par Sunology &middot; Nantes, France &middot; depuis 2019</p></div>
                  </div>
                  <div className="text-right"><div className="font-mono text-2xl font-bold text-green">{priceLabel('sunology-play')}</div><div className="text-xs text-stone">{PRODUCTS['sunology-play'].powerWc} W bifacial</div></div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Sunology PLAY est la station solaire phare de Sunology. Depuis ao&ucirc;t 2026, il est vendu dans une version plus puissante (panneau back-contact, 515&nbsp;W selon la fiche Sunology au 5 novembre 2026) au m&ecirc;me prix de 599&nbsp;&euro; que l&apos;ancien PLAY&nbsp;2 de 450&nbsp;Wc&nbsp;: les fins de stock PLAY&nbsp;2 (450-460&nbsp;Wc) encore vendues en magasin produisent environ 10&nbsp;% de moins, comparez le prix au Wc. Avec plus de 100 000 foyers équipés et une note de 4,6/5 sur Trustpilot (3 000+ avis), c&apos;est le kit le plus populaire du marché français.</p>

              <h4 className="font-bold mb-2 mt-6">Caracteristiques techniques</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-4">
                {sunologySpecs.map(([label, value], i) => (
                  <div key={i} className="flex gap-2 text-sm"><span className="font-semibold text-charcoal min-w-[130px]">{label}</span><span className="text-charcoal-light">{value}</span></div>
                ))}
              </div>

              <h4 className="font-bold mb-2 mt-6">Points forts</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['Installation la plus rapide du marché : le chassis est pre-assemble en usine', 'Seule station avec certification CE sur l\'ensemble du kit', 'Bifacial : jusqu\'a 30% de production supplémentaire si surface réfléchissante', 'App STREAM avec suivi WiFi intégré au micro-onduleur', 'Evolutif : plusieurs stations reliables entre elles (câble d\'interconnexion fourni dès deux stations)'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-green font-bold">+</span> {s}</li>
                ))}
              </ul>

              <h4 className="font-bold mb-2 mt-6">Points faibles</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {[`Pas de batterie incluse (le PLAY MAX à ${priceLabel('sunology-play-max')} ajoute une batterie 700 Wh)`, 'Panneau unique = encombrant pour les petits balcons (1,80 x 1,13 m)', 'Le gain bifacial de 30% est théorique — en pratique 5-15% selon la surface'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-red-500 font-bold">-</span> {s}</li>
                ))}
              </ul>

              <h4 className="font-bold mb-2 mt-6">Production réelle : ce que disent les utilisateurs</h4>
              <p className="text-charcoal-light leading-relaxed mb-3">D&apos;après les retours d&apos;utilisateurs vérifiés, la production annuelle du PLAY&nbsp;2 (450&nbsp;Wc) varie selon la region et l&apos;exposition. A Marseille avec une bonne exposition sud, certains utilisateurs rapportent plus de 650 kWh/an. En region parisienne avec une exposition est, la production tourne plutot autour de 450 kWh/an. Sunology annonce officiellement 565 kWh/an comme estimation moyenne.</p>
              <a href="https://sunology.eu/products/play-kit-solaire-plug-play" target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex mt-4">Voir le Sunology PLAY &rarr;</a>
            </section>

            <section id="section-5">
              <h2 className="text-2xl font-extrabold mb-4">Beem On 500 Wc : le nouveau rapport qualit&eacute;-prix du march&eacute;</h2>
              <div className="card-lg border-green/20 bg-green-pale/20 mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <ProductThumb src="/images/produits/beem-on-500-1.webp" alt="Beem On 500 Wc" href="/avis/beem-on-500w" size="lg" />
                    <div><div className="badge-green mb-2">Meilleur rapport qualit&eacute;/prix</div><h3 className="font-bold text-xl">Beem On 500 Wc</h3><p className="text-sm text-stone">par Beem Energy &middot; Nantes, France &middot; nouveau mod&egrave;le 2026</p></div>
                  </div>
                  <div className="text-right"><div className="font-mono text-2xl font-bold text-green">429 &euro;</div><div className="text-xs text-stone">500 Wc bifacial TOPCon</div></div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On nouvelle g&eacute;n&eacute;ration casse les prix : 429&nbsp;&euro; pour 500&nbsp;Wc bifacial TOPCon, soit <span className="data-highlight">0,86&nbsp;&euro;/Wc</span>. C&apos;est 170&nbsp;&euro; de moins que l&apos;ancien mod&egrave;le (460&nbsp;Wc &agrave; 599&nbsp;&euro;) pour 40&nbsp;Wc de plus. Le ratio &euro;/Wc est imbattable sur le segment premium.</p>

              <h4 className="font-bold mb-2 mt-6">Points forts</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['Meilleur ratio \u20ac/Wc des kits analys\u00e9s : 0,86\u20ac/Wc (vs 1,16\u20ac pour le Sunology PLAY 515 W)', `ROI le plus court des kits disponibles : ${BEEM.roi} (Lyon, sud)`, '500 Wc bifacial TOPCon, micro-onduleur 500 W', 'Paiement en 10x sans frais (~43\u20ac/mois)', 'Option Beem ZEN : prise en charge des d\u00e9marches Enedis (49\u20ac)', 'Vendu au m\u00eame prix par Leroy Merlin, livraison en 3 jours ouvr\u00e9s (v\u00e9rifi\u00e9 le 1er d\u00e9cembre 2026)'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-green font-bold">+</span> {s}</li>
                ))}
              </ul>

              <h4 className="font-bold mb-2 mt-6">Points faibles</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['Smart Plug Wi-Fi \u00e0 brancher pour le suivi (bo\u00eetier suppl\u00e9mentaire vs WiFi int\u00e9gr\u00e9 au micro-onduleur chez Sunology)', 'Panneau imposant : 1,96 m de haut (le Sunology PLAY fait 1,80 m)', `En pr\u00e9commande sur le site Beem (${PRODUCTS['beem-on-500w'].availabilityNote})`, 'Beem Energy en proc\u00e9dure de sauvegarde \u2014 SAV \u00e0 surveiller'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-red-500 font-bold">-</span> {s}</li>
                ))}
              </ul>
              <a href="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex mt-4">Voir le Beem On 500 Wc &rarr;</a>
            </section>

            <section id="section-6">
              <h2 className="text-2xl font-extrabold mb-4">Beem Kit 300W : en rupture de stock</h2>
              <div className="card-lg mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <ProductThumb src="/images/produits/beem-kit-300-1.webp" alt="Beem Kit 300W" href="/avis/beem-kit-300w" size="lg" />
                    <div><div className="badge-amber mb-2">En rupture de stock</div><h3 className="font-bold text-xl">Beem Kit 300W</h3><p className="text-sm text-stone">par Beem Energy &middot; 4 panneaux modulaires</p></div>
                  </div>
                  <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">199 &euro;</div><div className="text-xs text-stone">300 Wc</div></div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-2"><strong>Actuellement en rupture de stock chez Beem</strong> (aucune variante disponible, v&eacute;rifi&eacute; le 1er d&eacute;cembre 2026, sans date de r&eacute;assort). Nous ne le recommandons pas &agrave; l&apos;achat tant qu&apos;il n&apos;est pas de retour en stock&nbsp;; les chiffres ci-dessous restent indicatifs — d&eacute;tails dans notre <Link href="/avis/beem-kit-300w" className="text-green hover:underline">avis complet</Link>.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem Kit 300W est l&apos;entrée de gamme ideale pour decouvrir le solaire de balcon sans se ruiner. A <span className="data-highlight">199 &euro;</span>, c&apos;est le meilleur ratio &euro;/Wc du marché (<span className="data-highlight">0,66 &euro;/Wc</span>). Meme avec une production plus modeste (~306 kWh/an en region lyonnaise), le retour sur investissement serait atteint en {BEEM300.roi}, le plus court de ce comparatif.</p>

              <h4 className="font-bold mb-2 mt-6">Pour qui ?</h4>
              <p className="text-charcoal-light leading-relaxed">C&apos;est le kit ideal pour tester l&apos;autoconsommation à moindre coût avant d&apos;investir dans un kit plus puissant. Ses 4 petits panneaux s&apos;adaptént aux espaces restreints et aux configurations inhabituelles (mur étroit, garde-corps, angle de balcon).</p>

              <h4 className="font-bold mb-2 mt-6">Points faibles</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['4 panneaux = plus de montage (~1h vs 1-5 min pour les mono-panneaux)', 'Puissance limitee : 300 Wc ne couvrent qu\'une partie du talon de consommation', 'Esthétiquement moins élégant que les solutions mono-panneau'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-red-500 font-bold">-</span> {s}</li>
                ))}
              </ul>
            </section>

            <section id="section-7">
              <h2 className="text-2xl font-extrabold mb-4">Sunethic F500 : le Made in France</h2>
              <div className="card-lg mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <ProductThumb src="/images/produits/sunethic-f500-2.webp" alt="Sunethic F500" href="/avis/sunethic-f500" size="lg" />
                    <div><div className="badge-green mb-2">Made in France</div><h3 className="font-bold text-xl">Sunethic F500</h3><p className="text-sm text-stone">Fabriqu&eacute; et assembl&eacute; en France</p></div>
                  </div>
                  <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">690 &euro;</div><div className="text-xs text-stone">500 Wc</div></div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Sunethic F500 est le kit le plus puissant de ce comparatif avec 500 Wc. Son positionnement est clair : Made in France, éthique, qualité premium. Note de 4,8/5 sur Trustpilot (1 000+ avis) — la meilleure du marché.</p>

              <h4 className="font-bold mb-2 mt-6">Points forts</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['Puissance la plus élevée : 500 Wc = plus de production annuelle', 'Fabriqué et assemble en France — empreinte carbone réduite', 'Meilleure note Trustpilot du marché (4,8/5)'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-green font-bold">+</span> {s}</li>
                ))}
              </ul>

              <h4 className="font-bold mb-2 mt-6">Points faibles</h4>
              <ul className="space-y-2 text-sm text-charcoal-light">
                {['Prix le plus élevé (690\u20ac) — ratio \u20ac/Wc moins bon que Beem Kit', 'Pas de batterie de stockage dans la gamme', 'Moins de notoriété que Sunology ou Beem'].map((s, i) => (
                  <li key={i} className="flex gap-2"><span className="text-red-500 font-bold">-</span> {s}</li>
                ))}
              </ul>
            </section>

            <section id="section-8">
              <h2 className="text-2xl font-extrabold mb-4">Sunology GO : pour les tout petits balcons et les petits budgets</h2>
              <div className="card-lg mb-6">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div><div className="badge-amber mb-2">Niche &mdash; petit balcon</div><h3 className="font-bold text-xl">Sunology GO</h3><p className="text-sm text-stone">par Sunology &middot; lanc&eacute; en octobre 2026, remplace le CITY dans la gamme pr&eacute;sent&eacute;e</p></div>
                  <div className="text-right"><div className="font-mono text-2xl font-bold text-amber-dark">349 &euro;</div><div className="text-xs text-stone">270 Wc</div></div>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Lanc&eacute; en octobre 2026, le Sunology GO n&apos;entre pas dans le m&ecirc;me match que les quatre kits ci-dessus&nbsp;: avec 270&nbsp;Wc pour 349&nbsp;&euro;, il vise les balcons trop exigus pour un panneau de 500&nbsp;Wc. Son atout unique est la double pose, au sol (ballasts) <strong>ou</strong> sur garde-corps sans per&ccedil;age (cadre 30&nbsp;mm, fixation jusqu&apos;&agrave; 60&nbsp;mm de diam&egrave;tre) &mdash; aucun autre kit de ce comparatif ne propose les deux.</p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Crit&egrave;re</th>
                      <th className="text-center p-3">Sunology GO</th>
                      <th className="text-center p-3">Sunology PLAY</th>
                      <th className="text-center p-3 rounded-tr-xl">Beem Kit 300W</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Prix', '349 €', '599 €', '199 € (rupture)'],
                      ['Puissance', '270 W', '515 W', '300 Wc'],
                      ['€/Wc', GO.ratio, PLAY.ratio, BEEM300.ratio],
                      ['Pose', 'Sol ou garde-corps', 'Sol ou mur', 'Modulaire (4 panneaux)'],
                      ['ROI (Lyon sud)', GO.roi, PLAY.roi, BEEM300.roi],
                    ].map(([c, go, play, beem], i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-amber-pale/20' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{c}</td>
                        <td className="text-center p-3 font-semibold">{go}</td>
                        <td className="text-center p-3">{play}</td>
                        <td className="text-center p-3">{beem}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed">Son prix au watt-cr&ecirc;te ({GO.ratio}/Wc) et son ROI de {GO.roi} restent moins bons que le PLAY ou le Beem Kit 300W d&egrave;s que l&apos;espace le permet &mdash; mais le Beem Kit 300W est en rupture de stock (1er d&eacute;cembre 2026), ce qui fait du Sunology GO une option disponible pour les tout petits balcons. R&eacute;servez-le aux balcons vraiment exigus. <Link href="/avis/sunology-go" className="text-green hover:underline">Lire l&apos;avis complet sur le Sunology GO &rarr;</Link></p>
            </section>

            <section id="section-9">
              <h2 className="text-2xl font-extrabold mb-4">Verdict : quel kit choisir&nbsp;?</h2>
              <div className="space-y-4 my-6">
                <div className="card-lg border-green/20 bg-green-pale/20">
                  <h3 className="font-bold text-green mb-1">Le meilleur rapport qualit&eacute;-prix &rarr; Beem On 500 Wc (429&euro;)</h3>
                  <p className="text-sm text-charcoal-light">0,86&nbsp;&euro;/Wc, ROI en {BEEM.roi}. Le kit le plus rentable de ce comparatif. Si le budget et la rentabilit&eacute; sont vos priorit&eacute;s, c&apos;est le choix &eacute;vident. Deux b&eacute;mols&nbsp;: il est en pr&eacute;commande sur le site Beem ({PRODUCTS['beem-on-500w'].availabilityNote}&nbsp;; Leroy Merlin le livre en quelques jours) et la situation financi&egrave;re de Beem Energy.</p>
                </div>
                <div className="card-lg border-green/20 bg-green-pale/10">
                  <h3 className="font-bold text-green mb-1">Pour la facilit&eacute; d&apos;installation &rarr; Sunology PLAY 515&nbsp;W ({priceLabel('sunology-play')})</h3>
                  <p className="text-sm text-charcoal-light">Installation en 1 minute, WiFi natif, certification CE compl&egrave;te. Le choix le plus s&ucirc;r pour ceux qui veulent la simplicit&eacute; maximale et un &eacute;cosyst&egrave;me &eacute;prouv&eacute; (100&nbsp;000+ foyers).</p>
                </div>
                <div className="card-lg border-amber/20 bg-amber-pale/20">
                  <h3 className="font-bold text-amber-dark mb-1">Pour les petits budgets &rarr; Sunology GO ({priceLabel('sunology-go')})</h3>
                  <p className="text-sm text-charcoal-light">Le kit de marque disponible le moins cher que nous ayons analys&eacute; (ROI d&apos;environ {GO.roi}). Le Beem Kit 300W (199&nbsp;&euro;) serait plus rentable, mais il est en rupture de stock chez Beem (v&eacute;rifi&eacute; le 1er d&eacute;cembre 2026).</p>
                </div>
                <div className="card-lg">
                  <h3 className="font-bold mb-1">Pour le Made in France &rarr; Sunethic F500 (690&euro;)</h3>
                  <p className="text-sm text-charcoal-light">Si vous privil&eacute;giez la fabrication fran&ccedil;aise et que le budget n&apos;est pas la priorit&eacute;, le Sunethic F500 est le choix &eacute;thique.</p>
                </div>
                <div className="card-lg border-amber/20 bg-amber-pale/10">
                  <h3 className="font-bold text-amber-dark mb-1">Pour un balcon vraiment exigu &rarr; Sunology GO (349&euro;)</h3>
                  <p className="text-sm text-charcoal-light">Seul kit du march&eacute; pos&eacute; au sol ou sur garde-corps sans per&ccedil;age. ROI plus long ({GO.roi}), r&eacute;serv&eacute; aux balcons o&ugrave; aucun autre kit ne rentre.</p>
                </div>
                <div className="card-lg">
                  <h3 className="font-bold mb-1">Si vous consommez surtout le soir &rarr; un syst&egrave;me avec batterie</h3>
                  <p className="text-sm text-charcoal-light">Les kits de ce comparatif n&apos;ont pas de stockage (sauf le PLAY MAX, dont le prix a chut&eacute; &agrave; {priceLabel('sunology-play-max')} le 22&nbsp;d&eacute;cembre 2026, contre 1&nbsp;179&nbsp;&euro; au 5&nbsp;novembre). C&ocirc;t&eacute; Zendure, le {PRODUCTS['zendure-solarflow-800-plus'].name} et le {PRODUCTS['zendure-solarflow-800-pro-2'].name} sont tous les deux &eacute;puis&eacute;s (constat&eacute; le 22&nbsp;d&eacute;cembre 2026&nbsp;; la fiche du 800 Pro 2 renvoie elle-m&ecirc;me vers le mod&egrave;le au-dessus). En stock&nbsp;: le {PRODUCTS['zendure-solarflow-2400-pro'].name} &agrave; {priceLabel('zendure-solarflow-2400-pro')} seul pour {PRODUCTS['zendure-solarflow-2400-pro'].batteryKwh?.toLocaleString('fr-FR')}&nbsp;kWh, soit environ 400&nbsp;&euro;/kWh stock&eacute; &mdash; plus cher que les 312&nbsp;&euro;/kWh du 800 Pro 2 quand il &eacute;tait disponible, mais pour une capacit&eacute; 25&nbsp;% plus grande. Notre <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">comparatif des batteries de balcon</Link> d&eacute;taille les packs avec panneaux.{' '}<AffLink item={BUY.solarflow2400Pro} position="verdict">Voir le SolarFlow 2400 Pro chez Zendure &rarr;</AffLink></p>
                </div>
              </div>
              <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-8">
                <p className="font-semibold mb-2">Pas sur de votre choix ?</p>
                <p className="text-sm text-charcoal-light mb-4">Notre calculateur vous recommandé le kit le mieux adapté à votre balcon en 30 secondes.</p>
                <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes économies &rarr;</Link>
              </div>
            </section>

            <section id="section-10">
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

            <section id="section-11">
              <h2 className="text-2xl font-extrabold mb-4">Les pi&egrave;ges &agrave; &eacute;viter avant d&apos;acheter</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Les d&eacute;ceptions racont&eacute;es dans les avis clients viennent rarement du kit lui-m&ecirc;me&nbsp;: elles viennent de l&apos;emplacement ou de l&apos;usage. Et les notes Trustpilot des marques renseignent surtout sur la commande et la livraison, pas sur la production&nbsp;: pour juger un kit, regardez plut&ocirc;t son prix au Wc et la production calcul&eacute;e pour votre ville.</p>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm">&#10007; Surestimer la production d&apos;un balcon nord ou est</h3>
                  <p className="text-xs text-charcoal-light mt-1">Un balcon nord produit 40 &agrave; 50&nbsp;% de moins qu&apos;un balcon sud. Faites le calcul avant d&apos;acheter&nbsp;: <Link href="/guide/orientation-panneau-solaire-balcon#nord" className="text-green hover:underline">orientation et balcon nord</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm">&#10007; Ignorer l&apos;ombre</h3>
                  <p className="text-xs text-charcoal-light mt-1">Un arbre, un mur ou le balcon du dessus suffisent &agrave; faire chuter la production. Voir <Link href="/guide/orientation-panneau-solaire-balcon#ombre" className="text-green hover:underline">panneau solaire et ombre</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm">&#10007; Acheter un kit sans marque</h3>
                  <p className="text-xs text-charcoal-light mt-1">Garantie floue, SAV introuvable, micro-onduleur sans certification v&eacute;rifiable. Voir notre <Link href="/blog/kit-solaire-plug-and-play-arnaque" className="text-green hover:underline">analyse des arnaques</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm">&#10007; N&eacute;gliger l&apos;autoconsommation</h3>
                  <p className="text-xs text-charcoal-light mt-1">Sans adapter ses habitudes, on peut ne consommer que 30 &agrave; 40&nbsp;% de sa production. Le reste ne rapporte rien (bloqu&eacute; en z&eacute;ro injection ou c&eacute;d&eacute; gratuitement au r&eacute;seau). Voir <Link href="/guide/optimiser-autoconsommation-solaire" className="text-green hover:underline">comment optimiser</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm">&#10007; Juger le kit sur sa production d&apos;hiver</h3>
                  <p className="text-xs text-charcoal-light mt-1">En d&eacute;cembre et janvier, un kit produit plusieurs fois moins qu&apos;en juin&nbsp;: c&apos;est normal et d&eacute;j&agrave; compt&eacute; dans le ROI annuel. Si la production vous semble anormale, suivez notre <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="text-green hover:underline">diagnostic en 7 points</Link>.</p>
                </div>
              </div>
            </section>

            <section id="section-12">
              <h2 className="text-2xl font-extrabold mb-4">Sur une terrasse</h2>
              <p className="text-charcoal-light leading-relaxed">Les kits ci-dessus fonctionnent aussi sur une terrasse, o&ugrave; l&apos;on peut poser au sol plein sud et incliner le panneau &agrave; 30-35&deg;. Avec plus de place, deux panneaux ou une batterie deviennent envisageables, &agrave; condition de consommer en journ&eacute;e ce qu&apos;ils produisent. Configurations &agrave; deux panneaux, kits avec batterie et conseils de lestage&nbsp;: voir notre <Link href="/comparatif/meilleur-kit-solaire-terrasse-2026" className="text-green hover:underline">comparatif des kits solaires pour terrasse</Link>.</p>
            </section>

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles liés</h2>
              <div className="space-y-3">
                <Link href="/comparatif/kit-solaire-leroy-merlin-ikea-vs-specialiste" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Leroy Merlin, IKEA ou marque spécialisée : lequel choisir ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pourquoi Leroy Merlin n'est pas un fabricant, et ce que ça change pour le SAV</p>
                </Link>
                <Link href="/etude/rentabilite-kit-solaire-balcon-departement" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Carte&nbsp;: o&ugrave; un kit solaire de balcon est-il le plus rentable&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Classement des 96 d&eacute;partements, du sud-est au nord, avec le kit 500&nbsp;Wc de r&eacute;f&eacute;rence</p>
                </Link>
                <Link href="/guide/panneau-solaire-balcon-debutant#balcon-ou-toiture" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Balcon vs toiture&nbsp;: quelle rentabilit&eacute; en 2026&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Vous &ecirc;tes propri&eacute;taire d&apos;une maison&nbsp;? Comparez les ROI des deux solutions avant de choisir.</p>
                </Link>
                <Link href="/avis/sunology-play-2" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Sunology PLAY 2</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le leader du marché français</p>
                </Link>
                <Link href="/avis/beem-on-500w" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem On 500 Wc</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le meilleur rapport qualit&eacute;-prix &agrave; 429&nbsp;&euro;</p>
                </Link>
                <Link href="/avis/sunology-go" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Sunology GO</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le kit compact pour les tout petits balcons &agrave; 349&nbsp;&euro;</p>
                </Link>
                <Link href="/comparatif/300w-vs-400w-vs-500w-puissance" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">300W vs 400W vs 500W</h3>
                  <p className="text-xs text-charcoal-light mt-1">Quelle puissance choisir</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-terrasse-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire terrasse 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les kits adapt&eacute;s aux grandes surfaces</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />
            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence :</strong> ce comparatif est indépendant. MonBalconSolaire ne vend aucun produit. Certains liens sont des liens d&apos;affiliation : si vous achetez via ces liens, nous recevons une commission sans surcout pour vous. Notre classement est bas&eacute; sur des crit&egrave;res objectifs et n&apos;est pas influenc&eacute; par ces partenariats. Prix et disponibilit&eacute;s des cinq kits v&eacute;rifi&eacute;s le 1er d&eacute;cembre 2026&nbsp;; section stockage compl&eacute;t&eacute;e le 22&nbsp;d&eacute;cembre 2026 (stock Zendure, prix Sunology PLAY MAX).</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
