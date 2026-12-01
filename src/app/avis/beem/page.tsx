import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';
import { SOLARCOOP } from '@/lib/affiliate';
import { KWH_PRICE_LABEL, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL, calculateROIYears } from '@/lib/pricing';
import { PRODUCTS, priceLabel, type ProductId } from '@/data/products';

// Chiffres calculés au build (pricing.ts + products.ts) : Lyon, sud, autoconsommation 85 %.
const roi = (id: ProductId) =>
  calculateROIYears({ kitPriceEur: PRODUCTS[id].priceEur, kitPowerWc: PRODUCTS[id].powerWc }).toLocaleString('fr-FR');
const ROI_BEEM_ON = roi('beem-on-500w');
const ROI_KIT_300 = roi('beem-kit-300w');
const ROI_PLAY = roi('sunology-play');
const ROI_SCOOP = roi('solarcoop-essentiel-1');

const BEEM_ON = priceLabel('beem-on-500w');
const BEEM_DUO = priceLabel('beem-on-duo-1000w');
const BEEM_KIT = priceLabel('beem-kit-300w');
const BEEM_460 = priceLabel('beem-on-460w');
const BEEM_BATTERY = priceLabel('beem-battery', { withNote: true });
const PLAY = priceLabel('sunology-play');
const SCOOP = priceLabel('solarcoop-essentiel-1');

const URL = 'https://monbalconsolaire.fr/avis/beem';

export const metadata: Metadata = withCanonicalOg({
  title: 'Beem Energy avis 2026 : marque, SAV, garantie, kits',
  description: 'Avis Beem Energy : procédure de sauvegarde, avis clients Trustpilot, vraie garantie, SAV, gamme Beem On et Beem Kit, où acheter. Notre verdict.',
  alternates: {
    canonical: URL,
  },
});

const faqData = [
  {
    question: 'Beem Energy est-elle une bonne marque de kits solaires ?',
    answer: `Côté produit, oui : le Beem On 500 Wc (${BEEM_ON}) a le meilleur prix au watt des kits de marque que nous suivons, avec un retour sur investissement d'environ ${ROI_BEEM_ON} ans (Lyon, sud). Côté entreprise, la prudence s'impose : Beem est en procédure de sauvegarde depuis le 26 novembre 2025, le Beem On est en précommande (expédition à partir de janvier 2027 au 1er décembre 2026) et les avis négatifs récents visent surtout le SAV.`,
  },
  {
    question: 'Beem Energy est-elle en faillite ?',
    answer: 'Non. Le tribunal de commerce de Nantes a ouvert une procédure de sauvegarde le 26 novembre 2025 : c\'est une procédure de protection pour une entreprise qui n\'est pas en cessation de paiements, pas une liquidation. Le dossier a été renvoyé au tribunal de commerce de Saint-Nazaire (jugement du 24 juin 2026, publié au BODACC le 30 juillet 2026). Au 1er décembre 2026, aucune annonce BODACC ne mentionne de plan de sauvegarde, de clôture, de redressement ni de liquidation.',
  },
  {
    question: 'Que vaut la garantie 25 ans de Beem ?',
    answer: 'La fiche du Beem On annonce une garantie de 25 ans et 80 % de la puissance nominale après 25 ans. Mais les conditions générales de vente publiées sur beemenergy.fr (mise à jour du 19 août 2023, consultées le 1er décembre 2026) décrivent une garantie commerciale de 3 ans par défaut, portée à 10 ans pour l\'onduleur, avec 90 % de puissance garantie à 10 ans pour les panneaux. Demandez le certificat de garantie écrit avant de payer. Dans tous les cas, une garantie commerciale ne vaut que si l\'entreprise est là pour l\'honorer.',
  },
  {
    question: 'Quel est le délai de livraison des kits Beem ?',
    answer: 'Au 1er décembre 2026, la fiche officielle du Beem On 500 Wc affiche « Précommande - Expédition à partir de janvier 2027 » (elle indiquait décembre 2026 en novembre). Le même jour, Leroy Merlin annonçait le Beem On 500 Wc en livraison à domicile en 3 jours ouvrés (à partir de 29,90 €). Le Beem Kit 300W est indisponible dans toutes ses versions et la page du Beem On Duo ne répond plus (erreur 404). Vérifiez la date d\'expédition au moment de commander.',
  },
  {
    question: 'Faut-il acheter Beem sur le site officiel ou chez Leroy Merlin ?',
    answer: `Le prix est le même (${BEEM_ON} pour le Beem On 500 Wc chez Beem comme chez Leroy Merlin au 1er décembre 2026), mais Leroy Merlin facture la livraison à domicile (à partir de 29,90 €) et annonce un délai de 3 jours ouvrés, contre une précommande jusqu'en janvier 2027 chez Beem. L'autre intérêt d'un revendeur est la garantie légale de conformité de 2 ans, due par le vendeur : en cas de problème dans les deux premières années, c\'est l\'enseigne qui doit répondre, quel que soit l'avenir de Beem. Le site Beem propose en revanche le paiement en 4 ou 10 fois sans frais et la livraison gratuite.`,
  },
  {
    question: 'Quels sont les avis négatifs les plus fréquents sur Beem ?',
    answer: 'Sur Trustpilot (4,4/5 pour 1 894 avis, consulté le 1er décembre 2026), 7 % des avis ont 1 ou 2 étoiles. Dans les 20 plus récents (juillet à novembre 2026), les reproches portent surtout sur des pannes d\'onduleur ou de système, un SAV injoignable, des remboursements ou retours lents, et une production jugée inférieure aux promesses. Beem répond à environ 5 % des avis négatifs selon Trustpilot.',
  },
];

const range = [
  { id: 'beem-on-500w' as const, name: 'Beem On 500 Wc', power: '500 Wc', price: BEEM_ON, status: 'Précommande chez Beem (expédition à partir de janvier 2027) ; 3 jours ouvrés annoncés chez Leroy Merlin', score: '8.5/10', href: '/avis/beem-on-500w' },
  { id: 'beem-on-duo-1000w' as const, name: 'Beem On Duo (2 stations)', power: '1 000 Wc', price: BEEM_DUO, status: 'Page produit introuvable (404) ; 2 stations solo au même prix', score: '8/10', href: '/avis/beem-on-duo-1000w' },
  { id: 'beem-kit-300w' as const, name: 'Beem Kit 300W', power: '300 Wc', price: BEEM_KIT, status: 'Rupture (aucune version disponible)', score: '7.5/10', href: '/avis/beem-kit-300w' },
  { id: 'beem-on-460w' as const, name: 'Beem On 460W', power: '460 Wc', price: `${BEEM_460} (dernier prix)`, status: 'Arrêté, remplacé par le Beem On 500 Wc', score: '8/10', href: '/avis/beem-on-460w' },
  { id: 'beem-battery' as const, name: 'Beem Battery', power: '6,6 à 13,4 kWh', price: BEEM_BATTERY, status: 'Sur devis, pose par un électricien', score: '6/10', href: '/avis/beem-battery' },
];

export default function BeemMarqueAvisPage() {
  return (
    <>
      <SchemaArticle title="Beem Energy avis 2026 : la marque, ses kits, son SAV et sa situation" description="Avis indépendant sur la marque Beem Energy : entreprise, procédure de sauvegarde, gamme, avis clients publics, garantie, SAV et où acheter." url={URL} datePublished="2026-12-01" dateModified="2026-12-01" />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem Energy (marque)' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Beem Energy (marque)' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis marque</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">Beem Energy avis&nbsp;: la marque, ses kits, son SAV et sa situation en 2026</h1>
            <p className="text-lg text-charcoal-light leading-relaxed">Beem Energy vend le kit de marque le moins cher au watt du march&eacute; fran&ccedil;ais, mais l&apos;entreprise nantaise est en proc&eacute;dure de sauvegarde depuis novembre 2025, son kit phare est en pr&eacute;commande et son SAV concentre les critiques. Qui est Beem, ce qui est vraiment en vente aujourd&apos;hui, ce que disent les clients, ce que couvre la garantie et notre verdict produit par produit.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone"><span>1 d&eacute;cembre 2026</span><span>&middot;</span><span>11 min de lecture</span></div>
          </div>

          <div className="card-lg border-amber/30 bg-amber-pale/20 mb-10">
            <h2 className="font-bold text-amber-dark mb-3 text-lg">L&apos;essentiel en 30 secondes</h2>
            <ul className="space-y-2 text-sm text-charcoal-light">
              <li><strong>Les produits&nbsp;:</strong> le Beem On 500&nbsp;Wc ({BEEM_ON}) reste un tr&egrave;s bon rapport prix/puissance (retour sur investissement d&apos;environ {ROI_BEEM_ON}&nbsp;ans, Lyon sud).</li>
              <li><strong>La disponibilit&eacute;&nbsp;:</strong> au 1er d&eacute;cembre 2026, aucun kit Beem n&apos;est livrable imm&eacute;diatement sur le site officiel (pr&eacute;commande janvier 2027 ou rupture)&nbsp;; Leroy Merlin annonce le Beem On en 3 jours ouvr&eacute;s.</li>
              <li><strong>L&apos;entreprise&nbsp;:</strong> proc&eacute;dure de sauvegarde ouverte le 26 novembre 2025, toujours sans issue publi&eacute;e au BODACC.</li>
              <li><strong>Les clients&nbsp;:</strong> 4,4/5 sur Trustpilot (1 894 avis), mais les avis n&eacute;gatifs r&eacute;cents visent le SAV et les pannes d&apos;onduleur.</li>
              <li><strong>La garantie&nbsp;:</strong> 25 ans sur la fiche produit, 3 &agrave; 10 ans dans les CGV publi&eacute;es. Demandez l&apos;&eacute;crit.</li>
            </ul>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Qui est Beem Energy&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Beem (nom commercial Beem Energy) est une soci&eacute;t&eacute; par actions simplifi&eacute;e immatricul&eacute;e &agrave; Nantes le 29 mai 2019 (SIREN 851&nbsp;204&nbsp;297). Elle a &eacute;t&eacute; fond&eacute;e par Ralph Feghali, Arthur Kenzo et Pierre-Emmanuel Roger avec une id&eacute;e simple&nbsp;: des panneaux solaires que les particuliers installent eux-m&ecirc;mes et branchent sur une prise. Ses kits sont annonc&eacute;s &laquo;&nbsp;con&ccedil;us et assembl&eacute;s &agrave; Nantes&nbsp;&raquo;.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">La croissance a &eacute;t&eacute; financ&eacute;e par des lev&eacute;es de fonds successives&nbsp;: 7&nbsp;millions d&apos;euros en s&eacute;rie A (annonc&eacute;e en octobre 2021 par 360&nbsp;Capital), puis 20&nbsp;millions d&apos;euros en 2023 aupr&egrave;s d&apos;Alter Equity, 360&nbsp;Capital, BNP Paribas D&eacute;veloppement et Cathay Innovation, avec l&apos;objectif affich&eacute; d&apos;&eacute;quiper 500&nbsp;000 foyers d&apos;ici 2030. Depuis, Beem a &eacute;largi son offre &agrave; la batterie domestique (Beem Battery), aux panneaux de toiture pos&eacute;s par des installateurs (Beem Roof) et &agrave; la borne de recharge.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: '2019', l: 'Création (Nantes)' },
                  { v: '27 M€', l: 'Levés en 2021 et 2023' },
                  { v: '4,4/5', l: 'Trustpilot (1 894 avis)' },
                  { v: 'Sauvegarde', l: 'Depuis le 26/11/2025' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-4 bg-cream rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-amber-dark">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Situation financi&egrave;re&nbsp;: o&ugrave; en est la proc&eacute;dure de sauvegarde&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">C&apos;est la question que se posent la plupart des acheteurs, et elle compte pour un produit vendu avec une garantie longue. Voici les faits publi&eacute;s, dans l&apos;ordre&nbsp;:</p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-2 px-3 font-bold">Date</th>
                      <th className="text-left py-2 px-3 font-bold">&Eacute;v&eacute;nement</th>
                      <th className="text-left py-2 px-3 font-bold">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['26/11/2025', 'Ouverture d’une procédure de sauvegarde par le tribunal de commerce de Nantes, administrateur et mandataire judiciaire désignés', 'BODACC (12/12/2025)'],
                      ['22/01/2026', 'Beem invoque un recul de 42 % du marché du solaire résidentiel en un an (étude Enedis) et annonce un nouveau financement de ses investisseurs historiques, montant non communiqué', 'Le Journal des Entreprises'],
                      ['Avril 2026', 'Deux augmentations de capital (de 66 768 € à 155 729 € de capital social) et transfert du siège à Nantes (17 boulevard de Berlin)', 'BODACC (07/04 et 16/04/2026)'],
                      ['Mai 2026', 'Période d’observation prolongée de 6 mois à compter du 20 mai 2026 (échéance vers le 20 novembre 2026)', 'Publiée dans nos avis de novembre 2026 ; non retrouvée au BODACC'],
                      ['29/05 et 24/06/2026', 'Renvoi de la procédure vers le tribunal de commerce de Saint-Nazaire (ordonnance de la cour d’appel de Rennes, confirmée par jugement)', 'BODACC (30/07/2026)'],
                      ['01/12/2026', 'Aucune nouvelle annonce : ni plan de sauvegarde, ni clôture, ni redressement, ni liquidation', 'BODACC, consulté ce jour'],
                    ].map(([d, e, s], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3 font-mono text-xs whitespace-nowrap align-top">{d}</td>
                        <td className="py-2 px-3 text-charcoal-light align-top">{e}</td>
                        <td className="py-2 px-3 text-xs text-stone align-top">{s}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4"><strong>Ce que &ccedil;a veut dire&nbsp;:</strong> une sauvegarde n&apos;est pas une faillite. Elle prot&egrave;ge une entreprise qui n&apos;est pas en cessation de paiements pendant qu&apos;elle r&eacute;organise ses dettes, et l&apos;activit&eacute; continue (le site vend, les fiches produit sont &agrave; jour). Les augmentations de capital d&apos;avril 2026 confirment que les actionnaires ont remis de l&apos;argent. Mais l&apos;&eacute;ch&eacute;ance annonc&eacute;e de la p&eacute;riode d&apos;observation est pass&eacute;e et aucun jugement de sortie n&apos;est publi&eacute;&nbsp;: l&apos;issue n&apos;est pas connue.</p>
              <p className="text-charcoal-light leading-relaxed">Un concurrent de Beem affirme sur son blog que l&apos;entreprise serait sortie de la proc&eacute;dure&nbsp;; nous n&apos;en avons trouv&eacute; aucune trace dans les annonces l&eacute;gales. Avant un achat important, v&eacute;rifiez vous-m&ecirc;me le statut sur le BODACC ou aupr&egrave;s du greffe du tribunal de commerce de Saint-Nazaire.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La gamme Beem au 1er d&eacute;cembre 2026&nbsp;: ce qui est vraiment en vente</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Nous avons relev&eacute; le statut de chaque produit sur beemenergy.fr le 1er d&eacute;cembre 2026. Prix TTC issus de notre catalogue v&eacute;rifi&eacute;&nbsp;; notes tir&eacute;es de nos avis d&eacute;taill&eacute;s.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-2 px-3 font-bold">Produit</th>
                      <th className="text-left py-2 px-3 font-bold">Puissance</th>
                      <th className="text-left py-2 px-3 font-bold">Prix</th>
                      <th className="text-left py-2 px-3 font-bold">Statut</th>
                      <th className="text-left py-2 px-3 font-bold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {range.map((r, i) => (
                      <tr key={r.id} className={i === 0 ? 'bg-green-pale/30 font-semibold' : i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3"><Link href={r.href} className="text-green hover:underline">{r.name}</Link></td>
                        <td className="py-2 px-3">{r.power}</td>
                        <td className="py-2 px-3 whitespace-nowrap">{r.price}</td>
                        <td className="py-2 px-3 text-xs">{r.status}</td>
                        <td className="py-2 px-3">{r.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">Autrement dit&nbsp;: <strong>le Beem On 500&nbsp;Wc est aujourd&apos;hui le seul kit de balcon que Beem vend vraiment</strong>, et il est en pr&eacute;commande sur le site de la marque (Leroy Merlin, lui, annonce une livraison en 3 jours ouvr&eacute;s&nbsp;: voir plus bas). La date d&apos;exp&eacute;dition a gliss&eacute;&nbsp;: la fiche annon&ccedil;ait d&eacute;cembre 2026 en novembre, elle annonce janvier 2027 au 1er d&eacute;cembre. Le Beem Kit 300W (4 petits panneaux de 75&nbsp;Wc) n&apos;est disponible dans aucune de ses versions. La page du Beem On Duo renvoie une erreur 404 et ne figure plus dans le plan du site Beem&nbsp;: pour 1&nbsp;000&nbsp;Wc, on commande deux stations solo, au m&ecirc;me prix total.</p>
              <p className="text-charcoal-light leading-relaxed mt-4">Beem vend aussi des packs Beem On MAX (4 ou 6 stations) associ&eacute;s &agrave; une Beem Battery, &agrave; plusieurs milliers d&apos;euros, et des panneaux de toiture Beem Roof. Ces offres demandent un &eacute;lectricien ou un installateur et sortent du cadre du kit de balcon.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que disent les avis clients publics</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Nous n&apos;avons pas les kits en main&nbsp;: cette synth&egrave;se repose sur des sources publiques consult&eacute;es le 1er d&eacute;cembre 2026. Aucun avis n&apos;est reformul&eacute; au-del&agrave; de son th&egrave;me, et aucun client n&apos;est cit&eacute;.</p>

              <h3 className="text-lg font-bold mb-3">Trustpilot&nbsp;: 4,4/5, mais un SAV critiqu&eacute;</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">Sur la page <a href="https://fr.trustpilot.com/review/beemenergy.fr" target="_blank" rel="noopener" className="text-green hover:underline">Trustpilot de beemenergy.fr</a>, Beem obtient <span className="data-highlight">4,4/5</span> pour <span className="data-highlight">1 894 avis</span>&nbsp;: 79&nbsp;% de 5 &eacute;toiles, 11&nbsp;% de 4 &eacute;toiles, 3&nbsp;% de 3 &eacute;toiles et <strong>7&nbsp;% d&apos;avis &agrave; 1 ou 2 &eacute;toiles</strong>. Trustpilot indique que Beem invite r&eacute;guli&egrave;rement ses clients &agrave; laisser un avis et ne r&eacute;pond qu&apos;&agrave; environ 5&nbsp;% des avis n&eacute;gatifs. En octobre 2026, nous relevions 4,3/5 pour 1 821 avis&nbsp;: la note est stable.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Les avis positifs d&eacute;crivent surtout une installation simple et rapide, un panneau bien fini et une application claire. Les 20 avis &agrave; 1 ou 2 &eacute;toiles les plus r&eacute;cents (6 juillet au 30 novembre 2026) se r&eacute;partissent ainsi, selon notre classement par probl&egrave;me principal&nbsp;:</p>
              <div className="space-y-3 mb-4">
                {[
                  { t: 'Pannes d’onduleur ou du système (5 avis sur 20)', d: 'Kit hors service, baisse de production, mise à jour qui bloque un système à batterie, coupures répétées, installation qui disparaît de l’application. Le plus récent (30 novembre 2026) signale un échange d’onduleur sous garantie resté sans réponse.' },
                  { t: 'SAV injoignable ou sans suite (4 avis)', d: 'Téléphone qui ne répond pas, échanges par e-mail sans résolution, diagnostic laissé au client. C’est le grief qui revient aussi dans les autres catégories.' },
                  { t: 'Remboursements et retours (4 avis)', d: 'Retour refusé (dont un cas de panneaux inadaptés à une toiture en tuiles), acompte bloqué plusieurs mois après annulation, relances sans réponse.' },
                  { t: 'Production jugée décevante (2 avis)', d: 'Rendement estimé très inférieur aux promesses. L’orientation et l’ombrage expliquent souvent l’écart, mais les estimations de Beem sont plus optimistes que les nôtres (voir plus bas).' },
                  { t: 'Accueil commercial, livraison, démarches (5 avis)', d: 'Conseil commercial jugé expéditif, reprise d’un produit neuf refusée, carton endommagé sans suivi, attente du Consuel et du raccordement pour une installation en toiture.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-amber">
                    <h4 className="font-bold text-sm mb-1">{p.t}</h4>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mb-6">Une seconde page Trustpilot existe pour le domaine <a href="https://fr.trustpilot.com/review/www.beemenergy.com" target="_blank" rel="noopener" className="text-green hover:underline">beemenergy.com</a> (4,6/5, 170 avis non sollicit&eacute;s par Beem)&nbsp;: plus petite, elle va dans le m&ecirc;me sens sur la facilit&eacute; d&apos;installation.</p>

              <h3 className="text-lg font-bold mb-3">Associations de consommateurs</h3>
              <p className="text-charcoal-light leading-relaxed mb-4"><strong>UFC-Que Choisir</strong> a int&eacute;gr&eacute; le <a href="https://www.quechoisir.org/comparatif-kits-solaires-n131170/beem-on-solo-500-w-p290382/" target="_blank" rel="noopener" className="text-green hover:underline">Beem On Solo 500 W</a> &agrave; son comparatif de 22 kits solaires (fiche publi&eacute;e le 19 mai 2026, prix indicatif identique &agrave; celui de Beem), ainsi que l&apos;ancien Beem On 460 W et le Beem Kit 420 Wc. La note et l&apos;avis du testeur sont r&eacute;serv&eacute;s aux abonn&eacute;s&nbsp;: nous ne pouvons donc pas les citer.</p>
              <p className="text-charcoal-light leading-relaxed mb-6">En Belgique, <strong>Test-Achats</strong> a test&eacute; le <a href="https://www.test-achats.be/maison-energie/panneaux-solaires/comparateur-panneaux-solaires-plug-and-play/beem-on-solo-500w/173/131837" target="_blank" rel="noopener" className="text-green hover:underline">Beem On Solo 500W</a> en laboratoire. Le score est r&eacute;serv&eacute; aux membres, mais la fiche publique indique une <strong>puissance mesur&eacute;e en plein soleil de 439&nbsp;W</strong> pour 500&nbsp;W annonc&eacute;s. Un &eacute;cart de cet ordre est courant entre la puissance cr&ecirc;te mesur&eacute;e en conditions standard et la r&eacute;alit&eacute;&nbsp;: c&apos;est pour cela que nos calculs appliquent un coefficient de performance de 0,85.</p>

              <h3 className="text-lg font-bold mb-3">Forums</h3>
              <p className="text-charcoal-light leading-relaxed">Nous n&apos;avons pas trouv&eacute; de discussion de forum r&eacute;cente et document&eacute;e sur les kits Beem (forum Que Choisir compris). Nous ne citons donc aucun t&eacute;moignage de forum.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Garantie et SAV&nbsp;: ce qui est &eacute;crit, et o&ugrave;</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">C&apos;est le point qui nous a le plus surpris. Sur la fiche du Beem On, Beem annonce une <strong>garantie de 25 ans</strong>, 80&nbsp;% de la puissance nominale apr&egrave;s 25 ans et une &eacute;quipe qui r&eacute;pond &laquo;&nbsp;en moins de 24&nbsp;h les jours ouvr&eacute;s&nbsp;&raquo;. Mais les <a href="https://beemenergy.fr/pages/conditions-generales-de-vente" target="_blank" rel="noopener" className="text-green hover:underline">conditions g&eacute;n&eacute;rales de vente</a> publi&eacute;es sur le m&ecirc;me site (mise &agrave; jour du 19 ao&ucirc;t 2023) d&eacute;crivent autre chose&nbsp;:</p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-2 px-3 font-bold">&Eacute;l&eacute;ment</th>
                      <th className="text-left py-2 px-3 font-bold">Fiche produit Beem On</th>
                      <th className="text-left py-2 px-3 font-bold">CGV Beem (art. 10.2)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Garantie générale', '25 ans', '3 ans par défaut'],
                      ['Onduleur', 'Non détaillé', '10 ans pièces, remplacement sous 7 jours ouvrés après tests'],
                      ['Puissance des panneaux', '80 % après 25 ans', '90 % de la puissance nominale à 10 ans'],
                      ['Pièces de remplacement', 'Non détaillé', 'Beem peut fournir des modules d’occasion ou réparés'],
                    ].map(([a, b, c], i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-cream/50' : ''}>
                        <td className="py-2 px-3 font-semibold">{a}</td>
                        <td className="py-2 px-3 text-charcoal-light">{b}</td>
                        <td className="py-2 px-3 text-charcoal-light">{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">Il est possible qu&apos;un certificat de garantie propre au Beem On &eacute;tende ces dur&eacute;es&nbsp;: nous ne l&apos;avons pas trouv&eacute; en ligne. <strong>Demandez-le par &eacute;crit avant de payer</strong>, et gardez-le avec la facture.</p>
              <p className="text-charcoal-light leading-relaxed mb-4"><strong>Vos autres droits, eux, ne d&eacute;pendent pas de Beem&nbsp;:</strong> la garantie l&eacute;gale de conformit&eacute; de 2 ans est due par le vendeur (Beem si vous achetez sur beemenergy.fr, l&apos;enseigne si vous passez par un revendeur). Le droit de r&eacute;tractation est de 14 jours, avec un retour sous 15 jours dans l&apos;emballage d&apos;origine et en parfait &eacute;tat selon les CGV&nbsp;: gardez le carton.</p>
              <p className="text-charcoal-light leading-relaxed"><strong>Contacts SAV affich&eacute;s par Beem&nbsp;:</strong> support@beemenergy.com, le site support et l&apos;espace client. Un avis r&eacute;cent indique que tout doit passer par le site&nbsp;; si vous n&apos;obtenez pas de r&eacute;ponse, une mise en demeure &eacute;crite garde la trace de votre demande.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">O&ugrave; acheter un kit Beem, et &agrave; quel prix&nbsp;?</h2>
              <div className="space-y-3">
                {[
                  { t: 'Site officiel beemenergy.fr', d: `Beem On 500 Wc à ${BEEM_ON}, en précommande (expédition à partir de janvier 2027 au 1er décembre 2026). Livraison gratuite, paiement en 4 ou 10 fois sans frais. C’est la seule source où nous avons pu vérifier prix et statut aujourd’hui.` },
                  { t: 'Leroy Merlin', d: 'Beem On 500 Wc au même prix que chez Beem, avec une livraison à domicile annoncée en 3 jours ouvrés (facturée à partir de 29,90 €, retrait en magasin possible), relevé le 1er décembre 2026 pour notre avis du Beem On 500 Wc. C’est l’enseigne qui doit la garantie légale de 2 ans. Le configurateur Beem mentionne aussi une version de Beem Kit « Exclu Leroy Merlin », que nous n’avons pas vérifiée.' },
                  { t: 'Boulanger', d: 'Beem On 500 Wc référencé au même prix, mais indisponible en livraison comme en retrait lors de notre relevé du 12 octobre 2026.' },
                  { t: 'Hello Watt', d: 'Affiche le Beem On au même prix que Beem au 1er décembre 2026 ; nous n’avons pas pu confirmer un délai de livraison plus court que chez Beem.' },
                ].map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1">{p.t}</h3>
                    <p className="text-xs text-charcoal-light">{p.d}</p>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">Le prix est identique partout&nbsp;: l&apos;argument pour Leroy Merlin, c&apos;est le d&eacute;lai et la garantie l&eacute;gale port&eacute;e par une grande enseigne pendant 2 ans, ce qui compte davantage tant que la proc&eacute;dure de sauvegarde n&apos;est pas close. Tout le d&eacute;tail dans notre <Link href="/avis/beem-on-500w" className="text-green hover:underline">avis Beem On 500&nbsp;Wc</Link>.</p>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Un kit Beem serait-il rentable chez vous&nbsp;?</p>
              <p className="text-xs text-charcoal-light mb-3">Calculez votre retour sur investissement selon votre d&eacute;partement, votre orientation et votre budget.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict produit par produit</h2>
              <div className="space-y-3">
                {[
                  { href: '/avis/beem-on-500w', t: `Beem On 500 Wc : 8.5/10`, d: `Le meilleur prix au watt des kits de marque (${BEEM_ON} pour 500 Wc bifacial), ROI d'environ ${ROI_BEEM_ON} ans. Bémols : précommande jusqu'en janvier 2027 chez Beem (livré en quelques jours chez Leroy Merlin), panneau de près de 2 m, SAV à surveiller.` },
                  { href: '/avis/beem-on-duo-1000w', t: 'Beem On Duo 1000 Wc : 8/10', d: `Deux stations au prix de deux (${BEEM_DUO}), sans remise. Il faut deux prises, idéalement sur deux circuits. Page produit introuvable au 1er décembre 2026 : commandez deux stations solo.` },
                  { href: '/avis/beem-kit-300w', t: 'Beem Kit 300W : 7.5/10', d: `Le moins cher (${BEEM_KIT}, ROI d'environ ${ROI_KIT_300} ans), mais en rupture dans toutes ses versions. 4 petits panneaux, garantie de performance plus courte.` },
                  { href: '/avis/beem-on-460w', t: 'Beem On 460W : 8/10 (arrêté)', d: 'Bon produit en son temps, retiré du catalogue. Utile seulement si vous avez déjà une installation Beem à compléter.' },
                  { href: '/avis/beem-battery', t: 'Beem Battery : 6/10', d: `Batterie domestique ${BEEM_BATTERY}, posée par un électricien. Surdimensionnée et trop chère pour un kit de balcon.` },
                ].map((p, i) => (
                  <Link key={i} href={p.href} className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                    <h3 className="font-bold text-sm group-hover:text-green transition-colors">{p.t}</h3>
                    <p className="text-xs text-charcoal-light mt-1">{p.d}</p>
                  </Link>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">Pour comparer Beem &agrave; ses concurrents directs&nbsp;: <Link href="/comparatif/sunology-vs-beem" className="text-green hover:underline">Sunology vs Beem</Link>, <Link href="/comparatif/sunology-vs-beem" className="text-green hover:underline">Sunology PLAY vs Beem On 500 Wc</Link>, <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="text-green hover:underline">Zendure vs Sunology vs Beem</Link> et <Link href="/comparatif/kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go" className="text-green hover:underline">Beem vs Sunethic vs Sunology GO</Link>.</p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Beem, pour qui&nbsp;?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2">Bon choix si&hellip;</h3>
                  <ul className="space-y-2 text-sm text-charcoal-light">
                    <li>&rarr; Le prix au watt est votre premier crit&egrave;re</li>
                    <li>&rarr; Vous achetez chez Leroy Merlin, ou pouvez attendre une exp&eacute;dition en janvier 2027 chez Beem</li>
                    <li>&rarr; Vous avez la place pour un panneau de pr&egrave;s de 2&nbsp;m au sol, au mur ou sur un toit plat</li>
                    <li>&rarr; Vous compl&eacute;tez une installation Beem existante</li>
                                      </ul>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2">&Agrave; &eacute;viter si&hellip;</h3>
                  <ul className="space-y-2 text-sm text-charcoal-light">
                    {[
                      'Vous voulez un autre modèle que le Beem On 500 Wc tout de suite (Kit 300W en rupture, Duo introuvable)',
                      'Vous comptez sur un SAV réactif : c’est le reproche n° 1 des avis récents',
                      'La pérennité du fabricant sur 10 à 25 ans est décisive pour vous',
                      'Vous avez un petit balcon étroit (panneau de près de 2 m de haut)',
                      `Vous voulez une batterie abordable (Beem Battery ${BEEM_BATTERY}, pose comprise par un électricien)`,
                    ].map((point, i) => (
                      <li key={i} className="flex items-start gap-2"><span className="text-amber-dark font-bold">&#10007;</span><span>{point}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les alternatives disponibles maintenant</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Si vous ne voulez pas parier sur l&apos;issue de la proc&eacute;dure, deux kits de puissance comparable sont en stock chez des vendeurs fran&ccedil;ais&nbsp;:</p>
              <div className="space-y-3 mb-4">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1">Solarcoop Kit Essentiel 1 panneau&nbsp;: {SCOOP} pour 500&nbsp;Wc</h3>
                  <p className="text-xs text-charcoal-light">Quasiment le prix du Beem On, m&ecirc;me puissance, ROI d&apos;environ {ROI_SCOOP}&nbsp;ans. Vendu par une coop&eacute;rative (SCIC) du Rh&ocirc;ne, pose au sol avec lest. Prix v&eacute;rifi&eacute; le 17 novembre 2026.</p>
                </div>
              </div>
              <AffiliateCTA productName="Solarcoop Kit Essentiel 1 panneau" merchantName="Solarcoop" affiliateUrl={SOLARCOOP.essentiel1} label="Voir le kit Essentiel chez Solarcoop" variant="secondary" position="alternatives-solarcoop" price={SCOOP} />
              <div className="card border-l-4 border-l-green mt-6 mb-4">
                <h3 className="font-bold text-sm mb-1">Sunology PLAY&nbsp;: {PLAY} pour 515&nbsp;W</h3>
                <p className="text-xs text-charcoal-light">Plus cher que le Beem On (ROI d&apos;environ {ROI_PLAY}&nbsp;ans), mais disponible, avec WiFi int&eacute;gr&eacute; et sans proc&eacute;dure collective connue. Voir notre <Link href="/avis/sunology-play-2" className="text-green hover:underline">avis Sunology PLAY</Link>.</p>
              </div>
              <AffiliateCTA productName="Sunology PLAY" merchantName="Sunology" affiliateUrl={PRODUCTS['sunology-play'].url} label="Voir le Sunology PLAY" variant="secondary" position="alternatives-sunology" price={PLAY} />
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre avis sur la marque Beem</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">Sur le papier, Beem a eu raison avant tout le monde&nbsp;: un kit simple, fran&ccedil;ais, au meilleur prix au watt. Le Beem On 500&nbsp;Wc reste un tr&egrave;s bon produit, et la majorit&eacute; des clients se disent satisfaits de l&apos;installation et de l&apos;application.</p>
              <p className="text-charcoal-light leading-relaxed mb-4">Mais une marque, ce n&apos;est pas qu&apos;un panneau. Au 1er d&eacute;cembre 2026, Beem cumule trois signaux d&apos;alerte&nbsp;: une proc&eacute;dure de sauvegarde dont l&apos;issue n&apos;est pas publi&eacute;e, aucun kit de balcon livrable avant janvier 2027 sur son propre site, et des avis n&eacute;gatifs r&eacute;cents centr&eacute;s sur le SAV et les pannes d&apos;onduleur, avec tr&egrave;s peu de r&eacute;ponses de la marque. S&apos;y ajoute l&apos;&eacute;cart entre la garantie de 25 ans affich&eacute;e et les CGV.</p>
              <p className="text-charcoal-light leading-relaxed"><strong>Notre conseil&nbsp;:</strong> si le prix prime, le Beem On reste d&eacute;fendable, de pr&eacute;f&eacute;rence achet&eacute; chez Leroy Merlin (d&eacute;lai court, garantie l&eacute;gale port&eacute;e par l&apos;enseigne) et avec la garantie &eacute;crite de Beem en main. Si vous voulez produire cet hiver ou dormir tranquille sur le SAV, prenez une alternative en stock. Nous mettrons cette page &agrave; jour d&egrave;s qu&apos;un jugement sera publi&eacute;.</p>
            </section>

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
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Avis Beem On 500 Wc</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le kit phare de Beem en d&eacute;tail&nbsp;: fiche technique, ROI, points n&eacute;gatifs</p>
                </Link>
                <Link href="/comparatif/sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Sunology vs Beem&nbsp;: quel kit choisir&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les deux marques fran&ccedil;aises compar&eacute;es</p>
                </Link>
                <Link href="/blog/kit-solaire-plug-and-play-arnaque" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire plug-and-play&nbsp;: arnaque ou pas&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les promesses &agrave; v&eacute;rifier avant d&apos;acheter, toutes marques</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Notre classement des kits disponibles</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2"><strong>M&eacute;thodologie&nbsp;:</strong> marque analys&eacute;e (pas de test physique) &agrave; partir de sources consult&eacute;es le 1er d&eacute;cembre 2026&nbsp;: fiches et CGV de beemenergy.fr, annonces BODACC (SIREN 851&nbsp;204&nbsp;297), Le Journal des Entreprises (22/01/2026), 360&nbsp;Capital (s&eacute;rie A, 2021), Trustpilot (beemenergy.fr et beemenergy.com), UFC-Que Choisir et Test-Achats (parties publiques). Prix lus dans notre catalogue v&eacute;rifi&eacute;. ROI calcul&eacute; avec tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;%, Performance Ratio 0,85, Lyon sud.</p>
              <p className="text-xs text-stone leading-relaxed"><strong>Transparence&nbsp;:</strong> avis ind&eacute;pendant. Le lien Solarcoop est un lien affili&eacute;&nbsp;; d&apos;autres liens marchands peuvent l&apos;&ecirc;tre, sans incidence sur nos notes. <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.</p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
