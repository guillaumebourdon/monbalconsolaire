import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaProduct, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { ProductHero } from '@/components/ui/ProductHero';
import { withCanonicalOg } from '@/lib/metadata';
import { KWH_PRICE_LABEL, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL, calculateProductionKwh, calculateFirstYearSavings, calculateROIYears, calculateTotalSavings25Years } from '@/lib/pricing';
import { PRODUCTS, SCHEMA_AVAILABILITY, priceLabel } from '@/data/products';

// Chiffres calculés au build (pricing.ts + products.ts) : Lyon, sud, autoconsommation 85 %.
const KIT = PRODUCTS['beem-on-500w'];
const INPUT = { kitPriceEur: KIT.priceEur, kitPowerWc: KIT.powerWc };
const PRODUCTION = calculateProductionKwh(INPUT);
const SAVINGS = Math.round(calculateFirstYearSavings(INPUT));
const ROI = calculateROIYears(INPUT).toLocaleString('fr-FR');
const TOTAL25 = Math.round(calculateTotalSavings25Years(INPUT) / 10) * 10;
const fr = (n: number) => n.toLocaleString('fr-FR');

export const metadata: Metadata = withCanonicalOg({
  title: 'Beem On 500W chez Leroy Merlin : prix, délai et avis',
  description: 'Beem On 500W : 429 € chez Leroy Merlin, livraison en 3 jours ouvrés, contre une précommande jusqu’en janvier 2027 chez Beem. Prix, SAV, avis.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/beem-on-500w',
  },
});

const faqData = [
  { question: 'Le Beem On 500W est-il moins cher chez Leroy Merlin ?', answer: 'Non. Au 1er décembre 2026, le prix est le même : 429 € sur beemenergy.fr (livraison gratuite) et 429 € chez Leroy Merlin (fiche « Kit panneau solaire plug&play 500 Wc BEEM Verre », réf. 96375487, dont 1,20 € d’éco-participation), mais Leroy Merlin facture la livraison à domicile à partir de 29,90 €. La différence est ailleurs : Leroy Merlin annonce une livraison en 3 jours ouvrés alors que Beem vend le kit en précommande (expédition à partir de janvier 2027), et c’est l’enseigne qui doit la garantie légale de conformité (2 ans), quel que soit l’avenir de Beem Energy. Boulanger (réf. 1219705) affichait 429 € mais un produit indisponible au 12 octobre 2026 ; nous ne l’avons pas revérifié.' },
  { question: 'Quels sont les avis négatifs sur Beem Energy ?', answer: 'Les points négatifs qui reviennent sont surtout liés à l\'entreprise, pas au panneau : délai de livraison (le Beem On 500W est en précommande avec expédition à partir de janvier 2027 sur le site Beem au 1er décembre 2026), SAV à surveiller depuis la procédure de sauvegarde ouverte par le tribunal de Nantes fin novembre 2025, et des remarques ponctuelles sur le suivi client (sur ÀmonAvis, un avis d\'octobre 2025 se plaint d\'une prise de rendez-vous confuse, un autre conseille d\'insister sur la garantie dès l\'achat). Côté produit : un Smart Plug à brancher pour le suivi, la taille du panneau (1,96 m) et l\'absence de batterie abordable. Nous n\'avons pas pu consulter Trustpilot (accès bloqué) : nous ne citons donc pas de note.' },
  { question: 'Quel est le délai de livraison du Beem On 500W ?', answer: 'Sur beemenergy.fr, la fiche affiche « Précommande - Expédition à partir de janvier 2027 » (vérifié le 1er décembre 2026 ; c’était « décembre 2026 » le 5 novembre). Chez Leroy Merlin, la même date, la fiche propose la livraison à domicile « en 3 jours ouvrés », à partir de 29,90 €. Nous n’avons pas consulté le stock des magasins (il faut choisir un magasin). Chez Boulanger, le produit était indisponible au 12 octobre 2026.' },
  { question: 'Le Beem On 500 Wc est-il le meilleur rapport qualité-prix en 2026 ?', answer: 'Oui. À 0,86€/Wc (429€ pour 500 Wc), c\'est le meilleur ratio €/Wc du marché premium en France. Le Sunology PLAY (ex-PLAY 2) est à 1,16 €/Wc (599 € pour 515 W). Le ROI est d\'environ 4,7 ans contre 6,2 à 7,3 ans pour la concurrence (Sunology PLAY 6,2 ans, Sunethic F500 7,3 ans). Seule réserve : il est en précommande chez Beem (expédition à partir de janvier 2027), alors que Leroy Merlin le livre en quelques jours.' },
  { question: 'Quelle différence entre le Beem On 500 Wc et l\'ancien 460 Wc ?', answer: 'Le nouveau modèle gagne 40 Wc de puissance (500 vs 460 Wc) tout en baissant de 170€ (429€ vs 599€). Le ratio €/Wc passe de 1,30€ à 0,86€. Les dimensions sont quasi identiques (1 962 x 1 134 mm vs 1 890 x 1 130 mm). Le suivi passe par un Smart Plug Wi-Fi au lieu de la Beembox.' },
  { question: 'Combien produit le Beem On 500 Wc par an ?', answer: 'Entre ~400 et ~590 kWh/an en exposition sud selon la région (de Lille à Marseille). En région lyonnaise, exposition sud, comptez ~510 kWh/an soit environ 87 € d\'économies la première année. ROI de 4,7 ans et ~3 070 € d\'économies sur 25 ans (inflation 3,3 %/an, dégradation des panneaux 0,5 %/an).' },
  { question: 'Beem On 500 Wc vs Sunology PLAY (ex-PLAY 2) : lequel choisir ?', answer: 'À puissance proche (500 Wc contre 515 W), le Beem On 500 Wc est 170 € moins cher que le Sunology PLAY (429 € contre 599 €). Sunology garde l\'avantage sur la technologie Back Contact (24,5% de rendement annoncé, panneau 15 cm plus court), le WiFi natif sans boîtier, et l\'écosystème batterie VAULT. Si le budget est votre priorité : Beem. Si vous voulez l\'écosystème le plus complet : Sunology.' },
  { question: 'Peut-on connecter plusieurs Beem On 500 Wc ensemble ?', answer: 'Oui, en achetant plusieurs stations. L\'offre Beem On DUO (2 stations, 1 000 Wc, 858 €) a été retirée du site Beem le 1er décembre 2026 : pour 1 000 Wc, il faut commander deux Beem On 500 Wc (2 × 429 €). Beem proposait aussi le Beem On MAX en 4 stations (1 716 €) ou 6 stations (2 574 €), non revérifié au 1er décembre 2026. Pour agrandir une installation existante, l\'Extension (sans Beembox) est à 429 €, que ce soit pour compléter un 500W ou un ancien 460W (prix relevés le 12/10/2026).' },
];

export default function BeemOn500WcAvisPage() {
  return (
    <>
      <SchemaArticle title="Beem On 500 Wc avis : le nouveau rapport qualité-prix du marché" description="Avis détaillé sur le Beem On 500 Wc en 2026." url="https://monbalconsolaire.fr/avis/beem-on-500w" datePublished="2026-06-15" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaProduct image="/images/produits/beem-on-500-1.webp" name="Beem On 500 Wc" brand="Beem Energy" description="Kit solaire plug-and-play 500 Wc bifacial TOPCon avec micro-onduleur 500 W et suivi via Smart Plug Wi-Fi et app Beem." price={KIT.priceEur} availability={SCHEMA_AVAILABILITY[KIT.availability]} ratingValue={8.5} url="https://monbalconsolaire.fr/avis/beem-on-500w" />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On 500 Wc' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On 500 Wc' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis &middot; Analyse</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Beem On 500W avis : prix chez Leroy Merlin et Beem, points n&eacute;gatifs et verdict</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">429&nbsp;&euro; pour 500&nbsp;Wc bifacial TOPCon, soit 0,86&nbsp;&euro;/Wc&nbsp;: le Beem On reste le kit premium le moins cher au watt en France. M&ecirc;me prix chez Beem et chez Leroy Merlin, mais pas le m&ecirc;me d&eacute;lai&nbsp;: pr&eacute;commande jusqu&apos;en janvier 2027 chez Beem, livraison en quelques jours chez Leroy Merlin. Seconde r&eacute;serve&nbsp;: la proc&eacute;dure de sauvegarde de Beem Energy.</p>
            <p className="text-sm text-charcoal-light mt-3">Avant d&apos;acheter, lisez aussi notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque Beem Energy</Link>&nbsp;: situation de l&apos;entreprise, SAV, garantie et avis clients.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>15 juin 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>10 min de lecture</span></div>
          </div>

          <div className="card-lg border-2 border-green/20 bg-green-pale/20 mb-8">
            <p className="text-sm font-bold mb-3">Beem On 500&nbsp;W&nbsp;: Leroy Merlin ou site Beem&nbsp;? <span className="font-normal text-stone">(v&eacute;rifi&eacute; le 1er d&eacute;cembre 2026)</span></p>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li><strong>Prix&nbsp;:</strong> 429&nbsp;&euro; des deux c&ocirc;t&eacute;s. Livraison gratuite chez Beem, factur&eacute;e &agrave; partir de 29,90&nbsp;&euro; chez Leroy Merlin (retrait en magasin possible).</li>
              <li><strong>D&eacute;lai&nbsp;:</strong> Leroy Merlin annonce une livraison en 3 jours ouvr&eacute;s&nbsp;; Beem vend le kit en pr&eacute;commande, exp&eacute;dition &agrave; partir de janvier 2027.</li>
              <li><strong>SAV et retours&nbsp;:</strong> chez Leroy Merlin, c&apos;est l&apos;enseigne (vendeur et exp&eacute;diteur) qui doit la garantie l&eacute;gale de 2 ans, et elle affiche un retour gratuit en magasin pendant 6 mois. La garantie de 25 ans reste celle de Beem dans les deux cas.</li>
            </ul>
            <p className="text-xs text-stone mt-3">Si vous voulez le kit avant le printemps, Leroy Merlin est le choix logique. D&eacute;tails et r&eacute;serves dans la <a href="#leroy-merlin" className="text-green hover:underline">section Leroy Merlin</a>.</p>
          </div>

          <ProductHero
            brand="Beem Energy"
            name="Beem On 500 Wc"
            power="500 Wc"
            price="429 €"
            score="8.5/10"
            tagline={`Le meilleur rapport qualité/prix du marché. ROI en ${ROI} ans. En précommande chez Beem (${KIT.availabilityNote}), livré en 3 jours ouvrés chez Leroy Merlin.`}
            affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge"
            affiliateLabel="Voir sur le site du fabricant"
            accentColor="amber"
            image="/images/produits/beem-on-500-1.webp"
            imageAlt="Beem On 500 Wc - panneau solaire bifacial TOPCon avec micro-onduleur"
          />
          <p className="text-xs text-stone mt-2 italic">Prix v&eacute;rifi&eacute; le 01/12/2026 sur beemenergy.fr et leroymerlin.fr &middot; Peut varier selon les promos. Statut affich&eacute; par Beem&nbsp;: &laquo;&nbsp;Pr&eacute;commande - Exp&eacute;dition &agrave; partir de janvier 2027&nbsp;&raquo;.</p>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pr&eacute;sentation du Beem On 500 Wc</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Beem Energy, startup nantaise et leader fran&ccedil;ais du solaire plug-and-play, renouvelle son mod&egrave;le phare. Le Beem On passe de 460 &agrave; 500&nbsp;Wc tout en baissant de 170&nbsp;&euro; (429&nbsp;&euro; vs 599&nbsp;&euro;). Le ratio &euro;/Wc tombe &agrave; 0,86&nbsp;&euro;, un record sur le segment premium.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Le kit reste fid&egrave;le &agrave; la formule : un panneau bifacial TOPCon, un micro-onduleur int&eacute;gr&eacute;, un Smart Plug (prise connect&eacute;e Wi-Fi, qui remplace l&apos;ancienne Beembox) pour le suivi via app, et une installation en quelques minutes. Branchez sur une prise, l&apos;app d&eacute;tecte la production, c&apos;est parti.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: '500 Wc', l: 'Puissance' },
                  { v: '429 €', l: 'Prix' },
                  { v: '25 ans*', l: 'Garantie annoncée' },
                  { v: '0,86 €', l: 'Prix par Wc' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-cream rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-amber-dark">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone">* 25 ans annonc&eacute;s sur la fiche produit&nbsp;; les CGV de Beem pr&eacute;voient 3 ans par d&eacute;faut, 10 ans sur l&apos;onduleur. Voir notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque Beem</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Fiche technique</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      ['Puissance', '500 Wc bifacial (+5% face arrière)'],
                      ['Technologie', 'Monocristallin TOPCon bifacial, 108 demi-cellules, double verre'],
                      ['Micro-onduleur', '500 W sortie, rendement > 96,5 %, MPPT > 99,8 %'],
                      ['Dimensions', '1 962 x 1 134 x 30 mm'],
                      ['Poids', '27,4 kg'],
                      ['Garantie', '25 ans annoncés sur la fiche (CGV : 3 ans par défaut, 10 ans onduleur) ; panneau : 80 % de la puissance après 25 ans'],
                      ['Certifications', 'CE, EN 61215, EN 61730'],
                      ['Suivi', 'Smart Plug Wi-Fi 2,4 GHz + app Beem (inclus)'],
                      ['Câble', '5 m fourni'],
                      ['Installation', 'Sol, mur ou toit plat (support 4 positions)'],
                      ['Extensible', 'Jusqu\'à 4 stations (2 000 Wc)'],
                    ].map(([label, value], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3 font-semibold text-charcoal whitespace-nowrap">{label}</td>
                        <td className="py-2 px-3 text-charcoal-light">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime</h2>
              <div className="space-y-3">
                {[
                  { t: 'Le prix le plus bas du segment premium : 0,86€/Wc', d: 'À 429€ pour 500 Wc, le Beem On pulvérise la concurrence. Le Sunology PLAY est à 1,16 €/Wc (599 € pour 515 W), le Sunethic F500 à 1,38 €/Wc (690 €). C\'est 26 à 38 % moins cher par watt.' },
                  { t: `ROI de ${ROI} ans`, d: `Grâce au prix agressif, le retour sur investissement tombe sous les 5 ans (Lyon, sud). C\'est le kit premium disponible le plus vite rentabilisé selon notre méthode. Sur 25 ans : ~${fr(TOTAL25)} € d\'économies.` },
                  { t: 'Paiement en 10x sans frais', d: 'Soit ~43€/mois pendant 10 mois. C\'est plus accessible que jamais. Dès le premier mois, le kit produit plus que la mensualité.' },
                  { t: 'Option Beem ZEN', d: 'Pour 49€ de plus, Beem gère les démarches administratives : déclaration CACSI Enedis, convention d\'autoconsommation. Utile si l\'administratif vous freine (sinon, notre guide de la déclaration CACSI explique comment le faire vous-même gratuitement).' },
                  { t: 'App Beem et suivi temps réel', d: 'Le Smart Plug (inclus) connecte le kit à l\'app Beem : production en direct, historique, économies cumulées, conseils personnalisés. L\'interface est claire et bien conçue.' },
                  { t: 'Livrable en quelques jours chez Leroy Merlin', d: 'Au même prix (429 €), Leroy Merlin vend et expédie le kit lui-même, avec une livraison annoncée en 3 jours ouvrés au 1er décembre 2026, quand Beem le vend en précommande. L\'enseigne devient votre interlocuteur pour la garantie légale de conformité (2 ans), un vrai plus vu la situation de Beem.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName="Beem On 500 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" label="Vérifier le stock" variant="secondary" position="after-pros" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime moins</h2>
              <div className="space-y-3">
                {[
                  { t: 'Un Smart Plug à brancher pour le suivi', d: 'Beem a remplacé la Beembox par un Smart Plug, une prise connectée Wi-Fi (2,4 GHz) placée entre le câble du kit et la prise murale. Plus besoin de le relier à la box internet, mais c\'est un appareil de plus, qui doit capter le Wi-Fi (portée annoncée : environ 10 m à travers un mur). Chez Sunology, le Wi-Fi est intégré au micro-onduleur.' },
                  { t: 'Panneau imposant : 1,96 m de haut', d: 'Avec ses 1 962 x 1 134 mm, c\'est le plus grand panneau mono du marché (le Sunology PLAY 515 Wc fait 1 800 x 1 134 mm). Sur un petit balcon, ça peut poser problème.' },
                  { t: 'Pas de solution batterie abordable', d: `Beem propose la Beem Battery, mais à partir de 5 390€ seule (6,6 kWh) et avec pose par un électricien, pas en plug-and-play. Associée à ce panneau de 500 Wc, elle n'est jamais rentable (voir notre avis dédié). Sunology a le PLAY MAX à ${priceLabel('sunology-play-max')} (station + batterie VAULT 700 Wh), et Zendure le SolarFlow 800 Pro 2 (599 €, batterie 1 920 Wh intégrée, sans panneaux ; le 800 Plus est épuisé chez Zendure, constaté le 23/11/2026). Si le stockage vous intéresse, regardez plutôt de ce côté.` },
                  { t: 'SAV et délai de livraison à surveiller', d: 'Le tribunal de commerce de Nantes a placé Beem Energy en procédure de sauvegarde le 26 novembre 2025, après une chute de 42% du marché résidentiel du solaire (étude Enedis), avec un an pour redresser la barre (échéance autour de novembre 2026). Nous n\'avons trouvé aucune annonce de liquidation ni de plan de sauvegarde arrêté (recherche du 12 octobre 2026), mais la fiche produit affiche « Précommande - Expédition à partir de janvier 2027 » au 1er décembre 2026 (la date était « décembre 2026 » un mois plus tôt). La garantie 25 ans ne vaut que si l\'entreprise est toujours là pour l\'honorer.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-amber">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName="Beem On 500 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" label="Vérifier le délai livraison" variant="secondary" position="after-cons" />

            <section id="leroy-merlin" className="scroll-mt-24">
              <h2 className="text-2xl font-extrabold mb-4">Beem On 500&nbsp;W chez Leroy Merlin&nbsp;: prix, stock et diff&eacute;rence avec le site Beem</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le prix est le m&ecirc;me. Ce qui change, c&apos;est le d&eacute;lai, les frais de livraison et surtout <strong>qui vous doit le SAV</strong>. Relev&eacute; du 1er d&eacute;cembre 2026 sur leroymerlin.fr et beemenergy.fr&nbsp;:</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-2 px-3 font-bold">Revendeur</th>
                      <th className="text-left py-2 px-3 font-bold">Prix TTC</th>
                      <th className="text-left py-2 px-3 font-bold">Disponibilit&eacute;</th>
                      <th className="text-left py-2 px-3 font-bold">&Agrave; savoir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Beem Energy (beemenergy.fr)', '429 €', 'Précommande, expédition à partir de janvier 2027', 'Livraison gratuite, paiement 4x/10x sans frais, option Beem ZEN (49 €)'],
                      ['Leroy Merlin (réf. 96375487)', '429 €', 'Livraison à domicile en 3 jours ouvrés (dès 29,90 €) ; stock magasin non consulté', 'Vendu et expédié par Leroy Merlin, dont 1,20 € d\'éco-participation ; retour gratuit en magasin 6 mois'],
                      ['Boulanger (réf. 1219705)', '429 €*', 'Indisponible au 12/10/2026 (non revérifié)', 'Vendu et expédié par Boulanger, garantie légale 2 ans'],
                      ['Castorama', '—', 'Non référencé au 12/10/2026', 'Aucun kit Beem trouvé sur castorama.fr (non revérifié)'],
                    ].map(([shop, price, stock, note], i) => (
                      <tr key={i} className={i === 0 ? 'bg-green-pale/30 font-semibold' : i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3">{shop}</td>
                        <td className="py-2 px-3 font-mono">{price}</td>
                        <td className="py-2 px-3">{stock}</td>
                        <td className="py-2 px-3 text-xs">{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-2 italic">* Prix relev&eacute; le 12/10/2026. La fiche Leroy Merlin a chang&eacute; d&apos;adresse (m&ecirc;me r&eacute;f&eacute;rence 96375487, intitul&eacute;e &laquo;&nbsp;Kit panneau solaire plug&amp;play 500 Wc BEEM Verre&nbsp;&raquo;)&nbsp;; une recherche &laquo;&nbsp;beem 500&nbsp;&raquo; sur leroymerlin.fr ne renvoie que ce produit, l&apos;&laquo;&nbsp;Extension&nbsp;&raquo; (r&eacute;f. 96375488) n&apos;y appara&icirc;t plus.</p>
              <h3 className="text-lg font-bold mt-6 mb-3">Ce qui est inclus, et ce que la fiche Leroy Merlin ne dit pas</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">Sur beemenergy.fr, le Beem On 500&nbsp;W &laquo;&nbsp;principal&nbsp;&raquo; comprend la station (panneau, micro-onduleur, support 4 positions), le <strong>Smart Plug</strong> (prise connect&eacute;e Wi-Fi pour le suivi), un c&acirc;ble de 5&nbsp;m et l&apos;acc&egrave;s &agrave; l&apos;application. La fiche Leroy Merlin, elle, d&eacute;crit une station 500&nbsp;Wc bifaciale &laquo;&nbsp;garantie constructeur de 25 ans&nbsp;&raquo;, avec un logo de disponibilit&eacute; des pi&egrave;ces d&eacute;tach&eacute;es sur 25 ans, mais <strong>ne d&eacute;taille pas le contenu du colis</strong> (pas de mention du Smart Plug ni de la longueur du c&acirc;ble). Le carton annonc&eacute; p&egrave;se 46&nbsp;kg (200 x 120 x 20&nbsp;cm). Avant de commander, posez la question via la rubrique questions de la fiche ou en magasin.</p>
              <h3 className="text-lg font-bold mt-6 mb-3">Leroy Merlin&nbsp;: le bon plan&nbsp;?</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">Pas pour le prix, identique (et la livraison y est payante). Mais pour le d&eacute;lai et la s&eacute;curit&eacute;&nbsp;: la <strong>garantie l&eacute;gale de conformit&eacute; (2 ans) est due par le vendeur</strong>. Si vous achetez chez Leroy Merlin ou Boulanger, c&apos;est l&apos;enseigne qui doit r&eacute;parer, remplacer ou rembourser un kit d&eacute;fectueux pendant 2 ans, m&ecirc;me si Beem Energy ne sortait pas de sa proc&eacute;dure de sauvegarde. Au-del&agrave;, la garantie commerciale de 25 ans reste celle du fabricant, quel que soit le revendeur.</p>
              <div className="space-y-3">
                {[
                  { t: 'Acheter chez Leroy Merlin si…', d: 'vous voulez le kit rapidement (livraison annoncée en 3 jours ouvrés, ou retrait en magasin), un interlocuteur solide pour les 2 premières années et un retour possible en magasin (6 mois selon la politique affichée par l\'enseigne). Faites confirmer que le Smart Plug de suivi est bien dans le colis.' },
                  { t: 'Acheter sur le site Beem si…', d: 'vous pouvez attendre, voulez la livraison gratuite, payer en 4x ou 10x sans frais, ou ajouter Beem ZEN (l’offre DUO a été retirée du site le 1er décembre 2026 : pour 1 000 Wc, commandez deux stations). Contrepartie : la précommande, avec une expédition annoncée à partir de janvier 2027.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-green">
                    <h4 className="font-bold text-sm mb-1">{p.t}</h4>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <a href="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex text-sm">Voir sur beemenergy.fr &rarr;</a>
                <a href="https://www.leroymerlin.fr/produits/kit-panneau-solaire-plug-play-500-wc-beem-verre-96375487.html" target="_blank" rel="noopener" className="btn-secondary inline-flex text-sm">Voir chez Leroy Merlin &rarr;</a>
                <a href="https://www.boulanger.com/ref/1219705" target="_blank" rel="sponsored noopener" className="btn-secondary inline-flex text-sm">Voir chez Boulanger &rarr;</a>
              </div>
              <p className="text-xs text-stone mt-3 italic">Dans tous les cas, achat en ligne = 14 jours de r&eacute;tractation (Code de la consommation). Avant de commander, passez par notre <Link href="/guide/panneau-solaire-balcon-debutant#checklist" className="text-green hover:underline">checklist avant achat</Link>. L&apos;ancien Beem On 460&nbsp;W est encore list&eacute; chez certains revendeurs&nbsp;: v&eacute;rifiez la puissance sur la fiche.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Avis n&eacute;gatifs sur Beem Energy&nbsp;: ce qui revient vraiment</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">On a cherch&eacute; les critiques r&eacute;currentes plut&ocirc;t que les anecdotes. Elles visent davantage l&apos;entreprise que le panneau lui-m&ecirc;me&nbsp;:</p>
              <ul className="space-y-2 text-sm text-charcoal-light mb-4">
                <li><strong>Le d&eacute;lai de livraison.</strong> Pr&eacute;commande avec exp&eacute;dition &agrave; partir de janvier 2027 sur le site Beem (la date a d&eacute;j&agrave; gliss&eacute; d&apos;un mois). Leroy Merlin, qui a son propre stock, livre en quelques jours.</li>
                <li><strong>La p&eacute;rennit&eacute; du SAV.</strong> Proc&eacute;dure de sauvegarde ouverte fin novembre 2025 &agrave; Nantes, avec environ un an pour pr&eacute;senter un plan. Une garantie de 25 ans engage une entreprise qui doit exister dans 25 ans.</li>
                <li><strong>Le suivi client.</strong> Sur &Agrave;monAvis (48 avis, 94&nbsp;% de recommandation), les critiques portent sur des d&eacute;tails de prise de rendez-vous et sur la n&eacute;cessit&eacute; d&apos;insister aupr&egrave;s du SAV pour faire jouer la garantie. Volume faible&nbsp;: &agrave; prendre comme un signal, pas comme une tendance.</li>
                <li><strong>Le produit.</strong> Smart Plug &agrave; brancher pour le suivi, panneau de 1,96&nbsp;m difficile &agrave; caser sur un petit balcon, pas de batterie abordable dans la gamme.</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed">Nous n&apos;avons pas pu consulter la page Trustpilot de Beem (acc&egrave;s bloqu&eacute;)&nbsp;: nous ne citons donc pas de note globale. Pour d&eacute;m&ecirc;ler les vraies arnaques des simples d&eacute;ceptions, voir notre analyse <Link href="/blog/kit-solaire-plug-and-play-arnaque" className="text-green hover:underline">kit solaire plug and play&nbsp;: arnaque ou pas&nbsp;?</Link></p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Beem On 500 Wc vs la concurrence</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-2 px-3 font-bold">Kit</th>
                      <th className="text-left py-2 px-3 font-bold">Puissance</th>
                      <th className="text-left py-2 px-3 font-bold">Prix</th>
                      <th className="text-left py-2 px-3 font-bold">&euro;/Wc</th>
                      <th className="text-left py-2 px-3 font-bold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Beem On 500 Wc', '500 Wc', '429 €', '0,86 €', '8.5/10', true],
                      ['Sunology PLAY (ex-PLAY 2)', '515 W', '599 €', '1,16 €', '8.5/10', false],
                      ['Sunethic F500', '500 Wc', '690 €', '1,38 €', '7.5/10', false],
                      ['EcoFlow PowerStream (arr\u00eat\u00e9)', '400 Wc', 'Arr\u00eat\u00e9', '\u2014', '8/10', false],
                      ['Beem Kit 300W (en rupture)', '300 Wc', '199 €', '0,66 €', '7.5/10', false],
                      ['Beem On 460W (plus au catalogue)', '460 Wc', 'Arr\u00eat\u00e9', '\u2014', '8/10', false],
                    ].map(([name, power, price, ratio, score, highlight], i) => (
                      <tr key={i} className={highlight ? 'bg-green-pale/30 font-semibold' : i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3">{name as string}</td>
                        <td className="py-2 px-3">{power as string}</td>
                        <td className="py-2 px-3">{price as string}</td>
                        <td className="py-2 px-3">{ratio as string}</td>
                        <td className="py-2 px-3">{score as string}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-2 italic">Prix Beem, Sunology PLAY et Sunethic v&eacute;rifi&eacute;s le 01/12/2026 sur les sites des fabricants. Peuvent varier selon les promotions.</p>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Pas s&ucirc;r que ce kit soit fait pour vous ?</p>
              <p className="text-xs text-charcoal-light mb-3">Calculez votre ROI personnalis&eacute; selon votre d&eacute;partement et exposition.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI avec le Beem On 500 Wc &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Rentabilit&eacute; et production</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Avec 500&nbsp;Wc et un prix de 429&nbsp;&euro;, le Beem On offre le meilleur retour sur investissement du march&eacute; premium. Voici les chiffres (m&eacute;thodologie standard : Lyon, sud, PR 0,85, autoconsommation 85%).</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: `${fr(PRODUCTION)} kWh`, l: 'Production/an' },
                  { v: `${SAVINGS} €`, l: 'Économies 1re année' },
                  { v: `${ROI} ans`, l: 'ROI' },
                  { v: `${fr(TOTAL25)} €`, l: 'Gains sur 25 ans' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-green-pale/30 rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-green">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">En r&eacute;gion m&eacute;diterran&eacute;enne (Marseille, Montpellier), la production grimpe &agrave; ~590&nbsp;kWh/an, soit environ 100&nbsp;&euro; d&apos;&eacute;conomies la premi&egrave;re ann&eacute;e et un ROI de 4,1&nbsp;ans. Dans le Nord, comptez ~400&nbsp;kWh/an, ~68&nbsp;&euro;/an et un ROI de 5,9&nbsp;ans. Pour votre adresse et votre orientation exactes, passez par le <Link href="/calculateur" className="text-green hover:underline">calculateur</Link>.</p>
              <p className="text-charcoal-light leading-relaxed">En comparaison, l&apos;ancien <Link href="/avis/beem-on-460w" className="text-green hover:underline">Beem On 460W</Link>, vendu &agrave; l&apos;&eacute;poque 599&nbsp;&euro; en station autonome, aurait un ROI de 6,9 ans avec la m&ecirc;me m&eacute;thode. Le gain est spectaculaire : +40&nbsp;Wc de puissance ET &minus;170&nbsp;&euro; sur le prix. Le 460W n&apos;est plus au catalogue Beem (son ancienne fiche renvoie vers le 500&nbsp;Wc, v&eacute;rifi&eacute; le 5 novembre 2026). L&apos;entr&eacute;e de gamme de la marque, le <Link href="/avis/beem-kit-300w" className="text-green hover:underline">Beem Kit 300W</Link>, est en rupture de stock.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">&Agrave; &eacute;viter si&hellip;</h2>
              <div className="space-y-2">
                {[
                  'Votre balcon fait moins de 2 m de haut (panneau de 1,96 m)',
                  'Vous voulez une solution avec batterie abordable (regardez Sunology PLAY MAX)',
                  'Vous êtes inquiet sur le SAV long terme (procédure de sauvegarde en cours)',
                  'Vous êtes absent toute la journée sans possibilité de décaler vos usages',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-charcoal-light">
                    <span className="text-amber-dark font-bold">&#10007;</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On 500 Wc est le kit premium le plus rentable que nous ayons analys&eacute; en 2026, &agrave; condition d&apos;accepter la pr&eacute;commande. &Agrave; 429&nbsp;&euro; pour 500&nbsp;Wc, le ratio de 0,86&nbsp;&euro;/Wc est imbattable. Le ROI de {ROI}&nbsp;ans est le plus court des kits premium que nous avons analys&eacute;s.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Il perd face au <Link href="/avis/sunology-play-2" className="text-green hover:underline">Sunology PLAY2</Link> sur le WiFi natif (pas de bo&icirc;tier suppl&eacute;mentaire), l&apos;&eacute;cosyst&egrave;me batterie et la technologie Back Contact (panneau plus compact). Mais &agrave; 170&nbsp;&euro; de moins pour une puissance proche (429&nbsp;&euro; pour 500&nbsp;Wc contre 599&nbsp;&euro; pour 515&nbsp;W), c&apos;est difficile de ne pas recommander le Beem On. Le d&eacute;tail crit&egrave;re par crit&egrave;re est dans notre <Link href="/comparatif/sunology-vs-beem" className="text-green hover:underline">comparatif PLAY vs Beem On 500W</Link>.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Les deux vrais b&eacute;mols&nbsp;: la situation financi&egrave;re de Beem Energy (proc&eacute;dure de sauvegarde) et la pr&eacute;commande jusqu&apos;en janvier 2027 sur le site Beem. La garantie 25 ans ne vaut que si l&apos;entreprise est l&agrave; pour l&apos;honorer&nbsp;: l&apos;achat chez Leroy Merlin, qui livre en quelques jours, s&eacute;curise au moins les 2 premi&egrave;res ann&eacute;es.</p>
              <p className="text-charcoal-light leading-relaxed"><strong>Note finale : <span className="text-amber-dark text-xl font-extrabold">8.5/10</span></strong></p>
              <a href="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex mt-4">Voir le Beem On 500 Wc &rarr;</a>
            </section>

            <AffiliateCTA productName="Beem On 500 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge" label="Voir l'offre actuelle sur Beem" variant="box" position="footer-box" price="429 €" />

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
                <Link href="/comparatif/kit-solaire-leroy-merlin-ikea-vs-specialiste" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Leroy Merlin, IKEA ou marque sp&eacute;cialis&eacute;e&nbsp;: lequel choisir&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pourquoi l&apos;achat direct reste le choix par d&eacute;faut pour un balcon</p>
                </Link>
                <Link href="/avis/beem-on-duo-1000w" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem On Duo 1000W</h3>
                  <p className="text-xs text-charcoal-light mt-1">Offre retir&eacute;e le 1er d&eacute;cembre 2026&nbsp;: deux stations solo au m&ecirc;me prix, deux prises &agrave; pr&eacute;voir</p>
                </Link>
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem : le match 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Comparatif complet des 3 syst&egrave;mes &mdash; avec le tableau prix/Wc mis &agrave; jour juin 2026</p>
                </Link>
                <Link href="/avis/sunology-play-2" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Sunology PLAY 2</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le concurrent direct &agrave; 599&nbsp;&euro; (515 W)</p>
                </Link>
                <Link href="/avis/beem-battery" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem Battery</h3>
                  <p className="text-xs text-charcoal-light mt-1">La batterie domestique de Beem&nbsp;: pourquoi elle n&apos;est pas faite pour ce kit</p>
                </Link>
                <Link href="/comparatif/sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">PLAY 2 vs Beem On 500 Wc : le match juillet 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">12 crit&egrave;res, ROI compar&eacute; &mdash; le comparatif le plus r&eacute;cent</p>
                </Link>
                <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;claration CACSI Enedis : le guide</h3>
                  <p className="text-xs text-charcoal-light mt-1">La d&eacute;marche que Beem ZEN facture 49&nbsp;&euro;, &agrave; faire vous-m&ecirc;me gratuitement</p>
                </Link>
                <Link href="/comparatif/300w-vs-400w-vs-500w-puissance" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">300W vs 400W vs 500W</h3>
                  <p className="text-xs text-charcoal-light mt-1">Quelle puissance choisir pour votre balcon</p>
                </Link>
                <Link href="/guide/panneau-solaire-balcon-debutant" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Guide complet d&eacute;butants (mis &agrave; jour ao&ucirc;t 2026)</h3>
                  <p className="text-xs text-charcoal-light mt-1">Fonctionnement, prix, r&egrave;glementation, choix du kit &mdash; tout ce qu&apos;il faut savoir avant d&apos;acheter</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2"><strong>M&eacute;thodologie ROI :</strong> ROI calcul&eacute; avec tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85%, Performance Ratio 0,85, Lyon sud. &Eacute;conomies&nbsp;: {SAVINGS}&nbsp;&euro; la premi&egrave;re ann&eacute;e, ROI {ROI}&nbsp;ans, ~{fr(TOTAL25)}&nbsp;&euro; sur 25&nbsp;ans. Prix et disponibilit&eacute; v&eacute;rifi&eacute;s sur beemenergy.fr et leroymerlin.fr le 1er d&eacute;cembre 2026.</p>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence :</strong> avis ind&eacute;pendant. Les liens vers Beem Energy sont des liens affili&eacute;s. <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
