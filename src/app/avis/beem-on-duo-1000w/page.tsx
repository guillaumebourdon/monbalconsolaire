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

const SOLO = PRODUCTS['beem-on-500w'];
const LEROY_MERLIN_URL = 'https://www.leroymerlin.fr/produits/kit-panneau-solaire-plug-play-500-wc-beem-verre-96375487.html';

// Chiffres calculés au build (pricing.ts + products.ts) : Lyon, sud, autoconsommation 85 %.
const KIT = PRODUCTS['beem-on-duo-1000w'];
const INPUT = { kitPriceEur: KIT.priceEur, kitPowerWc: KIT.powerWc };
const PRODUCTION = calculateProductionKwh(INPUT);
const SAVINGS = Math.round(calculateFirstYearSavings(INPUT));
const ROI = calculateROIYears(INPUT).toLocaleString('fr-FR');
const TOTAL25 = Math.round(calculateTotalSavings25Years(INPUT) / 10) * 10;
const fr = (n: number) => n.toLocaleString('fr-FR');

export const metadata: Metadata = withCanonicalOg({
  title: 'Beem On Duo 1000W avis : offre retirée, que faire ?',
  description: 'Beem a retiré le Duo 1000W de son site le 1er décembre 2026. Pour 1 000 Wc : deux Beem On 500 Wc (2 × 429 €). ROI, deux prises, verdict.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/beem-on-duo-1000w',
  },
});

const faqData = [
  { question: 'Peut-on encore acheter le Beem On Duo 1000W ?', answer: `Non. Au 1er décembre 2026, la fiche du Duo a disparu du catalogue beemenergy.fr (son adresse renvoie une erreur 404). Pour 1 000 Wc, il faut acheter deux Beem On 500 Wc (2 × ${SOLO.priceEur} € = ${SOLO.priceEur * 2} €, le même prix que le Duo) : sur le site Beem (précommande, ${SOLO.availabilityNote}) ou chez Leroy Merlin, qui le livre en 3 jours ouvrés au même prix.` },
  { question: 'Le Beem On Duo était-il moins cher que 2 Beem On 500 Wc séparés ?', answer: 'Non, c\'était exactement le même prix : 858 € pour le Duo contre 2 × 429 € = 858 € pour deux stations solo. Le Duo n\'apportait aucune remise sur le volume ; son seul intérêt était de commander les deux stations en une fois. Son retrait ne coûte donc rien à l\'acheteur.' },
  { question: 'Peut-on brancher le Beem On Duo sur une seule prise ?', answer: 'Non, ce n\'est pas prévu : chaque station Beem On a son propre micro-onduleur (550 W en sortie) et son propre câble, donc sa propre prise. Avec les deux stations sur le même circuit, vous dépassez le repère de 900 W par circuit (16 A, différentiel 30 mA) recommandé par les fabricants et l\'UFC-Que Choisir — ce n\'est pas une limite légale, mais notre guide réglementation recommande un circuit dédié au-delà. Idéalement, branchez chaque station sur un circuit électrique distinct.' },
  { question: 'Quel délai pour deux Beem On 500 Wc ?', answer: `Sur beemenergy.fr, la fiche du Beem On 500 Wc affiche « Précommande - Expédition à partir de janvier 2027 » (vérifié le 1er décembre 2026). Chez Leroy Merlin, le même kit est vendu ${SOLO.priceEur} € avec une livraison à domicile annoncée en 3 jours ouvrés (payante, à partir de 29,90 €). Vérifiez qu'il en reste deux avant de commander.` },
  { question: 'Deux Beem On 500 Wc valent-ils l\'ancien Duo ?', answer: 'Oui : même matériel (deux stations avec chacune son panneau et son micro-onduleur) et même prix. Acheter les stations séparément permet en plus d\'étaler l\'achat, ou de commencer par une seule station et d\'ajouter la seconde plus tard.' },
  { question: 'Le Beem On Duo est-il rentable ?', answer: `Oui, avec un ROI d'environ ${ROI} ans (méthode standard : Lyon, exposition sud, autoconsommation 85 %), identique à la version solo puisque le ratio prix/puissance ne change pas (0,86 €/Wc dans les deux cas). Sur 25 ans, comptez environ ${fr(TOTAL25)} € d'économies cumulées.` },
  { question: 'Peut-on installer plus de deux stations Beem On ?', answer: 'Techniquement oui, en ajoutant des stations Beem On 500 Wc, toujours au même ratio de 0,86 €/Wc. Nous n\'avons pas revérifié le 1er décembre 2026 si les packs Beem On MAX (4 ou 6 stations) sont encore au catalogue. Au-delà de 2 stations, le nombre de circuits électriques dédiés à prévoir augmente : parlez-en à un électricien.' },
];

export default function BeemOnDuo1000WAvisPage() {
  return (
    <>
      <SchemaArticle title="Beem On Duo 1000 Wc avis : offre retirée, deux stations à acheter séparément" description="Avis sur le Beem On Duo 1000 Wc, retiré du site Beem le 1er décembre 2026, et comment obtenir 1 000 Wc avec deux Beem On 500 Wc." url="https://monbalconsolaire.fr/avis/beem-on-duo-1000w" datePublished="2026-12-01" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaProduct name="Beem On Duo 1000 Wc" brand="Beem Energy" description="Kit solaire plug-and-play 1 000 Wc (2 stations Beem On 500 Wc bifacial TOPCon), 2 micro-onduleurs 550 W, suivi via app Beem." price={KIT.priceEur} availability={SCHEMA_AVAILABILITY[KIT.availability]} ratingValue={8} url="https://monbalconsolaire.fr/avis/beem-on-duo-1000w" />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On Duo 1000 Wc' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On Duo 1000 Wc' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis &middot; Analyse</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Beem On Duo 1000W avis&nbsp;: offre retir&eacute;e, prix, ROI et pourquoi il faut deux prises</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">858&nbsp;&euro; pour deux stations Beem On 500&nbsp;Wc, soit 1&nbsp;000&nbsp;Wc au total&nbsp;: le Beem On Duo regroupait en une commande ce que l&apos;on peut acheter en deux fois, au m&ecirc;me prix exact. Beem l&apos;a retir&eacute; de son site&nbsp;; l&apos;analyse reste valable pour deux stations solo, avec la m&ecirc;me contrainte&nbsp;: chaque station demande sa propre prise.</p>
            <p className="text-sm text-charcoal-light mt-3">Voir aussi notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque Beem Energy</Link>&nbsp;: proc&eacute;dure de sauvegarde, SAV, garantie et avis clients.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>1er d&eacute;cembre 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>9 min de lecture</span></div>
          </div>

          <div className="card border-l-4 border-l-amber bg-amber-pale/10 mb-8">
            <p className="text-sm font-bold mb-2">Offre retir&eacute;e par Beem</p>
            <p className="text-sm text-charcoal-light leading-relaxed">Beem a retir&eacute; l&apos;offre Duo de son site le 1er d&eacute;cembre 2026&nbsp;: pour 1&nbsp;000&nbsp;Wc, il faut acheter deux Beem On 500&nbsp;Wc (2&nbsp;&times;&nbsp;{SOLO.priceEur}&nbsp;&euro;), sur le site Beem (pr&eacute;commande, {SOLO.availabilityNote}) ou chez Leroy Merlin, qui annonce une livraison en 3 jours ouvr&eacute;s au m&ecirc;me prix.</p>
            <div className="flex flex-wrap gap-3 mt-4">
              <Link href="/avis/beem-on-500w" className="btn-primary inline-flex text-sm">Voir le successeur&nbsp;: Beem On 500 Wc &rarr;</Link>
              <a href={LEROY_MERLIN_URL} target="_blank" rel="noopener" className="btn-secondary inline-flex text-sm">Voir chez Leroy Merlin &rarr;</a>
            </div>
          </div>

          <ProductHero
            brand="Beem Energy"
            name="Beem On Duo 1000 Wc (offre retirée)"
            trackingName="Beem On 500 Wc"
            power="1 000 Wc"
            price="Retiré"
            score="8/10"
            tagline={`Retiré du site Beem le 1er décembre 2026. Même résultat avec 2 Beem On 500 Wc (2 × ${SOLO.priceEur} €), ROI en ${ROI} ans.`}
            affiliateUrl={SOLO.url}
            affiliateLabel="Voir le successeur : Beem On 500 Wc"
            accentColor="amber"
          />
          <p className="text-xs text-stone mt-2 italic">Dernier prix du Duo&nbsp;: 858&nbsp;&euro; (2&nbsp;&times;&nbsp;429&nbsp;&euro;). Catalogue beemenergy.fr consult&eacute; le 1er d&eacute;cembre 2026&nbsp;: la fiche du Duo n&apos;y figure plus (erreur 404)&nbsp;; le Beem On 500&nbsp;Wc solo est affich&eacute; {SOLO.priceEur}&nbsp;&euro;, &laquo;&nbsp;Pr&eacute;commande - Exp&eacute;dition &agrave; partir de janvier 2027&nbsp;&raquo;. Le bouton ci-dessus m&egrave;ne &agrave; la fiche du Beem On 500&nbsp;Wc.</p>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pr&eacute;sentation du Beem On Duo 1000 Wc</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On Duo n&apos;&eacute;tait pas un produit &agrave; part&nbsp;: c&apos;&eacute;tait un pack regroupant <strong>deux stations Beem On 500&nbsp;Wc</strong>, chacune avec son propre panneau bifacial TOPCon et son propre micro-onduleur 550&nbsp;W. C&apos;est la m&ecirc;me formule que notre <Link href="/avis/beem-on-500w" className="text-green hover:underline">avis du Beem On 500&nbsp;Wc solo</Link>, doubl&eacute;e.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">L&apos;int&eacute;r&ecirc;t n&apos;est pas tarifaire&nbsp;: &agrave; 858&nbsp;&euro;, c&apos;est exactement le prix de deux stations solo (429&nbsp;&euro; &times; 2). C&apos;est une question de commodit&eacute; de commande pour les balcons ou terrasses assez grands pour accueillir deux panneaux de 1,95&nbsp;m.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: '1 000 Wc', l: 'Puissance' },
                  { v: '858 €', l: 'Prix' },
                  { v: '25 ans*', l: 'Garantie annoncée' },
                  { v: '0,86 €', l: 'Prix par Wc' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-cream rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-amber-dark">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone">* 25 ans annonc&eacute;s sur la fiche produit&nbsp;; les CGV de Beem pr&eacute;voient 3 ans par d&eacute;faut, 10 ans sur l&apos;onduleur (panneaux&nbsp;: 90&nbsp;% de la puissance &agrave; 10 ans). Voir notre <Link href="/avis/beem" className="text-green hover:underline">avis sur la marque Beem</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Fiche technique</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      ['Puissance', '1 000 Wc (2 × 500 Wc bifacial, +5% face arrière)'],
                      ['Technologie', 'Monocristallin TOPCon, 120 demi-cellules par panneau'],
                      ['Micro-onduleurs', '2 × 550 W sortie, rendement 96%, MPPT 99,8%'],
                      ['Dimensions (par panneau)', '1 950 x 1 134 x 30 mm'],
                      ['Poids', '~27,6 kg par station, ~55 kg au total'],
                      ['Garantie', '25 ans annoncés sur la fiche ; CGV : 3 ans par défaut, 10 ans onduleur'],
                      ['Certifications', 'CE, EN 61215, EN 61730'],
                      ['Suivi', '2 Beembox + app Beem (inclus)'],
                      ['Installation', 'Sol, mur, garde-corps — 2 stations, 2 prises distinctes'],
                      ['Extensible', 'Jusqu\'à Beem On MAX (4 ou 6 stations)'],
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
                  { t: 'Même ratio imbattable que le solo : 0,86 €/Wc', d: 'Le Duo ne perd rien à la mise à l\'échelle : 858 € pour 1 000 Wc, exactement le même prix au watt que la station seule. Pas de surcoût caché sur le pack.' },
                  { t: `ROI de ${ROI} ans, identique au solo`, d: `Comme le prix et la puissance doublent dans les mêmes proportions, le retour sur investissement reste le même qu'avec une seule station : environ ${ROI} ans (Lyon, sud). Sur 25 ans : ~${fr(TOTAL25)} € d'économies cumulées.` },
                  { t: 'Une seule commande, une seule livraison (tant que le Duo existait)', d: 'Pratique si vous saviez déjà vouloir deux stations. Depuis le retrait du Duo, on commande deux stations solo : sur le site Beem, la livraison est gratuite, donc pas de frais de port en double.' },
                  { t: 'Paiement en 10x sans frais', d: 'Comme pour le solo, Beem propose le paiement fractionné sans frais, soit environ 86 €/mois pendant 10 mois pour les deux stations.' },
                  { t: 'Extensible jusqu\'au MAX', d: 'Si 1 000 Wc ne suffit pas, Beem propose la même formule en 4 stations (Beem On MAX, 2 000 Wc, 1 716 €) ou 6 stations (3 000 Wc, 2 574 €), toujours au même ratio €/Wc.' },
                  { t: 'App Beem et suivi temps réel pour chaque station', d: 'Chaque Beembox connecte sa station à l\'app Beem : production en direct, historique, économies cumulées. Vous suivez les deux panneaux séparément.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName="Beem On 500 Wc" merchantName="Beem Energy" affiliateUrl={SOLO.url} label="Voir le Beem On 500 Wc (×2 pour 1 000 Wc)" variant="secondary" position="after-pros" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime moins</h2>
              <div className="space-y-3">
                {[
                  { t: 'Aucune remise sur le volume', d: 'Le pack Duo est facturé exactement au même prix que deux stations solo achetées séparément (429 € × 2 = 858 €). Le nom « Duo » laisse penser à un tarif groupé : ce n\'est pas le cas.' },
                  { t: 'Deux prises nécessaires, idéalement deux circuits', d: 'Chaque station a son propre micro-onduleur de 550 W. Les deux ensemble sur un même circuit dépassent le repère de 900 W recommandé pour une prise 16 A (voir notre guide réglementation). Mieux vaut brancher les deux stations sur des circuits électriques distincts — une contrainte qu\'une station solo n\'a pas.' },
                  { t: 'Deux panneaux de 1,95 m à caser', d: 'Avec ses 1 950 x 1 134 mm par panneau, il faut deux emplacements de cette taille, sans ombre croisée entre les deux. Sur un balcon étroit, c\'est souvent impossible : le solo ou le Sunology GO (270 W, plus compact) sont alors plus réalistes.' },
                  { t: 'Pas de solution batterie abordable', d: `Comme pour le solo, la Beem Battery démarre à 5 390 € avec pose par électricien : hors budget et hors plug-and-play pour ce type de kit. Pour stocker à moindre coût, voir le Zendure SolarFlow 800 Pro 2 (${priceLabel('zendure-solarflow-800-pro-2')}, batterie 1 920 Wh intégrée, sans panneaux).` },
                  { t: 'Offre retirée, SAV et délai à surveiller', d: 'Beem a retiré le Duo de son site le 1er décembre 2026. Les deux stations solo sont en précommande chez Beem (expédition à partir de janvier 2027), livrées en 3 jours ouvrés chez Leroy Merlin. Et elles dépendent toutes deux du même fabricant en procédure de sauvegarde (voir plus bas).' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-amber">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Beem Energy en proc&eacute;dure de sauvegarde&nbsp;: ce qu&apos;il faut savoir</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le 26&nbsp;novembre 2025, le tribunal de commerce de Nantes a plac&eacute; Beem Energy en proc&eacute;dure de sauvegarde, apr&egrave;s une chute de 42&nbsp;% du march&eacute; r&eacute;sidentiel du solaire (&eacute;tude Enedis). La p&eacute;riode d&apos;observation, initialement d&apos;un an, a &eacute;t&eacute; prolong&eacute;e de 6&nbsp;mois &agrave; compter du 20&nbsp;mai 2026 (&eacute;ch&eacute;ance autour du 20&nbsp;novembre 2026), et le dossier a &eacute;t&eacute; transf&eacute;r&eacute; au tribunal de commerce de Saint-Nazaire par un arr&ecirc;t de la cour d&apos;appel de Rennes du 29&nbsp;mai 2026. Beem a par ailleurs s&eacute;curis&eacute; un nouveau financement auprès de ses investisseurs historiques (Alter Equity, 360&nbsp;Capital, BNP Paribas D&eacute;veloppement, Cathay Innovation), montant non communiqu&eacute;.</p>
              <p className="text-charcoal-light leading-relaxed">&Agrave; la date de publication de cet avis (1er&nbsp;d&eacute;cembre 2026), soit apr&egrave;s l&apos;&eacute;ch&eacute;ance annonc&eacute;e du 20&nbsp;novembre 2026, nous n&apos;avons trouv&eacute; aucune annonce publique r&eacute;cente&nbsp;: ni plan de sauvegarde arr&ecirc;t&eacute;, ni liquidation, ni confirmation que l&apos;entreprise est sortie de la p&eacute;riode d&apos;observation. Le site beemenergy.fr fonctionne et vend toujours le Beem On 500&nbsp;Wc, mais cela ne dit rien de l&apos;issue de la proc&eacute;dure&nbsp;: avant un achat pr&eacute;command&eacute;, v&eacute;rifiez le statut actuel au greffe du tribunal de commerce de Saint-Nazaire ou sur le BODACC.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Beem On Duo 1000 Wc vs la concurrence</h2>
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
                      ['Beem On Duo 1 000 Wc (retiré)', '1 000 Wc', '858 € (dernier prix)', '0,86 €', '8/10', true],
                      ['2 × Beem On 500 Wc', '1 000 Wc', `${SOLO.priceEur * 2} €`, '0,86 €', '8.5/10', false],
                      ['Beem On 500 Wc (solo)', '500 Wc', '429 €', '0,86 €', '8.5/10', false],
                      ['2 × Sunology PLAY', '1 030 W', '1 198 €', '1,16 €', '8.5/10', false],
                      ['2 × Sunethic F500', '1 000 Wc', '1 380 €', '1,38 €', '7.5/10', false],
                      ['Zendure SolarFlow 800 Pro 2 (pack 2 × 500 W)', '1 300 Wc + batterie', '959 €', '0,74 €*', '8.5/10', false],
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
              <p className="text-xs text-stone mt-2 italic">Prix Beem et Zendure v&eacute;rifi&eacute;s via <Link href="/avis/beem-on-500w" className="text-green hover:underline">src/data/products.ts</Link> (novembre-d&eacute;cembre 2026), Sunology et Sunethic calcul&eacute;s en doublant le prix unitaire relev&eacute; dans leurs avis respectifs. * Le pack Zendure inclut une batterie 1 920&nbsp;Wh, ce qui rend le &euro;/Wc non directement comparable (stockage en plus des panneaux).</p>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Pas s&ucirc;r que ce kit soit fait pour votre balcon ?</p>
              <p className="text-xs text-charcoal-light mb-3">Calculez votre ROI personnalis&eacute; selon votre d&eacute;partement et exposition.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI avec le Beem On Duo 1000 Wc &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Rentabilit&eacute; et production</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Avec 1&nbsp;000&nbsp;Wc et un prix de 858&nbsp;&euro; (ou deux stations solo au m&ecirc;me prix), le Beem On Duo garde le m&ecirc;me ratio de rentabilit&eacute; que la station solo. Voici les chiffres (m&eacute;thodologie standard&nbsp;: Lyon, sud, PR 0,85, autoconsommation 85%).</p>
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
              <p className="text-charcoal-light leading-relaxed">En r&eacute;gion m&eacute;diterran&eacute;enne (Marseille, Montpellier), la production grimpe &agrave; environ 1&nbsp;180&nbsp;kWh/an. Dans le Nord, comptez environ 800&nbsp;kWh/an. Pour votre adresse et votre orientation exactes, passez par le <Link href="/calculateur" className="text-green hover:underline">calculateur</Link>, qui recommande le nombre de stations adapt&eacute; &agrave; votre surface et &agrave; votre budget.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">&Agrave; &eacute;viter si&hellip;</h2>
              <div className="space-y-2">
                {[
                  'Votre balcon ne peut accueillir qu\'un seul panneau de 1,95 m de haut (prenez le solo)',
                  'Vous n\'avez accès qu\'à une seule prise ou un seul circuit disponible',
                  'Vous voulez un pack unique : il n\'existe plus, il faut commander deux stations solo',
                  'Vous voulez une solution avec batterie abordable (regardez Sunology PLAY MAX ou Zendure SolarFlow)',
                  'Vous êtes inquiet sur le SAV long terme (procédure de sauvegarde en cours chez Beem Energy)',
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
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On Duo, retir&eacute; du site Beem le 1er d&eacute;cembre 2026, n&apos;&eacute;tait ni un bon plan ni un mauvais plan par rapport au solo&nbsp;: c&apos;&eacute;tait exactement la m&ecirc;me &eacute;quation &eacute;conomique, doubl&eacute;e. &Agrave; 858&nbsp;&euro; pour 1&nbsp;000&nbsp;Wc, le ratio de 0,86&nbsp;&euro;/Wc reste le meilleur du march&eacute; premium, et le ROI de {ROI}&nbsp;ans est identique &agrave; celui de notre <Link href="/avis/beem-on-500w" className="text-green hover:underline">avis du Beem On 500&nbsp;Wc</Link>.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">La vraie question n&apos;est pas &laquo;&nbsp;Duo ou pas&nbsp;?&nbsp;&raquo; mais &laquo;&nbsp;ai-je la place et les prises pour deux stations&nbsp;?&nbsp;&raquo;. Si oui, commandez deux Beem On 500&nbsp;Wc&nbsp;: c&apos;est le m&ecirc;me prix que l&apos;ancien Duo. Si votre balcon ou vos circuits &eacute;lectriques ne permettent qu&apos;une station, achetez le solo et envisagez l&apos;extension plus tard.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Les deux vrais b&eacute;mols restent ceux du solo&nbsp;: la pr&eacute;commande jusqu&apos;en janvier 2027 sur le site Beem (Leroy Merlin livre en 3 jours ouvr&eacute;s au m&ecirc;me prix) et la situation financi&egrave;re de Beem Energy. Une garantie ne vaut que si l&apos;entreprise est l&agrave; pour l&apos;honorer.</p>
              <p className="text-charcoal-light leading-relaxed"><strong>Note finale : <span className="text-amber-dark text-xl font-extrabold">8/10</span></strong></p>
              <Link href="/avis/beem-on-500w" className="btn-primary inline-flex mt-4">Voir le successeur&nbsp;: Beem On 500 Wc &rarr;</Link>
            </section>

            <AffiliateCTA productName="Beem On 500 Wc" merchantName="Beem Energy" affiliateUrl={SOLO.url} label="Voir le Beem On 500 Wc sur Beem" variant="box" position="footer-box" price={`${SOLO.priceEur} € l'unité`} />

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
                <Link href="/avis/beem-on-500w" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem On 500 Wc (solo)</h3>
                  <p className="text-xs text-charcoal-light mt-1">La station seule, m&ecirc;me ratio &euro;/Wc, pour un balcon plus &eacute;troit</p>
                </Link>
                <Link href="/comparatif/300w-vs-400w-vs-500w-puissance" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">300W vs 400W vs 500W</h3>
                  <p className="text-xs text-charcoal-light mt-1">Quelle puissance choisir avant d&apos;envisager deux stations</p>
                </Link>
                <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">R&eacute;glementation&nbsp;: faut-il d&eacute;clarer&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le rep&egrave;re des 900&nbsp;W par circuit expliqu&eacute; en d&eacute;tail</p>
                </Link>
                <Link href="/avis/beem-battery" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem Battery</h3>
                  <p className="text-xs text-charcoal-light mt-1">La batterie domestique de Beem&nbsp;: pourquoi elle ne convient pas &agrave; ce kit</p>
                </Link>
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem : le match 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Comparatif complet des 3 marques</p>
                </Link>
                <Link href="/calculateur" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Calculateur de rentabilit&eacute;</h3>
                  <p className="text-xs text-charcoal-light mt-1">Combien de stations recommander selon votre surface et budget</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2"><strong>M&eacute;thodologie ROI :</strong> ROI calcul&eacute; avec tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85%, Performance Ratio 0,85, Lyon sud. &Eacute;conomies&nbsp;: {SAVINGS}&nbsp;&euro; la premi&egrave;re ann&eacute;e, ROI {ROI}&nbsp;ans, ~{fr(TOTAL25)}&nbsp;&euro; sur 25&nbsp;ans. Catalogue beemenergy.fr consult&eacute; le 1er d&eacute;cembre 2026&nbsp;: fiche du Duo retir&eacute;e (404), Beem On 500&nbsp;Wc solo &agrave; {SOLO.priceEur}&nbsp;&euro; en pr&eacute;commande&nbsp;; Leroy Merlin&nbsp;: {SOLO.priceEur}&nbsp;&euro;, livraison annonc&eacute;e en 3 jours ouvr&eacute;s.</p>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence :</strong> avis ind&eacute;pendant. Les liens vers Beem Energy sont des liens affili&eacute;s. <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
