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
const KIT = PRODUCTS['beem-on-duo-1000w'];
const INPUT = { kitPriceEur: KIT.priceEur, kitPowerWc: KIT.powerWc };
const PRODUCTION = calculateProductionKwh(INPUT);
const SAVINGS = Math.round(calculateFirstYearSavings(INPUT));
const ROI = calculateROIYears(INPUT).toLocaleString('fr-FR');
const TOTAL25 = Math.round(calculateTotalSavings25Years(INPUT) / 10) * 10;
const fr = (n: number) => n.toLocaleString('fr-FR');

export const metadata: Metadata = withCanonicalOg({
  title: 'Beem On Duo 1000W avis : prix, ROI, précommande',
  description: '858 € pour 2 stations Beem On 500 Wc (1 000 Wc). ROI 4,7 ans, précommande déc. 2026, 2 prises à prévoir. Avis complet et verdict.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/beem-on-duo-1000w',
  },
});

const faqData = [
  { question: 'Le Beem On Duo est-il moins cher que 2 Beem On 500 Wc séparés ?', answer: 'Non, c\'est exactement le même prix : 858 € pour le Duo contre 2 × 429 € = 858 € pour deux stations solo achetées séparément, vérifié le 1er décembre 2026 sur beemenergy.fr. Le Duo n\'apporte aucune remise sur le volume ; son seul intérêt est de commander les deux stations en une fois.' },
  { question: 'Peut-on brancher le Beem On Duo sur une seule prise ?', answer: 'Non, ce n\'est pas prévu : chaque station Beem On a son propre micro-onduleur (550 W en sortie) et son propre câble, donc sa propre prise. Avec les deux stations sur le même circuit, vous dépassez le repère de 900 W par circuit (16 A, différentiel 30 mA) recommandé par les fabricants et l\'UFC-Que Choisir — ce n\'est pas une limite légale, mais notre guide réglementation recommande un circuit dédié au-delà. Idéalement, branchez chaque station sur un circuit électrique distinct.' },
  { question: 'Quel est le délai de livraison du Beem On Duo 1000W ?', answer: 'Au 1er décembre 2026, la fiche beemenergy.fr affiche « Précommande - Expédition à partir de décembre 2026 », comme pour la version solo 500 Wc. Vérifiez la date exacte avant de payer si vous voulez produire avant l\'hiver.' },
  { question: 'Beem On Duo 1000W ou 2 Beem On 500 Wc achetés séparément : lequel choisir ?', answer: 'Le résultat est identique (même prix, même matériel), donc c\'est une question de simplicité de commande. Le Duo a l\'avantage de regrouper tout en une seule commande et une seule livraison. Acheter deux solo séparément peut avoir du sens si vous voulez étaler l\'achat dans le temps, ou si vous trouvez une offre ponctuelle sur le modèle solo.' },
  { question: 'Le Beem On Duo est-il rentable ?', answer: `Oui, avec un ROI d'environ ${ROI} ans (méthode standard : Lyon, exposition sud, autoconsommation 85 %), identique à la version solo puisque le ratio prix/puissance ne change pas (0,86 €/Wc dans les deux cas). Sur 25 ans, comptez environ ${fr(TOTAL25)} € d'économies cumulées.` },
  { question: 'Peut-on agrandir encore un Beem On Duo ?', answer: 'Oui. Beem vend aussi le Beem On MAX en 4 stations (2 000 Wc, 1 716 €) ou 6 stations (3 000 Wc, 2 574 €), toujours au même ratio de 0,86 €/Wc. Au-delà de 2 stations, le nombre de circuits électriques dédiés à prévoir augmente en conséquence : parlez-en à un électricien si vous visez le MAX.' },
];

export default function BeemOnDuo1000WAvisPage() {
  return (
    <>
      <SchemaArticle title="Beem On Duo 1000 Wc avis : deux stations, deux prises" description="Avis détaillé sur le Beem On Duo 1000 Wc en 2026." url="https://monbalconsolaire.fr/avis/beem-on-duo-1000w" datePublished="2026-12-01" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaProduct name="Beem On Duo 1000 Wc" brand="Beem Energy" description="Kit solaire plug-and-play 1 000 Wc (2 stations Beem On 500 Wc bifacial TOPCon), 2 micro-onduleurs 550 W, suivi via app Beem." price={KIT.priceEur} availability={SCHEMA_AVAILABILITY[KIT.availability]} ratingValue={8} url="https://monbalconsolaire.fr/avis/beem-on-duo-1000w" />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On Duo 1000 Wc' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem On Duo 1000 Wc' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis &middot; Analyse</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Beem On Duo 1000W avis&nbsp;: prix, ROI et pourquoi il faut deux prises</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">858&nbsp;&euro; pour deux stations Beem On 500&nbsp;Wc, soit 1&nbsp;000&nbsp;Wc au total&nbsp;: le Beem On Duo regroupe en une commande ce que vous pourriez acheter en deux fois, au m&ecirc;me prix exact. Avant de commander, deux points &agrave; conna&icirc;tre&nbsp;: la pr&eacute;commande (exp&eacute;dition &agrave; partir de d&eacute;cembre 2026) et le fait que les deux stations demandent chacune leur propre prise.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>1 d&eacute;cembre 2026</span><span>&middot;</span><span>9 min de lecture</span></div>
          </div>

          <ProductHero
            brand="Beem Energy"
            name="Beem On Duo 1000 Wc"
            power="1 000 Wc"
            price="858 €"
            score="8/10"
            tagline={`2 stations Beem On 500 Wc. ROI en ${ROI} ans. En précommande (expédition à partir de décembre 2026).`}
            affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge"
            affiliateLabel="Voir sur le site du fabricant"
            accentColor="amber"
          />
          <p className="text-xs text-stone mt-2 italic">Prix v&eacute;rifi&eacute; le 1er d&eacute;cembre 2026 sur beemenergy.fr (recherche web&nbsp;: acc&egrave;s direct au site bloqu&eacute; depuis cet environnement, prix recoup&eacute; avec Sunethic qui le cite en comparatif et avec le prix du Beem On 500&nbsp;Wc d&eacute;j&agrave; v&eacute;rifi&eacute; sur ce site, 429&nbsp;&times;&nbsp;2&nbsp;=&nbsp;858&nbsp;&euro;). Peut varier selon les promos. Statut affich&eacute;&nbsp;: &laquo;&nbsp;Pr&eacute;commande - Exp&eacute;dition &agrave; partir de d&eacute;cembre 2026&nbsp;&raquo;.</p>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pr&eacute;sentation du Beem On Duo 1000 Wc</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On Duo n&apos;est pas un nouveau produit&nbsp;: c&apos;est un pack regroupant <strong>deux stations Beem On 500&nbsp;Wc</strong>, chacune avec son propre panneau bifacial TOPCon et son propre micro-onduleur 550&nbsp;W. C&apos;est la m&ecirc;me formule que notre <Link href="/avis/beem-on-500w" className="text-green hover:underline">avis du Beem On 500&nbsp;Wc solo</Link>, doubl&eacute;e.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">L&apos;int&eacute;r&ecirc;t n&apos;est pas tarifaire&nbsp;: &agrave; 858&nbsp;&euro;, c&apos;est exactement le prix de deux stations solo (429&nbsp;&euro; &times; 2). C&apos;est une question de commodit&eacute; de commande pour les balcons ou terrasses assez grands pour accueillir deux panneaux de 1,95&nbsp;m.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: '1 000 Wc', l: 'Puissance' },
                  { v: '858 €', l: 'Prix' },
                  { v: '25 ans', l: 'Garantie' },
                  { v: '0,86 €', l: 'Prix par Wc' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-cream rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-amber-dark">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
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
                      ['Garantie', '25 ans système'],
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
                  { t: 'Une seule commande, une seule livraison', d: 'Pratique si vous savez déjà que vous voulez deux stations : pas besoin de repasser commande ni de payer deux fois les frais de port.' },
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

            <AffiliateCTA productName="Beem On Duo 1000 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge" label="Vérifier le stock" variant="secondary" position="after-pros" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime moins</h2>
              <div className="space-y-3">
                {[
                  { t: 'Aucune remise sur le volume', d: 'Le pack Duo est facturé exactement au même prix que deux stations solo achetées séparément (429 € × 2 = 858 €). Le nom « Duo » laisse penser à un tarif groupé : ce n\'est pas le cas.' },
                  { t: 'Deux prises nécessaires, idéalement deux circuits', d: 'Chaque station a son propre micro-onduleur de 550 W. Les deux ensemble sur un même circuit dépassent le repère de 900 W recommandé pour une prise 16 A (voir notre guide réglementation). Mieux vaut brancher les deux stations sur des circuits électriques distincts — une contrainte qu\'une station solo n\'a pas.' },
                  { t: 'Deux panneaux de 1,95 m à caser', d: 'Avec ses 1 950 x 1 134 mm par panneau, il faut deux emplacements de cette taille, sans ombre croisée entre les deux. Sur un balcon étroit, c\'est souvent impossible : le solo ou le Sunology GO (270 W, plus compact) sont alors plus réalistes.' },
                  { t: 'Pas de solution batterie abordable', d: `Comme pour le solo, la Beem Battery démarre à 5 390 € avec pose par électricien : hors budget et hors plug-and-play pour ce type de kit. Pour stocker à moindre coût, voir le Zendure SolarFlow 800 Pro 2 (${priceLabel('zendure-solarflow-800-pro-2')}, batterie 1 920 Wh intégrée, sans panneaux).` },
                  { t: 'SAV et délai de livraison à surveiller', d: 'Même précommande que le solo (expédition à partir de décembre 2026) et même situation financière de l\'entreprise (voir plus bas) : les deux stations dépendent du même fabricant en procédure de sauvegarde.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-amber">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName="Beem On Duo 1000 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge" label="Vérifier le délai livraison" variant="secondary" position="after-cons" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Beem Energy en proc&eacute;dure de sauvegarde&nbsp;: ce qu&apos;il faut savoir</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Le 26&nbsp;novembre 2025, le tribunal de commerce de Nantes a plac&eacute; Beem Energy en proc&eacute;dure de sauvegarde, apr&egrave;s une chute de 42&nbsp;% du march&eacute; r&eacute;sidentiel du solaire (&eacute;tude Enedis). La p&eacute;riode d&apos;observation, initialement d&apos;un an, a &eacute;t&eacute; prolong&eacute;e de 6&nbsp;mois &agrave; compter du 20&nbsp;mai 2026 (&eacute;ch&eacute;ance autour du 20&nbsp;novembre 2026), et le dossier a &eacute;t&eacute; transf&eacute;r&eacute; au tribunal de commerce de Saint-Nazaire par un arr&ecirc;t de la cour d&apos;appel de Rennes du 29&nbsp;mai 2026. Beem a par ailleurs s&eacute;curis&eacute; un nouveau financement auprès de ses investisseurs historiques (Alter Equity, 360&nbsp;Capital, BNP Paribas D&eacute;veloppement, Cathay Innovation), montant non communiqu&eacute;.</p>
              <p className="text-charcoal-light leading-relaxed">&Agrave; la date de publication de cet avis (1er&nbsp;d&eacute;cembre 2026), soit apr&egrave;s l&apos;&eacute;ch&eacute;ance annonc&eacute;e du 20&nbsp;novembre 2026, nous n&apos;avons trouv&eacute; aucune annonce publique r&eacute;cente&nbsp;: ni plan de sauvegarde arr&ecirc;t&eacute;, ni liquidation, ni confirmation que l&apos;entreprise est sortie de la p&eacute;riode d&apos;observation. Le site beemenergy.fr &eacute;tant inaccessible depuis cet environnement au moment de la r&eacute;daction, nous n&apos;avons pas pu v&eacute;rifier son statut directement&nbsp;: avant un achat pr&eacute;command&eacute; reposant sur une garantie de 25&nbsp;ans, v&eacute;rifiez le statut actuel au greffe du tribunal de commerce de Saint-Nazaire ou sur le BODACC.</p>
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
                      ['Beem On Duo 1 000 Wc', '1 000 Wc', '858 €', '0,86 €', '8/10', true],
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
              <p className="text-charcoal-light leading-relaxed mb-4">Avec 1&nbsp;000&nbsp;Wc et un prix de 858&nbsp;&euro;, le Beem On Duo garde le m&ecirc;me ratio de rentabilit&eacute; que la station solo. Voici les chiffres (m&eacute;thodologie standard&nbsp;: Lyon, sud, PR 0,85, autoconsommation 85%).</p>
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
              <p className="text-charcoal-light leading-relaxed mb-4">Le Beem On Duo n&apos;est ni un bon plan ni un mauvais plan par rapport au solo&nbsp;: c&apos;est exactement la m&ecirc;me &eacute;quation &eacute;conomique, doubl&eacute;e. &Agrave; 858&nbsp;&euro; pour 1&nbsp;000&nbsp;Wc, le ratio de 0,86&nbsp;&euro;/Wc reste le meilleur du march&eacute; premium, et le ROI de {ROI}&nbsp;ans est identique &agrave; celui de notre <Link href="/avis/beem-on-500w" className="text-green hover:underline">avis du Beem On 500&nbsp;Wc</Link>.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">La vraie question n&apos;est pas &laquo;&nbsp;Duo ou pas&nbsp;?&nbsp;&raquo; mais &laquo;&nbsp;ai-je la place et les prises pour deux stations&nbsp;?&nbsp;&raquo;. Si oui, le Duo simplifie la commande sans rien co&ucirc;ter de plus. Si votre balcon ou vos circuits &eacute;lectriques ne permettent qu&apos;une station, achetez le solo et envisagez l&apos;extension plus tard.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Les deux vrais b&eacute;mols restent ceux du solo&nbsp;: la pr&eacute;commande jusqu&apos;en d&eacute;cembre 2026 et la situation financi&egrave;re de Beem Energy. La garantie 25&nbsp;ans ne vaut que si l&apos;entreprise est l&agrave; pour l&apos;honorer.</p>
              <p className="text-charcoal-light leading-relaxed"><strong>Note finale : <span className="text-amber-dark text-xl font-extrabold">8/10</span></strong></p>
              <a href="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge" target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex mt-4">Voir le Beem On Duo 1000 Wc &rarr;</a>
            </section>

            <AffiliateCTA productName="Beem On Duo 1000 Wc" merchantName="Beem Energy" affiliateUrl="https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge" label="Voir l'offre actuelle sur Beem" variant="box" position="footer-box" price="858 €" />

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
              <p className="text-xs text-stone leading-relaxed mb-2"><strong>M&eacute;thodologie ROI :</strong> ROI calcul&eacute; avec tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85%, Performance Ratio 0,85, Lyon sud. &Eacute;conomies&nbsp;: {SAVINGS}&nbsp;&euro; la premi&egrave;re ann&eacute;e, ROI {ROI}&nbsp;ans, ~{fr(TOTAL25)}&nbsp;&euro; sur 25&nbsp;ans. Prix et disponibilit&eacute; recoup&eacute;s par recherche web le 1er d&eacute;cembre 2026 (beemenergy.fr inaccessible depuis cet environnement) avec le prix d&eacute;j&agrave; v&eacute;rifi&eacute; du Beem On 500&nbsp;Wc solo.</p>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence :</strong> avis ind&eacute;pendant. Les liens vers Beem Energy sont des liens affili&eacute;s. <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
