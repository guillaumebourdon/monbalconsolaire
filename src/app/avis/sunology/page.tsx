import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';
import {
  KWH_PRICE_LABEL,
  KWH_INFLATION_LABEL,
  PANEL_DEGRADATION_LABEL,
  calculateProductionKwh,
  calculateFirstYearSavings,
  calculateROIYears,
} from '@/lib/pricing';
import { PRODUCTS, priceLabel } from '@/data/products';

// Page « avis marque » Sunology. Prix et disponibilités : products.ts ; ROI : pricing.ts (rien en dur).
// Sources consultées le 1er décembre 2026 : sunology.eu (accueil, fiches produit, S-Club, support,
// politique de retour), Trustpilot, ÀmonAvis, Que Choisir, Le Journal des Entreprises (26/01/2023).
const PLAY = PRODUCTS['sunology-play'];
const GO = PRODUCTS['sunology-go'];
const MAX = PRODUCTS['sunology-play-max'];
const VAULT = PRODUCTS['sunology-vault'];
const CITY = PRODUCTS['sunology-city'];
const MAX_OUTPUT_W = 450; // sortie plafonnée par l'onduleur du PLAY MAX (même hypothèse que /avis/sunology-play-max)

const fr = (n: number) => n.toLocaleString('fr-FR');
const sim = (price: number, power: number, battery: boolean) => {
  const input = { kitPriceEur: price, kitPowerWc: power, hasBattery: battery };
  return {
    production: calculateProductionKwh(input),
    savings: Math.round(calculateFirstYearSavings(input)),
    roi: calculateROIYears(input),
  };
};
const playCalc = sim(PLAY.priceEur, PLAY.powerWc, false);
const goCalc = sim(GO.priceEur, GO.powerWc, false);
const maxCalc = sim(MAX.priceEur, MAX_OUTPUT_W, true);
const playVaultCalc = sim(PLAY.priceEur + VAULT.priceEur, PLAY.powerWc, true);
const cityCalc = sim(CITY.priceEur, CITY.powerWc, false);

const PLAY_PRICE = priceLabel('sunology-play');
const GO_PRICE = priceLabel('sunology-go');
const MAX_PRICE = priceLabel('sunology-play-max');
const VAULT_PRICE = priceLabel('sunology-vault');
const CITY_PRICE = priceLabel('sunology-city');

export const metadata: Metadata = withCanonicalOg({
  title: 'Sunology avis 2026 : la marque, ses kits et notre verdict',
  description: `Sunology avis : marque nantaise, gamme 2026 (PLAY ${PLAY_PRICE}, GO, PLAY MAX), avis clients Trustpilot, SAV, garanties, parrainage et verdict.`,
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/sunology',
  },
});

const faqData = [
  {
    question: 'Sunology est-elle une marque fiable ?',
    answer: `Sunology est une entreprise française créée en septembre 2019 à Nantes (siège à Saint-Herblain) par Vincent Arrouet et Pascal Janot, deux anciens dirigeants du fabricant de panneaux Systovi. Elle revendique 135 000 familles équipées et affiche 4,6/5 sur Trustpilot (3 615 avis au 1er décembre 2026). Les produits sans batterie (PLAY, GO) font peu l'objet de pannes documentées ; les critiques portent surtout sur la joignabilité du SAV, les délais de livraison et les batteries (Master box du PLAY MAX, STOREY).`,
  },
  {
    question: 'Quel kit Sunology choisir en 2026 ?',
    answer: `Pour la plupart des balcons, le PLAY (${PLAY.powerWc} W, ${PLAY_PRICE}) : c'est le kit le plus rentable de la marque, avec un retour sur investissement de ${fr(playCalc.roi)} ans selon notre méthodologie (Lyon, plein sud, ${KWH_PRICE_LABEL}). Le GO (${GO.powerWc} W, ${GO_PRICE}) se justifie pour un balcon très petit ou une pose sur garde-corps (${fr(goCalc.roi)} ans). Le PLAY MAX (${MAX_PRICE}, batterie 700 Wh) apporte du confort le soir mais se rentabilise en ${fr(maxCalc.roi)} ans.`,
  },
  {
    question: 'Le Sunology PLAY 2 et le CITY sont-ils encore vendus ?',
    answer: `Le PLAY 2 a été remplacé par le PLAY ${PLAY.powerWc} W, au même prix (${PLAY_PRICE}). Le CITY (kit garde-corps ${CITY.powerWc} W, ${CITY_PRICE}) reste commandable sur sa fiche sunology.eu (vérifié le 2 décembre 2026), mais n'apparaît plus dans la gamme présentée : au même prix, le PLAY fournit ${PLAY.powerWc} W. Des PLAY 2 circulent encore en occasion ou chez des revendeurs : vérifiez la puissance et la garantie avant d'acheter.`,
  },
  {
    question: 'Comment contacter le SAV Sunology ?',
    answer: 'Par téléphone au 02 52 33 14 33, du lundi au vendredi de 10 h à 12 h et de 14 h à 16 h (hors jours fériés), ou via le formulaire de contact de la page Assistance de sunology.eu. Sunology ne publie pas de délai de traitement. Sur Trustpilot, la marque répond à 91 % des avis négatifs, généralement sous 24 heures.',
  },
  {
    question: 'Existe-t-il un parrainage Sunology ?',
    answer: 'Oui. Le programme S-Club (version 2) donne 7 % de remise au filleul sur sa première commande ; le parrain reçoit 3 % du montant acheté par son filleul, convertible en chèques cadeaux ou en remises Sunology. Il n’est pas nécessaire de connaître un client : la page parrainage de sunology.eu permet de choisir un parrain proche de chez soi. Les promotions en cours sont détaillées sur notre page codes promo, datée.',
  },
  {
    question: 'Quelle garantie chez Sunology ?',
    answer: 'Le PLAY bénéficie d’une garantie intégrale de 25 ans (panneau, micro-onduleur, châssis) et d’une garantie de puissance de 30 ans sur le panneau. Le PLAY MAX est garanti 25 ans pour la station et 10 ans ou 2 500 cycles pour la batterie VAULT. Le GO est garanti 25 ans. Sunology accorde par ailleurs 30 jours pour changer d’avis à compter de l’expédition, et organise lui-même le retour des stations et des batteries.',
  },
];

const gamme = [
  {
    nom: 'PLAY',
    statut: 'En vente',
    puissance: `${PLAY.powerWc} W`,
    prix: PLAY_PRICE,
    roi: `${fr(playCalc.roi)} ans`,
    note: '8,5/10',
    href: '/avis/sunology-play-2',
    commentaire: 'Successeur du PLAY 2 (450 puis 460 Wc). Le kit le plus rentable de la marque.',
  },
  {
    nom: 'GO',
    statut: 'En vente',
    puissance: `${GO.powerWc} W`,
    prix: GO_PRICE,
    roi: `${fr(goCalc.roi)} ans`,
    note: '7/10',
    href: '/avis/sunology-go',
    commentaire: 'Le plus compact, au sol ou sur garde-corps sans perçage. Cher au watt.',
  },
  {
    nom: 'PLAY MAX',
    statut: 'En vente',
    puissance: `${MAX.powerWc} W + 700 Wh`,
    prix: MAX_PRICE,
    roi: `${fr(maxCalc.roi)} ans`,
    note: '7/10',
    href: '/avis/sunology-play-max',
    commentaire: 'Station + batterie VAULT intégrée. Confort le soir, rentabilité plus longue.',
  },
  {
    nom: 'VAULT',
    statut: 'En vente',
    puissance: '700 Wh (batterie seule)',
    prix: VAULT_PRICE,
    roi: `${fr(playVaultCalc.roi)} ans (avec un PLAY)`,
    note: '6/10',
    href: '/avis/sunology-vault',
    commentaire: 'Compatibilité hors PLAY MAX non documentée par Sunology.',
  },
  {
    nom: 'CITY',
    statut: 'En vente (hors gamme présentée)',
    puissance: `${CITY.powerWc} W`,
    prix: CITY_PRICE,
    roi: `${fr(cityCalc.roi)} ans`,
    note: '7,5/10',
    href: '/avis/sunology-city',
    commentaire: 'Kit garde-corps encore sur sunology.eu, au prix du PLAY pour bien moins de puissance.',
  },
];

export default function AvisSunologyPage() {
  return (
    <>
      <SchemaArticle
        title="Sunology avis 2026 : la marque, ses kits et notre verdict"
        description="Avis sur la marque Sunology : entreprise nantaise, gamme 2026, avis clients publics, SAV, garanties, parrainage et verdict par produit."
        url="https://monbalconsolaire.fr/avis/sunology"
        datePublished="2026-12-01"
        dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Sunology (marque)' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Sunology (marque)' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis marque</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Sunology avis&nbsp;: que vaut la marque de kits solaires nantaise en 2026&nbsp;?
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Sunology est la marque fran&ccedil;aise de kits solaires plug-and-play la plus visible du march&eacute;. Qui est derri&egrave;re, quels produits sont encore vendus (et lesquels ont disparu), ce que disent vraiment les avis clients publics, comment fonctionnent le SAV et les garanties, et quel kit choisir&nbsp;: notre analyse de la marque, avec des liens vers nos avis d&eacute;taill&eacute;s de chaque produit.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>1er d&eacute;cembre 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>10 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Notre avis en r&eacute;sum&eacute;</h2>
            <p className="text-charcoal-light text-sm leading-relaxed">
              Sunology vend des kits bien con&ccedil;us, simples &agrave; installer et parmi les mieux garantis du march&eacute; (25 ans sur le PLAY, plus 30 ans de garantie de puissance sur le panneau). Les avis publics sont tr&egrave;s majoritairement positifs (4,6/5 sur Trustpilot). <strong>Mais</strong> la marque est plus ch&egrave;re au watt que Beem ou Sunethic, ses batteries concentrent l&apos;essentiel des plaintes, et le SAV est difficile &agrave; joindre quand un probl&egrave;me sort de l&apos;ordinaire. Notre choix dans la gamme&nbsp;: le{' '}
              <Link href="/avis/sunology-play-2" className="text-green hover:underline font-semibold">PLAY {PLAY.powerWc}&nbsp;W</Link> ({PLAY_PRICE}, retour sur investissement de {fr(playCalc.roi)}&nbsp;ans).
            </p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Qui est Sunology&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Sunology (SAS, SIREN 877&nbsp;740&nbsp;258) a &eacute;t&eacute; cr&eacute;&eacute;e en septembre 2019 &agrave; Nantes par Vincent Arrouet et Pascal Janot, deux anciens dirigeants de Systovi, fabricant fran&ccedil;ais de panneaux solaires. Son si&egrave;ge est aujourd&apos;hui &agrave; Saint-Herblain, dans la m&eacute;tropole nantaise. En janvier 2023, <a href="https://www.lejournaldesentreprises.com/article/sunology-veut-exporter-ses-installations-solaires-en-europe-2053080" target="_blank" rel="noopener" className="text-green hover:underline">Le Journal des Entreprises</a> indiquait 22 salari&eacute;s, 30&nbsp;500 stations PLAY vendues en 2022, une lev&eacute;e de fonds boucl&eacute;e (montant non communiqu&eacute;) apr&egrave;s 1 million d&apos;euros obtenu aupr&egrave;s de business angels et de Bpifrance, et l&apos;objectif d&apos;ouvrir deux pays europ&eacute;ens par an.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Au 1er d&eacute;cembre 2026, sunology.eu revendique <strong>135&nbsp;000 familles &eacute;quip&eacute;es</strong> et pr&eacute;sente ses stations comme &laquo;&nbsp;con&ccedil;ues &agrave; Nantes et assembl&eacute;es dans notre usine de Rennes&nbsp;&raquo;. La marque ne vend plus seulement des kits de balcon&nbsp;: son site propose aussi des batteries domestiques (STOREY, KYP), une offre de toiture solaire install&eacute;e (HOME), une pompe &agrave; chaleur air/air et l&apos;application de pilotage STREAM. Ces offres hors balcon ne sont pas analys&eacute;es ici.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Contrairement &agrave; Beem Energy, plac&eacute; en proc&eacute;dure de sauvegarde par le tribunal de commerce de Nantes en novembre 2025 (voir notre <Link href="/comparatif/sunology-vs-beem" className="text-green hover:underline">comparatif Sunology vs Beem</Link>), Sunology ne fait l&apos;objet d&apos;aucune proc&eacute;dure collective publi&eacute;e au <a href="https://www.bodacc.fr/" target="_blank" rel="noopener" className="text-green hover:underline">BODACC</a> (consult&eacute; le 1er d&eacute;cembre 2026&nbsp;: uniquement des modifications statutaires et d&eacute;p&ocirc;ts de comptes). Nous n&apos;avons en revanche pas trouv&eacute; de chiffre d&apos;affaires ni d&apos;effectif r&eacute;cents publi&eacute;s par une source fiable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La gamme Sunology en d&eacute;cembre 2026</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Les noms ont beaucoup chang&eacute; en deux ans, d&apos;o&ugrave; une partie de la confusion dans les recherches&nbsp;: le <strong>PLAY 2</strong> est devenu le <strong>PLAY</strong> ({PLAY.powerWc}&nbsp;W, m&ecirc;me prix), le <strong>CITY</strong> n&apos;appara&icirc;t plus dans la gamme pr&eacute;sent&eacute;e (sa fiche reste commandable) et le <strong>GO</strong> (affich&eacute; &laquo;&nbsp;GO!&nbsp;&raquo; sur le site) a pris sa place sur les petits balcons. Le tableau ci-dessous reprend nos avis d&eacute;taill&eacute;s&nbsp;; le retour sur investissement est calcul&eacute; avec notre m&eacute;thodologie standard (Lyon, plein sud, {KWH_PRICE_LABEL}).
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Produit</th>
                      <th className="text-center p-3">Statut</th>
                      <th className="text-center p-3">Puissance</th>
                      <th className="text-center p-3">Prix</th>
                      <th className="text-center p-3">ROI</th>
                      <th className="text-center p-3 rounded-tr-xl">Notre note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gamme.map((g, i) => (
                      <tr key={g.nom} className={`border-b border-border-light ${i === 0 ? 'bg-green-pale/30' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3">
                          <Link href={g.href} className="font-semibold text-green hover:underline">Sunology {g.nom}</Link>
                          <div className="text-xs text-stone mt-1">{g.commentaire}</div>
                        </td>
                        <td className="text-center p-3">{g.statut}</td>
                        <td className="text-center p-3 font-mono">{g.puissance}</td>
                        <td className="text-center p-3 font-mono">{g.prix}</td>
                        <td className="text-center p-3 font-mono">{g.roi}</td>
                        <td className="text-center p-3 font-semibold">{g.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">
                Prix catalogue relev&eacute;s sur sunology.eu le 1er d&eacute;cembre 2026. {MAX.priceNote ? `PLAY MAX : ${MAX.priceNote}. ` : ''}{GO.availabilityNote ? `GO : ${GO.availabilityNote}. ` : ''}ROI du PLAY MAX calcul&eacute; sur la sortie de l&apos;onduleur ({MAX_OUTPUT_W}&nbsp;W) avec 95&nbsp;% d&apos;autoconsommation&nbsp;; ROI de la VAULT calcul&eacute; pour un PLAY + VAULT, compatibilit&eacute; non confirm&eacute;e par Sunology.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que disent les avis clients publics</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Nous n&apos;avons pas eu les kits Sunology en main&nbsp;: ce r&eacute;sum&eacute; s&apos;appuie sur des avis publics, consult&eacute;s le 1er d&eacute;cembre 2026. Nous ne citons aucun t&eacute;moignage nominatif.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Source</th>
                      <th className="text-center p-3">Note</th>
                      <th className="text-left p-3 rounded-tr-xl">Ce qu&apos;on y lit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border-light bg-white">
                      <td className="p-3 font-semibold"><a href="https://fr.trustpilot.com/review/sunology.eu" target="_blank" rel="noopener" className="text-green hover:underline">Trustpilot</a></td>
                      <td className="text-center p-3 font-mono">4,6/5 (3&nbsp;615 avis)</td>
                      <td className="p-3">76&nbsp;% de 5&nbsp;&eacute;toiles, 5&nbsp;% de 1&nbsp;&eacute;toile. R&eacute;ponse &agrave; 91&nbsp;% des avis n&eacute;gatifs.</td>
                    </tr>
                    <tr className="border-b border-border-light bg-cream/50">
                      <td className="p-3 font-semibold"><a href="https://amonavis.fr/energies-avis/sunology-avis" target="_blank" rel="noopener" className="text-green hover:underline">&Agrave;monAvis</a></td>
                      <td className="text-center p-3 font-mono">74&nbsp;% recommandent (27 avis)</td>
                      <td className="p-3">Peu d&apos;avis depuis 2022, les deux plus r&eacute;cents (2026) n&eacute;gatifs, sur la batterie STOREY.</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-3 font-semibold"><a href="https://www.quechoisir.org/comparatif-kits-solaires-n131170/" target="_blank" rel="noopener" className="text-green hover:underline">Que Choisir</a></td>
                      <td className="text-center p-3">R&eacute;serv&eacute; aux abonn&eacute;s</td>
                      <td className="p-3">Le PLAY 2 et le CITY figurent dans son comparatif de kits solaires&nbsp;; nous n&apos;avons pas acc&egrave;s aux notes et ne les citons donc pas.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-lg font-bold mb-3">Les points positifs qui reviennent</h3>
              <div className="space-y-3 mb-6">
                {[
                  { t: 'Installation simple', d: 'Le concept « livré prêt à brancher » est le compliment le plus fréquent : châssis pré-assemblé, branchement sur prise, mise en route rapide.' },
                  { t: 'Finition du matériel', d: 'La qualité perçue des panneaux et du châssis est souvent saluée, y compris dans des avis par ailleurs critiques.' },
                  { t: 'SAV courtois quand il répond', d: 'Plusieurs avis 5 étoiles de novembre 2026 décrivent un problème (souvent Wi-Fi) réglé rapidement par le support.' },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-green">
                    <h4 className="font-bold text-sm mb-1 text-green">&#10003; {p.t}</h4>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.d}</p>
                  </div>
                ))}
              </div>
              <h3 className="text-lg font-bold mb-3">Les reproches qui reviennent</h3>
              <div className="space-y-3">
                {[
                  { t: 'SAV difficile à joindre sur les pannes', d: 'Thème principal des avis à 1-2 étoiles : réponses lentes ou répétitives, pièces attendues longtemps, problèmes matériels non résolus malgré des remplacements.' },
                  { t: 'Délais de livraison', d: 'Des retards sont cités jusque dans des avis positifs (fin novembre 2026), souvent compensés par une livraison sur rendez-vous bien suivie.' },
                  { t: 'Batteries', d: 'Les pannes rapportées visent surtout les produits avec stockage : Master box du PLAY MAX, batterie STOREY. Pour le PLAY seul, nous n’avons pas trouvé de panne récurrente documentée.' },
                  { t: 'Suivi dans l’app STREAM', d: 'Production absente ou incohérente dans l’application, en général liée au signal Wi-Fi à l’emplacement du panneau.' },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-amber bg-amber-pale/10">
                    <h4 className="font-bold text-sm mb-1 text-amber-dark">&#9888; {p.t}</h4>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.d}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed mt-4">
                Forums&nbsp;: nous n&apos;avons pas trouv&eacute; de fil de discussion r&eacute;cent et document&eacute; sur une panne r&eacute;currente des kits Sunology (recherche du 1er d&eacute;cembre 2026). Un Trustpilot tr&egrave;s positif n&apos;exclut pas un SAV lent&nbsp;: la plupart des acheteurs n&apos;ont jamais besoin de le solliciter, et ceux qui en ont besoin &eacute;crivent plus souvent les avis n&eacute;gatifs.
              </p>
            </section>

            <AffiliateCTA productName="Sunology PLAY" merchantName="Sunology" affiliateUrl={PLAY.url} label="Voir le Sunology PLAY sur sunology.eu" variant="secondary" position="after-pros" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">SAV, garanties et retours</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {[
                      ['Téléphone', '02 52 33 14 33, du lundi au vendredi, 10 h-12 h et 14 h-16 h (hors jours fériés)'],
                      ['Écrit', 'Formulaire de contact de la page Assistance (sunology.eu/pages/support) ; aucun délai de réponse publié'],
                      ['Garantie PLAY', 'Intégrale 25 ans (panneau, micro-onduleur, châssis) + 30 ans de garantie de puissance du panneau'],
                      ['Garantie PLAY MAX', '25 ans sur la station, 10 ans ou 2 500 cycles sur la batterie VAULT'],
                      ['Garantie GO', '25 ans'],
                      ['Rétractation', '30 jours à compter de l’expédition ; retour des stations et batteries organisé par Sunology'],
                    ].map(([k, v], i) => (
                      <tr key={k} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold w-1/3">{k}</td>
                        <td className="p-3">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                Les garanties sont parmi les plus longues du segment. Leur valeur d&eacute;pend toutefois de la capacit&eacute; du SAV &agrave; les faire jouer rapidement&nbsp;: les cr&eacute;neaux t&eacute;l&eacute;phoniques sont courts (4 heures par jour ouvr&eacute;). Conservez votre facture et le num&eacute;ro de s&eacute;rie, et privil&eacute;giez l&apos;&eacute;crit en cas de panne. La r&eacute;tractation de 30 jours (au-del&agrave; des 14 jours l&eacute;gaux) est un vrai plus pour v&eacute;rifier que le kit passe sur votre balcon.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">O&ugrave; acheter, prix et parrainage</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Le canal principal est le site <strong>sunology.eu</strong>, o&ugrave; les prix catalogue sont&nbsp;: PLAY {PLAY_PRICE}, GO {GO_PRICE}, PLAY MAX {MAX_PRICE}, VAULT seule {VAULT_PRICE}. Le GO est aussi vendu par le revendeur Hellowatt (relev&eacute; du 9 octobre 2026). D&apos;anciens PLAY 2 (450 ou 460&nbsp;Wc) et des CITY circulent encore chez des revendeurs et en occasion&nbsp;: ils ne valent le coup que nettement moins chers que le PLAY {PLAY.powerWc}&nbsp;W, et v&eacute;rifiez que la garantie est transmissible.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                <strong>Parrainage&nbsp;:</strong> le programme S-Club de Sunology donne <strong>7&nbsp;% de remise</strong> au filleul sur sa premi&egrave;re commande, et 3&nbsp;% du montant au parrain (en ch&egrave;ques cadeaux ou remises Sunology). On peut choisir un parrain proche de chez soi directement sur la page parrainage de sunology.eu, sans conna&icirc;tre de client (v&eacute;rifi&eacute; le 1er d&eacute;cembre 2026). Les promotions en cours, leur date de fin et le cumul avec le parrainage sont d&eacute;taill&eacute;s sur notre page{' '}
                <Link href="/codes-promo#sunology" className="text-green hover:underline font-semibold">codes promo Sunology</Link>.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Au watt, Sunology reste plus cher que ses concurrents directs&nbsp;: {fr(Math.round((PLAY.priceEur / PLAY.powerWc) * 100) / 100)}&nbsp;&euro;/W pour le PLAY, {fr(Math.round((GO.priceEur / GO.powerWc) * 100) / 100)}&nbsp;&euro;/W pour le GO. Notre{' '}
                <Link href="/comparatif/sunology-vs-beem" className="text-green hover:underline">match PLAY vs Beem On 500 Wc</Link> d&eacute;taille ce que vous payez en plus (ch&acirc;ssis, garanties, simplicit&eacute;).
              </p>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Un kit Sunology est-il rentable chez vous&nbsp;?</p>
              <p className="text-xs text-charcoal-light mb-3">Calculez votre retour sur investissement selon votre d&eacute;partement, votre orientation et votre budget.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict produit par produit</h2>
              <div className="space-y-3">
                {[
                  { href: '/avis/sunology-play-2', t: `PLAY (${PLAY.powerWc} W, ${PLAY_PRICE}) : 8,5/10`, d: `Le meilleur choix de la gamme. ${fr(playCalc.production)} kWh/an, environ ${playCalc.savings} € d’économies la première année, ROI de ${fr(playCalc.roi)} ans. Encombrant (1,80 × 1,13 m) et sans stockage.` },
                  { href: '/avis/sunology-go', t: `GO (${GO.powerWc} W, ${GO_PRICE}) : 7/10`, d: `Pour un balcon exigu ou une pose sur garde-corps sans perçage. ROI de ${fr(goCalc.roi)} ans : plus long que le PLAY car plus cher au watt.` },
                  { href: '/avis/sunology-play-max', t: `PLAY MAX (${MAX_PRICE}) : 7/10`, d: `Station ${MAX.powerWc} W + batterie VAULT 700 Wh. Pratique pour consommer le soir, mais ROI de ${fr(maxCalc.roi)} ans, chimie Li-Ion non LFP et onduleur plafonné à ${MAX_OUTPUT_W} W.` },
                  { href: '/avis/sunology-vault', t: `VAULT (${VAULT_PRICE}) : 6/10`, d: `Batterie nomade 700 Wh. Compatibilité avec un PLAY ou un GO existant non documentée : demandez une confirmation écrite avant d’acheter.` },
                  { href: '/avis/sunology-city', t: 'CITY : 7,5/10', d: 'Le kit garde-corps historique de la marque, encore commandable sur sunology.eu mais absent de la gamme présentée. Même prix que le PLAY pour bien moins de puissance ; le GO est l’alternative compacte.' },
                ].map((v) => (
                  <Link key={v.href} href={v.href} className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                    <h3 className="font-bold text-sm group-hover:text-green transition-colors">{v.t}</h3>
                    <p className="text-xs text-charcoal-light mt-1 leading-relaxed">{v.d}</p>
                  </Link>
                ))}
              </div>
              <p className="text-xs text-stone mt-3">
                M&eacute;thodologie&nbsp;: Lyon, plein sud, Performance Ratio 0,85, autoconsommation 85&nbsp;% (95&nbsp;% avec batterie), tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}.
              </p>
            </section>

            <AffiliateCTA productName="Sunology GO" merchantName="Sunology" affiliateUrl={GO.url} label="Voir le Sunology GO sur sunology.eu" variant="secondary" position="after-cons" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Sunology, pour qui&nbsp;?</h2>
              <div className="space-y-3">
                {[
                  { t: 'Vous voulez le kit le plus simple à installer', d: 'Le PLAY arrive monté sur son châssis : on le pose, on le branche. C’est le principal argument de la marque face aux kits modulaires.' },
                  { t: 'Vous privilégiez la durée de garantie', d: '25 ans intégrale sur le PLAY, plus 30 ans de garantie de puissance du panneau : peu de kits plug-and-play font mieux à ce prix.' },
                  { t: 'Votre balcon est petit ou sans sol exploitable', d: 'Le GO se fixe sur un garde-corps sans perçage, un format que peu de marques proposent.' },
                ].map((c) => (
                  <div key={c.t} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1 text-green">&#10003; {c.t}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{c.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">&Agrave; &eacute;viter si&hellip;</h2>
              <div className="space-y-2">
                {[
                  'Votre priorité est le prix au watt : Beem et Sunethic coûtent nettement moins cher à puissance égale',
                  'Vous voulez surtout du stockage rentable : le PLAY MAX se rembourse bien plus lentement que le PLAY seul',
                  'Vous avez besoin d’un SAV joignable rapidement par téléphone : 4 heures de créneaux par jour ouvré',
                  'Vous envisagez un PLAY 2 d’occasion sans décote nette ni garantie transmissible',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-sm text-charcoal-light">
                    <span className="text-amber-dark font-bold">&#10007;</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict sur la marque</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Sunology est une marque s&eacute;rieuse, install&eacute;e depuis 2019, avec des produits bien finis, une installation tr&egrave;s simple et des garanties longues. Les avis publics sont bons dans l&apos;ensemble&nbsp;; les plaintes se concentrent sur le SAV en cas de panne, les d&eacute;lais de livraison et les produits &agrave; batterie.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Dans la gamme actuelle, le <Link href="/avis/sunology-play-2" className="text-green hover:underline">PLAY</Link> est le seul kit que nous recommandons sans r&eacute;serve majeure. Le <Link href="/avis/sunology-go" className="text-green hover:underline">GO</Link> r&eacute;pond &agrave; un besoin pr&eacute;cis (petit balcon, garde-corps). Pour du stockage, comparez d&apos;abord avec notre{' '}
                <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">comparatif des batteries de balcon</Link> avant de choisir le PLAY MAX. Si le prix compte plus que la simplicit&eacute;, regardez le{' '}
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="text-green hover:underline">comparatif des meilleurs kits 2026</Link>.
              </p>
              <a href={PLAY.url} target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex mt-2">Voir la gamme Sunology &rarr;</a>
            </section>

            <AffiliateCTA productName="Sunology PLAY" merchantName="Sunology" affiliateUrl={PLAY.url} label="Voir le Sunology PLAY" variant="box" position="footer-box" price={PLAY_PRICE} />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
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

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/comparatif/sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Sunology vs Beem&nbsp;: quel kit solaire choisir&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les deux marques nantaises compar&eacute;es&nbsp;: prix, garanties, solidit&eacute; de l&apos;entreprise</p>
                </Link>
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le match complet des trois marques les plus recherch&eacute;es</p>
                </Link>
                <Link href="/comparatif/kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire pas cher&nbsp;: Beem vs Sunethic vs Sunology GO</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le GO face aux kits d&apos;entr&eacute;e de gamme</p>
                </Link>
                <Link href="/codes-promo" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Codes promo et parrainage</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les offres en cours, dat&eacute;es et v&eacute;rifi&eacute;es</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2">
                <strong>Sources (consult&eacute;es le 1er d&eacute;cembre 2026)&nbsp;:</strong> sunology.eu (accueil, fiches PLAY, GO, PLAYMax et VAULT, page parrainage S-Club, page Assistance, politique de remboursement), Trustpilot Sunology, &Agrave;monAvis, comparatif kits solaires de Que Choisir (notes non consult&eacute;es, r&eacute;serv&eacute;es aux abonn&eacute;s), Le Journal des Entreprises (26 janvier 2023), BODACC (SIREN 877 740 258). Les &laquo;&nbsp;135&nbsp;000 familles&nbsp;&raquo; et l&apos;usine de Rennes sont des d&eacute;clarations de Sunology, non v&eacute;rifi&eacute;es de fa&ccedil;on ind&eacute;pendante.
              </p>
              <p className="text-xs text-stone leading-relaxed mb-2">
                <strong>M&eacute;thodologie&nbsp;:</strong> analyse sur documentation, sans test physique des kits. ROI calcul&eacute; avec le tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;% (95&nbsp;% avec batterie), Performance Ratio 0,85, Lyon sud, via <code>src/lib/pricing.ts</code>.{' '}
                <Link href="/methodologie" className="text-green hover:underline">Notre m&eacute;thodologie</Link>.
              </p>
              <p className="text-xs text-stone leading-relaxed">
                <strong>Transparence&nbsp;:</strong> cet avis est ind&eacute;pendant et r&eacute;dig&eacute; sans r&eacute;mun&eacute;ration de Sunology. Les liens vers sunology.eu peuvent &ecirc;tre des liens d&apos;affiliation&nbsp;: si vous achetez, nous pouvons toucher une commission, sans surco&ucirc;t pour vous.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
