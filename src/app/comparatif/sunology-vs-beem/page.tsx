import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductThumb } from '@/components/ui/ProductThumb';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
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
  yearFactor,
} from '@/lib/pricing';
import { PRODUCTS, priceLabel, verifiedLabel, cardPriceLabel } from '@/data/products';

// Prix, puissances et disponibilités : products.ts. Calculs : pricing.ts (Lyon, sud, 85 %).
const fr = (n: number) => n.toLocaleString('fr-FR');
const round10 = (n: number) => Math.round(n / 10) * 10;
const PLAY = PRODUCTS['sunology-play'];
const BEEM = PRODUCTS['beem-on-500w'];
const GO = PRODUCTS['sunology-go'];
const MAX = PRODUCTS['sunology-play-max'];
const DUO = PRODUCTS['beem-on-duo-1000w'];

function stats(p: { priceEur: number; powerWc: number }) {
  const input = { kitPriceEur: p.priceEur, kitPowerWc: p.powerWc };
  const first = calculateFirstYearSavings(input);
  const cumul = (years: number) => Array.from({ length: years }, (_, i) => first * yearFactor(i + 1)).reduce((s, v) => s + v, 0);
  const total25 = calculateTotalSavings25Years(input);
  return {
    prod: calculateProductionKwh(input),
    eco1: Math.round(first),
    roi: calculateROIYears(input),
    roiFlat: calculateROIYears({ ...input, includeInflation: false }),
    cumul10: round10(cumul(10)),
    total25: round10(total25),
    net25: round10(total25 - p.priceEur),
    eurPerWc: Math.round((p.priceEur / p.powerWc) * 100) / 100,
  };
}
const S = stats(PLAY);
const B = stats(BEEM);
const GAP = PLAY.priceEur - BEEM.priceEur;
const NET_GAP = B.net25 - S.net25;
const BEEM_SHIP = BEEM.availabilityNote ?? '';

export const metadata: Metadata = withCanonicalOg({
  title: 'Sunology vs Beem 2026 : PLAY ou Beem On, quel kit choisir ?',
  description: 'Sunology PLAY (515 W) ou Beem On 500 Wc : prix, production, ROI, installation, suivi, garantie et situation de Beem Energy. Quel kit solaire choisir ?',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/comparatif/sunology-vs-beem',
  },
});

const faqData = [
  { question: 'Sunology ou Beem : lequel est le moins cher ?', answer: `Beem. Le Beem On 500 Wc coûte ${priceLabel('beem-on-500w')} contre ${priceLabel('sunology-play')} pour le Sunology PLAY (${PLAY.powerWc} W), soit ${GAP} € de moins pour une puissance presque égale (${fr(B.eurPerWc)} €/Wc contre ${fr(S.eurPerWc)} €/Wc). Le Beem On est en précommande sur le site Beem (${BEEM_SHIP}), mais Leroy Merlin le vend au même prix avec une livraison annoncée en quelques jours (relevé du 1er décembre 2026).` },
  { question: 'Quel kit produit le plus d’électricité ?', answer: `Presque autant : environ ${fr(S.prod)} kWh/an pour le PLAY (${PLAY.powerWc} W) et ${fr(B.prod)} kWh/an pour le Beem On (${BEEM.powerWc} Wc) à Lyon plein sud, soit ${S.eco1} € et ${B.eco1} € d’économies la première année au tarif de ${KWH_PRICE_LABEL}. C’est le prix qui les sépare, pas la production.` },
  { question: 'Lequel est le plus rentable ?', answer: `Le Beem On : retour sur investissement d’environ ${fr(B.roi)} ans contre ${fr(S.roi)} ans pour le PLAY (Lyon, sud, inflation ${KWH_INFLATION_LABEL}, dégradation ${PANEL_DEGRADATION_LABEL}). Sur 25 ans, le gain net (économies moins prix d’achat) est d’environ ${fr(B.net25)} € pour le Beem et ${fr(S.net25)} € pour le PLAY, un écart de ${fr(NET_GAP)} € seulement, à condition que les deux garanties soient honorées.` },
  { question: 'Lequel s’installe le plus facilement ?', answer: 'Le Sunology PLAY : châssis pré-assemblé en usine, que l’on déplie, leste et branche, et micro-onduleur Wi-Fi qui se connecte directement à la box. Le Beem On demande quelques minutes d’assemblage de son support 4 positions et le branchement d’un Smart Plug (prise connectée Wi-Fi) pour le suivi. Les deux restent à la portée de tous.' },
  { question: 'La situation de Beem Energy doit-elle freiner l’achat ?', answer: 'C’est à peser. Le tribunal de commerce de Nantes a ouvert une procédure de sauvegarde le 26 novembre 2025 : une procédure de protection, pas une liquidation. Au 1er décembre 2026, aucune issue n’était publiée au BODACC. La garantie de 25 ans dépend de la pérennité de l’entreprise. Acheter chez Leroy Merlin fait porter la garantie légale de 2 ans par l’enseigne.' },
  { question: 'Peut-on mélanger un kit Sunology et un kit Beem ?', answer: 'Pas dans le même système : micro-onduleurs, applications de suivi et accessoires sont propres à chaque marque. On peut en revanche brancher deux kits de marques différentes sur deux circuits distincts, chacun avec son propre suivi. Pour agrandir, chaque marque vend ses extensions (Beem On DUO et MAX jusqu’à 6 stations chez Beem).' },
  { question: 'Quel kit pour un petit balcon ?', answer: `Le PLAY est plus court (1,80 m contre 1,96 m pour le Beem On). Pour un garde-corps étroit, le Sunology GO (${GO.powerWc} W, ${priceLabel('sunology-go')}) se fixe sans perçage avec des panneaux plus petits. Le Sunology CITY reste commandable sur sunology.eu, mais au prix du PLAY pour bien moins de puissance.` },
];

export default function SunologyVsBeemPage() {
  return (
    <>
      <SchemaArticle title="Sunology vs Beem 2026 : PLAY ou Beem On 500 Wc, quel kit choisir ?" description="Comparatif Sunology PLAY 515 W et Beem On 500 Wc : prix, production, ROI, installation, suivi, garantie et situation de Beem Energy." url="https://monbalconsolaire.fr/comparatif/sunology-vs-beem" datePublished="2026-03-24" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Sunology vs Beem' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Comparatifs', href: '/comparatif' }, { label: 'Sunology vs Beem' }]} />
          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Comparatif 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Sunology vs Beem&nbsp;: PLAY ou Beem On 500&nbsp;Wc, quel kit choisir en 2026&nbsp;?</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Les deux marques fran&ccedil;aises du solaire plug-and-play face &agrave; face&nbsp;: le Sunology PLAY &agrave; {priceLabel('sunology-play')} contre le Beem On 500&nbsp;Wc &agrave; {priceLabel('beem-on-500w')}. Prix, production, rentabilit&eacute;, installation, garanties et solidit&eacute; de l&apos;entreprise, crit&egrave;re par crit&egrave;re.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>24 mars 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>11 min de lecture</span></div>

            <div className="card border-l-4 border-l-amber bg-amber-pale/10 mt-6 py-3 px-5">
              <p className="text-xs text-charcoal-light leading-relaxed"><strong>Quels mod&egrave;les&nbsp;?</strong> Sunology vend depuis ao&ucirc;t 2026 le <strong>PLAY</strong> ({PLAY.powerWc}&nbsp;W, panneau back-contact bifacial, micro-onduleur MX500), qui remplace le PLAY&nbsp;2 de 450/460&nbsp;Wc au m&ecirc;me prix. Chez Beem, le <strong>Beem On 500&nbsp;Wc</strong> remplace le Beem On 460&nbsp;W&nbsp;; le Beem Kit 300&nbsp;W est en rupture. Prix v&eacute;rifi&eacute;s le {verifiedLabel('sunology-play')} (PLAY) et le {verifiedLabel('beem-on-500w')} (Beem On).</p>
            </div>

            <div className="card bg-cream/50 border-border-light mt-6 py-3 px-5 flex items-start gap-3">
              <span className="text-stone text-sm mt-0.5">&#x2139;</span>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence&nbsp;:</strong> les boutons vers les marchands sont signal&eacute;s comme liens commerciaux. Notre comparaison repose sur le prix, la puissance, la rentabilit&eacute;, l&apos;installation et la garantie. Aucun fabricant ne nous paie pour &ecirc;tre mieux class&eacute;. <Link href="/methodologie" className="text-green hover:underline">Voir notre m&eacute;thodologie &rarr;</Link></p>
            </div>
          </div>

          <div className="card-lg bg-amber-pale/30 border-amber/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Le verdict rapide</h2>
            <p className="text-charcoal-light text-sm leading-relaxed mb-2"><strong>Beem On 500&nbsp;Wc ({priceLabel('beem-on-500w')})</strong> pour la rentabilit&eacute;&nbsp;: {fr(B.eurPerWc)}&nbsp;&euro;/Wc, rembours&eacute; en {fr(B.roi)} ans, {GAP}&nbsp;&euro; de moins pour une production presque &eacute;gale. En pr&eacute;commande sur le site Beem ({BEEM_SHIP}), disponible plus vite chez Leroy Merlin au m&ecirc;me prix.</p>
            <p className="text-charcoal-light text-sm leading-relaxed"><strong>Sunology PLAY ({priceLabel('sunology-play')})</strong> pour la tranquillit&eacute;&nbsp;: en stock, installation la plus simple, Wi-Fi int&eacute;gr&eacute; au micro-onduleur, garanties plus longues et aucune proc&eacute;dure collective &agrave; notre connaissance. Le surco&ucirc;t de {GAP}&nbsp;&euro; ach&egrave;te surtout de la s&eacute;r&eacute;nit&eacute;.</p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le match en un tableau</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-sm border-collapse min-w-[500px]">
                  <thead><tr className="bg-green text-white">
                    <th className="text-left p-3 rounded-tl-xl">Crit&egrave;re</th>
                    <th className="text-center p-3"><div className="flex flex-col items-center gap-2"><ProductThumb src={PLAY.image!} alt={PLAY.name} href={PLAY.reviewSlug!} size="sm" /><span>Sunology PLAY</span></div></th>
                    <th className="text-center p-3 rounded-tr-xl"><div className="flex flex-col items-center gap-2"><ProductThumb src={BEEM.image!} alt={BEEM.name} href={BEEM.reviewSlug!} size="sm" /><span>Beem On 500&nbsp;Wc</span></div></th>
                  </tr></thead>
                  <tbody>
                    {([
                      ['Prix', priceLabel('sunology-play'), `${priceLabel('beem-on-500w')} ★`],
                      ['Puissance', `${PLAY.powerWc} W`, `${BEEM.powerWc} Wc`],
                      ['Prix par Wc', `${fr(S.eurPerWc)} €`, `${fr(B.eurPerWc)} € ★`],
                      ['Production/an (Lyon sud)', `~${fr(S.prod)} kWh`, `~${fr(B.prod)} kWh`],
                      ['ROI', `${fr(S.roi)} ans`, `${fr(B.roi)} ans ★`],
                      ['Disponibilité', 'En stock ★', `Précommande chez Beem (${BEEM_SHIP}) ; Leroy Merlin : quelques jours`],
                      ['Technologie', 'Back-contact bifacial', 'TOPCon bifacial'],
                      ['Dimensions', '180 × 113 cm ★', '196 × 113 cm'],
                      ['Poids', '24,8 kg (panneau), 30 kg (station)', '27,4 kg'],
                      ['Installation', 'Châssis pré-assemblé ★', 'Support 4 positions à assembler'],
                      ['Suivi', 'Wi-Fi intégré au micro-onduleur MX500 ★', 'Smart Plug Wi-Fi (prise connectée)'],
                      ['Garantie', 'Intégrale 25 ans + puissance panneau 30 ans ★', '25 ans annoncés (fiche) ; CGV : 3 ans, 10 ans onduleur'],
                      ['Aide aux démarches', 'Non', 'Option Beem ZEN (49 €)'],
                      ['Situation de l’entreprise', 'Aucune procédure collective à notre connaissance ★', 'Procédure de sauvegarde depuis le 26/11/2025'],
                    ] as const).map(([c, s, b], i) => (
                      <tr key={c} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{c}</td>
                        <td className="text-center p-3">{s}</td>
                        <td className="text-center p-3">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-2">&#9733; Meilleur sur ce crit&egrave;re. Caract&eacute;ristiques&nbsp;: fiches des fabricants reprises dans nos avis <Link href="/avis/sunology-play-2" className="text-green hover:underline">Sunology PLAY</Link> et <Link href="/avis/beem-on-500w" className="text-green hover:underline">Beem On 500&nbsp;Wc</Link>. Disponibilit&eacute; Leroy Merlin relev&eacute;e le 1er d&eacute;cembre 2026. Garantie Beem&nbsp;: 25 ans annonc&eacute;s sur la fiche produit&nbsp;; les CGV de Beem pr&eacute;voient 3 ans par d&eacute;faut, 10 ans sur l&apos;onduleur (voir notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque</Link>).</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La rentabilit&eacute; en chiffres</h2>
              <p className="text-charcoal-light text-sm leading-relaxed mb-4">M&ecirc;me m&eacute;thode pour les deux kits&nbsp;: tarif {KWH_PRICE_LABEL} (en vigueur depuis le {KWH_PRICE_SINCE}), inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;%, Performance Ratio 0,85, Lyon exposition sud.</p>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-sm border-collapse min-w-[420px]">
                  <thead><tr className="bg-cream border-b-2 border-border">
                    <th className="text-left p-3 font-bold">Indicateur</th>
                    <th className="text-center p-3 font-bold">Sunology PLAY</th>
                    <th className="text-center p-3 font-bold">Beem On 500&nbsp;Wc</th>
                  </tr></thead>
                  <tbody>
                    {[
                      ['Prix d’achat', priceLabel('sunology-play'), priceLabel('beem-on-500w')],
                      ['Production estimée/an', `~${fr(S.prod)} kWh`, `~${fr(B.prod)} kWh`],
                      ['Économies année 1', `${S.eco1} €`, `${B.eco1} €`],
                      ['ROI sans inflation', `~${fr(S.roiFlat)} ans`, `~${fr(B.roiFlat)} ans`],
                      [`ROI (inflation ${KWH_INFLATION_LABEL})`, `${fr(S.roi)} ans`, `${fr(B.roi)} ans`],
                      ['Économies cumulées 10 ans', `~${fr(S.cumul10)} €`, `~${fr(B.cumul10)} €`],
                      ['Économies cumulées 25 ans', `~${fr(S.total25)} €`, `~${fr(B.total25)} €`],
                      ['Gain net 25 ans (économies − prix)', `~${fr(S.net25)} €`, `~${fr(B.net25)} €`],
                    ].map(([label, s, b], i) => (
                      <tr key={label} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{label}</td>
                        <td className="text-center p-3">{s}</td>
                        <td className="text-center p-3 font-medium text-green">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-2">&Agrave; puissance proche, les deux kits produisent presque autant&nbsp;: l&apos;avantage net du Beem se limite &agrave; environ {fr(NET_GAP)}&nbsp;&euro; sur 25 ans, et suppose que les deux entreprises soient l&agrave; pour honorer leurs garanties. Pour votre d&eacute;partement et votre orientation, utilisez le <Link href="/calculateur" className="text-green hover:underline">calculateur</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi choisir le Sunology PLAY</h2>
              <div className="space-y-3">
                {[
                  { t: 'L’installation la plus simple', d: 'Le châssis est pré-assemblé en usine : on le déplie, on remplit les lests, on branche. Le Beem demande d’assembler son support et de brancher un Smart Plug pour le suivi.' },
                  { t: 'Wi-Fi intégré au micro-onduleur', d: 'Le MX500 se connecte directement à la box : pas d’appareil supplémentaire à placer entre le kit et la prise. L’application Sunology affiche la production dès la mise en service.' },
                  { t: 'Panneau plus court', d: 'Grâce aux cellules back-contact, le PLAY mesure 1,80 m de long contre 1,96 m pour le Beem On, pour une puissance supérieure. Sur un balcon étroit, 16 cm peuvent faire la différence.' },
                  { t: 'Des garanties plus longues', d: 'Garantie intégrale de 25 ans (panneau, micro-onduleur, châssis) et garantie de puissance de 30 ans sur le panneau, contre 25 ans annoncés chez Beem (3 ans par défaut dans ses CGV, 10 ans sur l\'onduleur).' },
                  { t: 'Disponible tout de suite', d: `En stock chez Sunology (vérifié le ${verifiedLabel('sunology-play')}), sans procédure collective à notre connaissance. Pour un achat censé durer 25 ans, la solidité du vendeur compte.` },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi choisir le Beem On 500&nbsp;Wc</h2>
              <div className="space-y-3">
                {[
                  { t: `${GAP} € moins cher pour une production presque égale`, d: `${priceLabel('beem-on-500w')} pour ${BEEM.powerWc} Wc contre ${priceLabel('sunology-play')} pour ${PLAY.powerWc} W : ${fr(B.eurPerWc)} €/Wc contre ${fr(S.eurPerWc)} €/Wc. Le kit est remboursé en ${fr(B.roi)} ans au lieu de ${fr(S.roi)}.` },
                  { t: 'Même prix, livraison rapide chez Leroy Merlin', d: `Sur le site Beem, le Beem On est en précommande (${BEEM_SHIP}). Leroy Merlin le vend ${priceLabel('beem-on-500w')} avec une livraison annoncée en quelques jours ouvrés (relevé du 1er décembre 2026), et porte alors la garantie légale de 2 ans.` },
                  { t: 'Option Beem ZEN (49 €)', d: 'Beem prend en charge la déclaration à Enedis. Une démarche que l’on peut faire gratuitement soi-même avec notre guide de la déclaration CACSI.' },
                  { t: 'Une gamme qui s’agrandit facilement', d: `On ajoute des stations Beem On 500 Wc au même prix unitaire (l’offre DUO, ${DUO.powerWc} Wc pour ${DUO.priceEur} €, a été retirée du site Beem le 1er décembre 2026 : il faut désormais acheter deux stations solo). Chez Sunology, on ajoute des stations PLAY ou on passe au PLAY MAX avec batterie.` },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-amber">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les autres kits des deux marques</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-sm border-collapse min-w-[460px]">
                  <thead><tr className="bg-green text-white"><th className="text-left p-3 rounded-tl-xl">Kit</th><th className="text-center p-3">Puissance</th><th className="text-center p-3 rounded-tr-xl">Prix</th></tr></thead>
                  <tbody>
                    {(['sunology-go', 'sunology-play-max', 'beem-on-duo-1000w', 'beem-kit-300w'] as const).map((id, i) => (
                      <tr key={id} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold"><Link href={PRODUCTS[id].reviewSlug!} className="text-green hover:underline">{PRODUCTS[id].name}</Link></td>
                        <td className="text-center p-3 font-mono">{PRODUCTS[id].powerWc}&nbsp;Wc{id === 'sunology-play-max' ? ' + batterie 700 Wh' : ''}</td>
                        <td className="text-center p-3 font-mono">{cardPriceLabel(id)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-2">Sunology GO&nbsp;: kit de garde-corps sans per&ccedil;age pour petits balcons. PLAY MAX&nbsp;: {MAX.priceNote}. Pour stocker l&apos;&eacute;nergie, voir notre <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">comparatif des kits avec batterie</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le point sur la situation de Beem Energy</h2>
              <p className="text-charcoal-light leading-relaxed mb-4 text-sm">Le tribunal de commerce de Nantes a ouvert une proc&eacute;dure de sauvegarde pour Beem Energy le 26 novembre 2025. C&apos;est une proc&eacute;dure de protection pour une entreprise qui n&apos;est pas en cessation de paiements, pas une liquidation. Au 1er d&eacute;cembre 2026, aucune issue n&apos;&eacute;tait publi&eacute;e au BODACC, et le Beem On restait en pr&eacute;commande sur le site de la marque.</p>
              <p className="text-charcoal-light leading-relaxed mb-4 text-sm">Ce que &ccedil;a change concr&egrave;tement&nbsp;: la garantie de 25 ans ne vaut que si l&apos;entreprise existe encore. Le panneau lui-m&ecirc;me est un TOPCon bifacial classique&nbsp;; le risque porte surtout sur le SAV du micro-onduleur et du suivi. D&eacute;tail dans notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque Beem Energy</Link>.</p>
              <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                <p className="text-xs text-charcoal-light leading-relaxed"><strong>Notre position&nbsp;:</strong> le Beem On 500&nbsp;Wc reste le kit de marque le moins cher au watt que nous suivons. Si vous gardez vos appareils longtemps et comptez sur le SAV, Sunology est le choix le plus prudent. Si le prix prime, le Beem gagne, de pr&eacute;f&eacute;rence achet&eacute; chez un distributeur qui porte la garantie l&eacute;gale.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre recommandation par profil</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card-lg border-green/20 bg-green-pale/20">
                  <div className="flex items-start gap-4 mb-3">
                    <ProductThumb src={PLAY.image!} alt={PLAY.name} href={PLAY.reviewSlug!} size="lg" />
                    <h3 className="font-bold text-green mb-1">Choisissez Sunology si&nbsp;:</h3>
                  </div>
                  <ul className="text-sm text-charcoal-light space-y-1 mb-4">
                    <li>&rarr; Vous voulez l&apos;installation la plus simple</li>
                    <li>&rarr; Votre balcon ne peut pas accueillir un panneau de 1,96&nbsp;m</li>
                    <li>&rarr; Vous voulez le kit tout de suite, sans pr&eacute;commande</li>
                    <li>&rarr; La p&eacute;rennit&eacute; du SAV sur 25 ans est un crit&egrave;re</li>
                  </ul>
                  <AffiliateCTA productName={PLAY.name} merchantName="Sunology" affiliateUrl={PLAY.url} label="Voir le Sunology PLAY" variant="inline" position="verdict" price={priceLabel('sunology-play')} />
                </div>
                <div className="card-lg border-amber/20 bg-amber-pale/20">
                  <div className="flex items-start gap-4 mb-3">
                    <ProductThumb src={BEEM.image!} alt={BEEM.name} href={BEEM.reviewSlug!} size="lg" />
                    <h3 className="font-bold text-amber-dark mb-1">Choisissez Beem si&nbsp;:</h3>
                  </div>
                  <ul className="text-sm text-charcoal-light space-y-1 mb-4">
                    <li>&rarr; Le prix est votre priorit&eacute; ({GAP}&nbsp;&euro; de moins)</li>
                    <li>&rarr; Vous voulez le meilleur ROI ({fr(B.roi)} ans)</li>
                    <li>&rarr; Vous pr&eacute;f&eacute;rez d&eacute;l&eacute;guer la d&eacute;claration (Beem ZEN)</li>
                    <li>&rarr; Vous acceptez le risque li&eacute; &agrave; la situation de l&apos;entreprise</li>
                  </ul>
                  <AffiliateCTA productName={BEEM.name} merchantName="Beem Energy" affiliateUrl={BEEM.url} label="Voir le Beem On 500 Wc" variant="inline" position="verdict" price={`${priceLabel('beem-on-500w')} (précommande)`} />
                </div>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-8">
              <p className="font-semibold mb-2">Sunology ou Beem&nbsp;: lequel est le plus rentable chez vous&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">Le calculateur compare les kits selon votre d&eacute;partement, votre orientation et votre budget.</p>
              <Link href="/calculateur" className="btn-primary inline-flex">Calculer mes &eacute;conomies &rarr;</Link>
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

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/avis/sunology-play-2" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Sunology PLAY (ex-PLAY&nbsp;2)</h3>
                  <p className="text-xs text-charcoal-light mt-1">Fiche technique, production estim&eacute;e et verdict</p>
                </Link>
                <Link href="/avis/beem-on-500w" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem On 500&nbsp;Wc</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le kit de marque le moins cher au watt, et o&ugrave; l&apos;acheter</p>
                </Link>
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le match &agrave; trois, avec l&apos;option batterie</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comparatif des meilleurs kits 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Tous les kits que nous suivons, class&eacute;s par profil</p>
                </Link>
                <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;clarer son kit &agrave; Enedis</h3>
                  <p className="text-xs text-charcoal-light mt-1">La d&eacute;marche que Beem ZEN facture 49&nbsp;&euro;, &agrave; faire soi-m&ecirc;me</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />
            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2"><strong>M&eacute;thodologie&nbsp;:</strong> tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;%, Performance Ratio 0,85, r&eacute;f&eacute;rence Lyon exposition sud. Kits analys&eacute;s sur fiches techniques et prix publics, pas test&eacute;s physiquement.</p>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence&nbsp;:</strong> comparatif ind&eacute;pendant. Les boutons vers Sunology et Beem sont des liens commerciaux. <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
