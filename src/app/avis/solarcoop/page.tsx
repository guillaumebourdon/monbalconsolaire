import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';
import { SOLARCOOP } from '@/lib/affiliate';
import { productibleSite } from '@/lib/rentabilite-departements';
import { prefStat, KIT_WC } from '@/lib/regions';
import {
  KWH_PRICE_LABEL,
  KWH_INFLATION_LABEL,
  PANEL_DEGRADATION_LABEL,
  calculateProductionKwh,
  calculateFirstYearSavings,
  calculateROIYears,
} from '@/lib/pricing';
import { PRODUCTS, priceLabel, type ProductId } from '@/data/products';

// Page « avis marque » Solarcoop. Prix et puissances : products.ts ; ROI : pricing.ts (rien en dur).
// Sources : échanges avec Solarcoop (Michel Ollivier, Elisa Forgeard, Louis Villard, 20/10 → 23/11/2026 :
// prix, composition, garanties, livraison 50 €/commande, lest, relecture des fiches kits) ; solarcoop.fr
// consulté le 2 décembre 2026 (notre histoire, partenaires, boutique, FAQ, ressources, CGV, mentions légales).
const E1 = PRODUCTS['solarcoop-essentiel-1'];
const E2 = PRODUCTS['solarcoop-essentiel-2'];
const BALCON = PRODUCTS['solarcoop-kit-balcon'];
const SHIPPING_EUR = 50; // frais de livraison par commande (Solarcoop, 19/11/2026 ; boutique solarcoop.fr)
const SHARED_BY = 5; // exemple donné par Solarcoop : 50 € partagés à 5 = 10 € chacun

const fr = (n: number) => n.toLocaleString('fr-FR');
const sim = (id: ProductId, extra = 0) => {
  const p = PRODUCTS[id];
  const input = { kitPriceEur: p.priceEur + extra, kitPowerWc: p.powerWc };
  return {
    production: Math.round(calculateProductionKwh(input)),
    savings: Math.round(calculateFirstYearSavings(input)),
    roi: calculateROIYears(input),
    eurWc: Math.round((p.priceEur / p.powerWc) * 100) / 100,
  };
};
const e1 = sim('solarcoop-essentiel-1');
const e2 = sim('solarcoop-essentiel-2');
const balcon = sim('solarcoop-kit-balcon');
const balconSeul = sim('solarcoop-kit-balcon', SHIPPING_EUR);
const balconGroupe = sim('solarcoop-kit-balcon', SHIPPING_EUR / SHARED_BY);
const e1Seul = sim('solarcoop-essentiel-1', SHIPPING_EUR);
const e1Groupe = sim('solarcoop-essentiel-1', SHIPPING_EUR / SHARED_BY);
// Kit balcon posé à la verticale contre la rambarde : productible PVGIS 90° du Rhône (même calcul que /comparatif/kit-solaire-petit-budget).
const LYON = prefStat('69');
const balconVertical = {
  lossPct: Math.round((1 - LYON.e90 / LYON.e30) * 100),
  roi: calculateROIYears({ kitPriceEur: BALCON.priceEur, kitPowerWc: BALCON.powerWc, productibleKwhPerKwc: productibleSite((LYON.e90 * 1000) / KIT_WC) }),
};

const E1_PRICE = priceLabel('solarcoop-essentiel-1');
const E2_PRICE = priceLabel('solarcoop-essentiel-2');
const BALCON_PRICE = priceLabel('solarcoop-kit-balcon');

export const metadata: Metadata = withCanonicalOg({
  title: 'Solarcoop avis : kits solaires coopératifs et achat groupé',
  description: `Solarcoop avis : coopérative citoyenne qui livre toute la France, commandes groupées de kits solaires, kits de ${BALCON_PRICE} à ${E2_PRICE}, garanties, limites et verdict.`,
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/solarcoop',
  },
});

const faqData = [
  {
    question: 'Solarcoop est-elle une entreprise fiable ?',
    answer: `Solarcoop est une SCIC (société coopérative d'intérêt collectif) sous forme de SAS à capital variable, immatriculée au RCS de Lyon (897 862 066) et installée à Mornant, dans le Rhône. Elle est née en 2021. Ses associés sont des salariés, des usagers et des partenaires (entreprises, associations), avec la règle « 1 associé = 1 voix », et elle indique réinvestir 100 % de ses résultats. Elle vend des kits montés avec du matériel de marques connues (panneaux JA Solar, micro-onduleur Hoymiles). Nous n'avons pas trouvé d'avis clients indépendants en nombre suffisant pour juger son SAV.`,
  },
  {
    question: 'Comment fonctionne une commande groupée Solarcoop ?',
    answer: `Plusieurs personnes commandent ensemble avec un code de groupage, à demander par email à contact@solarcoop.fr. Seule condition : un seul lieu de livraison. Chacun commande et paie son kit en ligne, et les frais de livraison (${SHIPPING_EUR} € par commande) sont partagés : à ${SHARED_BY}, chacun paie ${SHIPPING_EUR / SHARED_BY} €. Les collectivités et les collectifs citoyens peuvent aussi organiser des livraisons groupées sur leur territoire, sans coût pour la collectivité. Le délai de livraison (3 à 4 semaines selon la FAQ de Solarcoop) court à partir de la clôture de la commande groupée.`,
  },
  {
    question: 'Quel kit Solarcoop choisir ?',
    answer: `En appartement, le Kit balcon (${BALCON.powerWc} Wc, ${BALCON_PRICE}) se fixe à la rambarde avec des colliers, sans perçage. Pour une terrasse, un jardin, un toit plat ou une marquise, le Kit Essentiel 1 panneau (${E1.powerWc} Wc, ${E1_PRICE}) est le plus rentable pour la plupart des foyers : retour sur investissement de ${fr(e1.roi)} ans selon notre méthode (Lyon, plein sud, ${KWH_PRICE_LABEL}). Le Kit Essentiel 2 panneaux (${E2.powerWc} Wc, ${E2_PRICE}) ne vaut le coup que si votre consommation de fond en journée est élevée : sinon, une partie de la production ne sera pas consommée.`,
  },
  {
    question: 'Quels sont les frais de livraison chez Solarcoop ?',
    answer: `${SHIPPING_EUR} € par commande, en plus du prix du kit (information confirmée par Solarcoop en novembre 2026). Sur un Kit balcon à ${BALCON_PRICE}, cela allonge le retour sur investissement de ${fr(balcon.roi)} à ${fr(balconSeul.roi)} ans ; partagés à ${SHARED_BY} dans une commande groupée, l'effet devient presque nul (${fr(balconGroupe.roi)} ans). Solarcoop ne livre qu'en France métropolitaine.`,
  },
  {
    question: 'Quelle garantie sur les kits Solarcoop ?',
    answer: 'Sur les kits Essentiel, Solarcoop nous a indiqué 25 ans de garantie sur les panneaux JA Solar et 12 ans sur le micro-onduleur Hoymiles HiFlow 800. Le Kit balcon est garanti 12 ans sur l\'ensemble. Attention : la FAQ de solarcoop.fr parle de 25 ans pour les modules et les micro-onduleurs, ce qui ne correspond pas aux fiches produit : fiez-vous à la fiche du kit et demandez une confirmation écrite. Le délai de rétractation est le délai légal de 14 jours.',
  },
  {
    question: 'Faut-il déclarer un kit Solarcoop à Enedis ?',
    answer: 'Oui, comme tout kit, et avant de le brancher : convention d\'autoconsommation sans injection (CACSI) si le kit ne doit rien injecter sur le réseau, sinon cession gratuite du surplus. Solarcoop recommande la CACSI et publie un guide de déclaration sur sa page Ressources. Le kit se branche après acceptation de la convention, ou 15 jours sans réponse après un dossier complet. Prévenez aussi votre assureur.',
  },
];

const kits = [
  {
    id: 'solarcoop-kit-balcon' as const,
    nom: 'Kit balcon',
    composition: '2 panneaux souples T-SUN de 200 Wc (noirs), micro-onduleur T-SUN MS-400 Wi-Fi, fixation à la rambarde par colliers de serrage',
    pose: 'Rambarde de balcon, à la verticale',
    garantie: '12 ans sur l’ensemble',
    prodAnnoncee: '350 à 550 kWh/an',
    calc: balcon,
  },
  {
    id: 'solarcoop-essentiel-1' as const,
    nom: 'Kit Essentiel 1 panneau',
    composition: '1 panneau JA Solar JAM60D41-500/LB (500 Wc, bifacial), micro-onduleur Hoymiles HiFlow 800, support réglable de 20 à 36°',
    pose: 'Terrasse, jardin, toit plat, façade ou marquise',
    garantie: '25 ans panneau, 12 ans micro-onduleur',
    prodAnnoncee: '450 à 700 kWh/an',
    calc: e1,
  },
  {
    id: 'solarcoop-essentiel-2' as const,
    nom: 'Kit Essentiel 2 panneaux',
    composition: '2 panneaux JA Solar JAM60D41-500/LB branchés en série sur un micro-onduleur Hoymiles HiFlow 800, 2 supports réglables de 20 à 36°',
    pose: 'Terrasse, jardin, toit plat, façade ou marquise',
    garantie: '25 ans panneaux, 12 ans micro-onduleur',
    prodAnnoncee: '900 à 1 400 kWh/an',
    calc: e2,
  },
];

export default function AvisSolarcoopPage() {
  return (
    <>
      <SchemaArticle
        title="Solarcoop avis : kits solaires coopératifs et achat groupé"
        description="Avis sur Solarcoop, coopérative citoyenne active dans toute la France : gouvernance, commandes groupées avec les collectifs et collectivités, kits et prix, garanties, limites et verdict."
        url="https://monbalconsolaire.fr/avis/solarcoop"
        datePublished="2026-12-02"
        dateModified="2026-12-03"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Solarcoop (marque)' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Solarcoop (marque)' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis marque</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Solarcoop avis&nbsp;: la coop&eacute;rative citoyenne des kits solaires en achat group&eacute;
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Solarcoop ne ressemble pas aux autres vendeurs de kits plug-and-play&nbsp;: c&apos;est une coop&eacute;rative, install&eacute;e dans le Rh&ocirc;ne mais active dans toute la France, qui travaille beaucoup avec des collectivit&eacute;s et des collectifs citoyens pour organiser des commandes group&eacute;es. Qui la gouverne, comment se passe un achat group&eacute;, ce que valent ses trois kits les plus simples, et pour qui c&apos;est un bon choix&nbsp;: notre analyse, sur documentation et &agrave; partir des informations que Solarcoop nous a transmises.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone flex-wrap">
              <span>2 d&eacute;cembre 2026 &middot; Mis &agrave; jour le 2 d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>9 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Notre avis en r&eacute;sum&eacute;</h2>
            <p className="text-charcoal-light text-sm leading-relaxed">
              Solarcoop vend des kits simples, avec du mat&eacute;riel de marques reconnues (JA Solar, Hoymiles), &agrave; des prix parmi les plus bas du march&eacute; au watt&nbsp;: {fr(e1.eurWc)}&nbsp;&euro;/Wc pour le Kit Essentiel 1 panneau. Son vrai point fort est ailleurs&nbsp;: une coop&eacute;rative &laquo;&nbsp;1 associ&eacute; = 1 voix&nbsp;&raquo;, des conseils gratuits avant l&apos;achat et des commandes group&eacute;es qui permettent &agrave; un quartier ou &agrave; une commune de s&apos;&eacute;quiper ensemble. <strong>Mais</strong> la livraison ({SHIPPING_EUR}&nbsp;&euro; par commande) n&apos;est pas incluse, les kits Essentiel demandent une fixation au sol ou un lest &agrave; pr&eacute;voir soi-m&ecirc;me, et nous n&apos;avons pas trouv&eacute; assez d&apos;avis clients ind&eacute;pendants pour juger le SAV.
            </p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Qui est Solarcoop&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Solarcoop est une <strong>SCIC</strong> (soci&eacute;t&eacute; coop&eacute;rative d&apos;int&eacute;r&ecirc;t collectif) sous forme de SAS &agrave; capital variable, immatricul&eacute;e au RCS de Lyon (897&nbsp;862&nbsp;066) et install&eacute;e au lieu-dit Corsenat, &agrave; Mornant (Rh&ocirc;ne). Elle travaille dans <strong>toute la France</strong>, en vente directe comme en commande group&eacute;e. Selon son site, elle &laquo;&nbsp;est n&eacute;e en 2021 de la volont&eacute; de citoyens et d&apos;acteurs engag&eacute;s&nbsp;&raquo;. Une pr&eacute;sentation de Solarcoop diffus&eacute;e en 2024 par le Parc naturel r&eacute;gional des Caps et Marais d&apos;Opale pr&eacute;cise que le projet a &eacute;t&eacute; initi&eacute; par les Centrales Villageoises du Pays Mornantais, avant la cr&eacute;ation de la SCIC en avril 2021. Son pr&eacute;sident est Michel Ollivier.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                La gouvernance est celle d&apos;une coop&eacute;rative&nbsp;: les associ&eacute;s sont des salari&eacute;s, des usagers et des partenaires (entreprises ou associations), et &laquo;&nbsp;chaque associ&eacute; a le m&ecirc;me pouvoir (1 associ&eacute; = 1 voix)&nbsp;&raquo;. Solarcoop indique que 100&nbsp;% de ses r&eacute;sultats sont r&eacute;investis dans son d&eacute;veloppement et non distribu&eacute;s aux associ&eacute;s. Elle est membre du r&eacute;seau CLER (R&eacute;seau pour la transition &eacute;nerg&eacute;tique) et affiche parmi ses engagements de conseiller honn&ecirc;tement plut&ocirc;t que de vendre &agrave; tout prix, de privil&eacute;gier des solutions fran&ccedil;aises ou europ&eacute;ennes quand c&apos;est possible et de participer &agrave; la lutte contre la pr&eacute;carit&eacute; &eacute;nerg&eacute;tique.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Au 2 d&eacute;cembre 2026, son site affiche 8&nbsp;000 clients, 100 installateurs partenaires, 11&nbsp;MWc install&eacute;s et une satisfaction de 4,9/5, mais aussi, ailleurs, &laquo;&nbsp;+1&nbsp;000 projets accompagn&eacute;s&nbsp;&raquo;. Ces chiffres ne sont pas dat&eacute;s et nous n&apos;avons pas pu les v&eacute;rifier de fa&ccedil;on ind&eacute;pendante. Au-del&agrave; des kits de balcon, Solarcoop vend des kits de 1 &agrave; 4 panneaux (sol, toiture, marquise), des batteries Hoymiles, un routeur solaire, des kits de seconde main, et propose des installations compl&egrave;tes par des artisans partenaires&nbsp;: ces offres ne sont pas analys&eacute;es ici.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Comment se passe une commande group&eacute;e</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                C&apos;est ce qui distingue Solarcoop. La coop&eacute;rative travaille avec des collectifs citoyens et des collectivit&eacute;s&nbsp;: le Parc naturel r&eacute;gional du Morvan t&eacute;moigne sur son site de &laquo;&nbsp;deux op&eacute;rations d&apos;achats group&eacute;s de kits Plug &amp; Play&nbsp;&raquo;, la commune de Loos-en-Gohelle (Pas-de-Calais) a publi&eacute; en f&eacute;vrier 2026 une pr&eacute;sentation des kits Solarcoop pour ses habitants, et le Parc naturel r&eacute;gional des Caps et Marais d&apos;Opale a organis&eacute; des commandes group&eacute;es de kits avec elle. Le principe est simple&nbsp;:
              </p>
              <ol className="space-y-3 mb-4">
                {[
                  'Un organisateur (collectif citoyen, association, commune, parc naturel régional) contacte Solarcoop à contact@solarcoop.fr et obtient un code de groupage.',
                  'Les habitants s’informent : Solarcoop propose des webinaires gratuits et un conseil personnalisé sur rendez-vous pour choisir le bon kit et le bon nombre de panneaux.',
                  'Chaque participant commande et paie son kit lui-même, en ligne, avec le code de groupage. La collectivité n’avance rien : l’opération ne lui coûte rien.',
                  `Tous les kits sont livrés à un seul et même endroit : c’est la seule condition. Les frais de livraison (${SHIPPING_EUR} € par commande) sont partagés entre les participants.`,
                  'Chacun repart avec son kit, l’installe et le déclare à Enedis avant de le brancher.',
                ].map((etape, i) => (
                  <li key={i} className="card border-l-4 border-l-green flex gap-4 items-start">
                    <span className="font-mono font-extrabold text-green text-lg leading-none">{i + 1}</span>
                    <span className="text-sm text-charcoal-light leading-relaxed">{etape}</span>
                  </li>
                ))}
              </ol>
              <p className="text-charcoal-light leading-relaxed mb-4">
                <strong>D&eacute;lais.</strong> Solarcoop annonce 3 &agrave; 4 semaines de livraison dans sa FAQ (ses CGV mentionnent 30 jours apr&egrave;s le paiement)&nbsp;; pour une commande group&eacute;e, le d&eacute;lai court &agrave; partir de la cl&ocirc;ture de la commande. Solarcoop ne d&eacute;crit pas d&apos;atelier de pose collectif&nbsp;: c&apos;est &agrave; l&apos;organisateur de pr&eacute;voir, s&apos;il le souhaite, une r&eacute;union de remise des kits.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                <strong>Ce que &ccedil;a change sur le prix.</strong> Le prix du kit est le m&ecirc;me en commande group&eacute;e&nbsp;: l&apos;&eacute;conomie porte sur la livraison. &Agrave; {SHARED_BY} participants, chacun paie {SHIPPING_EUR / SHARED_BY}&nbsp;&euro; au lieu de {SHIPPING_EUR}&nbsp;&euro;. Sur un Kit Essentiel 1 panneau, le retour sur investissement passe ainsi de {fr(e1Seul.roi)}&nbsp;ans (achat seul, livraison comprise) &agrave; {fr(e1Groupe.roi)}&nbsp;ans&nbsp;; sur le Kit balcon, de {fr(balconSeul.roi)} &agrave; {fr(balconGroupe.roi)}&nbsp;ans (Lyon, plein sud, panneau inclin&eacute;). Notre <Link href="/guide/achat-groupe-kit-solaire" className="text-green hover:underline">guide de l&apos;achat group&eacute; de kits solaires</Link> d&eacute;taille comment ces op&eacute;rations se d&eacute;roulent ailleurs en France.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les kits Solarcoop et leurs prix</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Nous avons analys&eacute; les trois kits les plus simples de la gamme. Prix et composition nous ont &eacute;t&eacute; transmis par Solarcoop en novembre 2026 et recoup&eacute;s avec les fiches de solarcoop.fr&nbsp;; Solarcoop a relu nos fiches de ces trois kits avant leur mise en ligne. Le retour sur investissement est calcul&eacute; avec notre m&eacute;thodologie standard (Lyon, plein sud, panneau inclin&eacute;, {KWH_PRICE_LABEL}), sans les frais de livraison.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Kit</th>
                      <th className="text-center p-3">Puissance</th>
                      <th className="text-center p-3">Prix</th>
                      <th className="text-center p-3">&euro;/Wc</th>
                      <th className="text-center p-3">Production (notre estimation)</th>
                      <th className="text-center p-3 rounded-tr-xl">ROI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kits.map((k, i) => (
                      <tr key={k.id} className={`border-b border-border-light ${i === 1 ? 'bg-green-pale/30' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3">
                          <div className="font-semibold">{k.nom}</div>
                          <div className="text-xs text-stone mt-1">{k.composition}. {k.pose}. Garantie&nbsp;: {k.garantie}.</div>
                        </td>
                        <td className="text-center p-3 font-mono">{fr(PRODUCTS[k.id].powerWc)}&nbsp;Wc</td>
                        <td className="text-center p-3 font-mono">{priceLabel(k.id)}</td>
                        <td className="text-center p-3 font-mono">{fr(k.calc.eurWc)}</td>
                        <td className="text-center p-3 font-mono">{fr(k.calc.production)}&nbsp;kWh/an<div className="text-xs text-stone font-sans">Solarcoop annonce {k.prodAnnoncee}</div></td>
                        <td className="text-center p-3 font-mono">{fr(k.calc.roi)}&nbsp;ans</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-3 text-sm text-charcoal-light leading-relaxed">
                <p>
                  <strong>Kit balcon ({BALCON_PRICE}).</strong> Pens&eacute; d&apos;abord pour les appartements&nbsp;: les deux panneaux souples se fixent &agrave; la rambarde avec des colliers de serrage (serflex), sans per&ccedil;age. Il se pose &agrave; la verticale&nbsp;: &agrave; Lyon, un panneau vertical produit environ {balconVertical.lossPct}&nbsp;% de moins sur l&apos;ann&eacute;e qu&apos;un panneau inclin&eacute; (PVGIS), et le retour sur investissement passe alors &agrave; environ {fr(balconVertical.roi)}&nbsp;ans. Il faut environ 2,5&nbsp;m de rambarde et une prise &agrave; port&eacute;e du c&acirc;ble de 5&nbsp;m.
                </p>
                <p>
                  <strong>Kit Essentiel 1 panneau ({E1_PRICE}).</strong> Un panneau de {E1.powerWc}&nbsp;Wc sur un support r&eacute;glable, dont l&apos;int&eacute;r&ecirc;t est de changer l&apos;inclinaison selon la saison. Le support doit &ecirc;tre fix&eacute; (Solarcoop recommande d&apos;abord des plots ou une dalle en b&eacute;ton, avec les per&ccedil;ages pr&eacute;vus dans le support) ou, &agrave; d&eacute;faut, lest&eacute; d&apos;au moins 80&nbsp;kg par panneau. Le lest n&apos;est pas inclus, car inutile pour une pose fix&eacute;e ou en marquise.
                </p>
                <p>
                  <strong>Kit Essentiel 2 panneaux ({E2_PRICE}).</strong> La version 2 panneaux du kit Essentiel&nbsp;: {E2.powerWc}&nbsp;Wc sur un micro-onduleur de {E2.inverterW}&nbsp;VA. Comme le rappelle Solarcoop, les panneaux n&apos;atteignent leur puissance cr&ecirc;te que dans des conditions rares et br&egrave;ves (ciel clair, soleil haut, basse temp&eacute;rature), donc ce micro-onduleur p&egrave;se peu sur la production annuelle. Le premier crit&egrave;re est le dimensionnement&nbsp;: un foyer avec une forte consommation de fond en journ&eacute;e consommera ses quelque {fr(e2.production)}&nbsp;kWh, un autre aura int&eacute;r&ecirc;t &agrave; n&apos;acheter qu&apos;un panneau. Notre ROI de {fr(e2.roi)}&nbsp;ans suppose 85&nbsp;% d&apos;autoconsommation.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime</h2>
              <div className="space-y-3">
                {[
                  { t: 'Une vraie coopérative', d: 'SCIC avec « 1 associé = 1 voix », usagers et salariés parmi les associés, résultats réinvestis. Pour qui veut savoir à qui profite son achat, c’est une différence réelle avec une marque financée par des fonds d’investissement.' },
                  { t: 'Des prix bas au watt', d: `${fr(e1.eurWc)} €/Wc pour le Kit Essentiel 1 panneau et ${fr(e2.eurWc)} €/Wc pour la version 2 panneaux : au niveau des kits les moins chers de nos comparatifs, avec des panneaux JA Solar et un micro-onduleur Hoymiles, deux marques très répandues.` },
                  { t: 'Le conseil avant l’achat', d: 'Webinaires gratuits, conseil personnalisé sur rendez-vous, guide de dimensionnement : Solarcoop pousse à acheter le bon nombre de panneaux plutôt que le plus gros kit. Elle se présente comme une « coopérative citoyenne installée dans le Rhône, conseils gratuits avant l’achat et service SAV humain ».' },
                  { t: 'Des commandes groupées qui ne coûtent rien à la collectivité', d: 'Chaque habitant commande et paie lui-même ; la commune ou le collectif n’a qu’à fixer un lieu de livraison. Un format facile à reprendre pour une association ou une petite commune.' },
                  { t: 'Les démarches prises au sérieux', d: 'Solarcoop recommande la déclaration CACSI à Enedis et publie un guide de déclaration, ainsi qu’une FAQ sur la mairie et l’assurance.' },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1 text-green">&#10003; {p.t}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName={E1.name} merchantName="Solarcoop" affiliateUrl={SOLARCOOP.essentiel1} label="Voir le Kit Essentiel 1 panneau chez Solarcoop" variant="secondary" position="after-pros" price={E1_PRICE} />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime moins</h2>
              <div className="space-y-3">
                {[
                  { t: `Livraison à ${SHIPPING_EUR} € par commande`, d: `Non incluse dans le prix affiché. Pour un Kit balcon acheté seul, c’est ${Math.round((SHIPPING_EUR / BALCON.priceEur) * 100)} % de plus. La commande groupée est la seule façon de la réduire.` },
                  { t: 'Des kits Essentiel à finir soi-même', d: 'Fixation au sol (plots ou dalle en béton) ou lest d’au moins 80 kg par panneau, non fourni : c’est logique pour une pose en marquise, mais à budgéter et à organiser pour une terrasse.' },
                  { t: 'Des informations de garantie qui divergent', d: 'Solarcoop nous a indiqué 12 ans sur le micro-onduleur des kits Essentiel, comme sa fiche produit ; sa FAQ parle de 25 ans pour les modules et les micro-onduleurs. Demandez la durée exacte par écrit avant d’acheter.' },
                  { t: 'Moins d’avis que les grandes marques', d: 'Solarcoop compte environ 120 avis Google, avec une note de 4,9/5 (chiffres communiqués par Solarcoop en décembre 2026) : c’est un très bon résultat, mais moins de recul que les milliers d’avis des grandes marques pour juger son SAV dans la durée.' },
                  { t: 'Le Kit balcon en pose verticale', d: `C’est ce qui le rend simple à poser, mais à la verticale il produit environ ${balconVertical.lossPct} % de moins qu’un panneau incliné à Lyon : comptez plutôt ${fr(balconVertical.roi)} ans de retour sur investissement.` },
                ].map((p) => (
                  <div key={p.t} className="card border-l-4 border-l-amber bg-amber-pale/10">
                    <h3 className="font-bold text-sm mb-1 text-amber-dark">&#9888; {p.t}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Un kit Solarcoop est-il rentable chez vous&nbsp;?</p>
              <p className="text-xs text-charcoal-light mb-3">Le calculateur propose les kits Solarcoop selon la place dont vous disposez, avec votre d&eacute;partement et votre orientation.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Rejoindre ou lancer une commande group&eacute;e</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Solarcoop ne publie pas de calendrier des commandes group&eacute;es en cours (v&eacute;rifi&eacute; sur solarcoop.fr le 2 d&eacute;cembre 2026). Pour en trouver une, renseignez-vous aupr&egrave;s de votre mairie, de votre intercommunalit&eacute;, de l&apos;espace conseil France R&eacute;nov&apos;, du parc naturel r&eacute;gional ou des collectifs citoyens d&apos;&eacute;nergie de votre secteur (Centrales Villageoises, coop&eacute;ratives locales), ou &eacute;crivez directement &agrave; Solarcoop.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Pour en lancer une, il suffit de quelques voisins, coll&egrave;gues ou membres d&apos;une association et d&apos;une adresse de livraison commune&nbsp;: demandez le code de groupage &agrave; <a href="mailto:contact@solarcoop.fr" className="text-green hover:underline">contact@solarcoop.fr</a> (t&eacute;l&eacute;phone&nbsp;: 04&nbsp;87&nbsp;64&nbsp;83&nbsp;88). Solarcoop n&apos;affiche pas de nombre minimum de participants. Pour un collectif, une r&eacute;union de remise des kits reste une bonne id&eacute;e&nbsp;: c&apos;est le moment de parler pose, prise &eacute;lectrique, copropri&eacute;t&eacute; et d&eacute;claration.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Apr&egrave;s la livraison, chaque participant doit d&eacute;clarer son kit &agrave; Enedis avant de le brancher&nbsp;: voir notre <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="text-green hover:underline">guide de la d&eacute;claration CACSI</Link>. En appartement, v&eacute;rifiez aussi le r&egrave;glement de copropri&eacute;t&eacute; (<Link href="/guide/panneau-solaire-copropriete" className="text-green hover:underline">notre guide copropri&eacute;t&eacute;</Link>).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Solarcoop, pour qui&nbsp;?</h2>
              <div className="space-y-3">
                {[
                  { t: 'Vous faites partie d’un collectif, d’une association ou d’une commune', d: 'La commande groupée est simple à organiser, ne coûte rien à l’organisateur et divise les frais de livraison.' },
                  { t: 'Vous avez une terrasse, un jardin ou un toit plat', d: `Le Kit Essentiel 1 panneau (${E1_PRICE}) est l’un des kits de 500 Wc les moins chers que nous ayons analysés, avec un support réglable.` },
                  { t: 'Vous voulez être conseillé avant d’acheter', d: 'Le conseil gratuit sur le dimensionnement évite le piège du kit trop gros pour votre consommation.' },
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
                  'Vous voulez un kit prêt à poser sans rien prévoir : les kits Essentiel demandent une fixation au sol ou un lest de 80 kg par panneau',
                  `Vous achetez un seul Kit balcon, seul : les ${SHIPPING_EUR} € de livraison pèsent lourd sur un kit à ${BALCON_PRICE}`,
                  'Votre consommation de fond en journée est faible et vous pensiez prendre 2 panneaux : un seul sera plus rentable',
                  'Vous habitez hors de France métropolitaine : Solarcoop n’y livre pas',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-sm text-charcoal-light">
                    <span className="text-amber-dark font-bold">&#10007;</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict sur Solarcoop</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Solarcoop est une coop&eacute;rative s&eacute;rieuse et coh&eacute;rente avec ce qu&apos;elle annonce&nbsp;: des kits sans fioritures, du mat&eacute;riel de marques connues, des prix bas au watt et un discours qui pousse &agrave; bien dimensionner plut&ocirc;t qu&apos;&agrave; vendre plus. Pour un collectif citoyen ou une commune qui veut organiser un achat group&eacute;, c&apos;est l&apos;un des partenaires les plus simples &agrave; mobiliser.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Les limites sont pratiques plut&ocirc;t que techniques&nbsp;: une livraison factur&eacute;e {SHIPPING_EUR}&nbsp;&euro;, des kits Essentiel &agrave; fixer ou lester soi-m&ecirc;me, et un SAV tr&egrave;s bien not&eacute; (4,9/5 sur environ 120 avis Google), avec moins de recul que pour les grandes marques. Notre choix dans la gamme&nbsp;: le Kit Essentiel 1 panneau ({E1_PRICE}, {fr(e1.roi)}&nbsp;ans de retour sur investissement) si vous avez de la place au sol, le Kit balcon ({BALCON_PRICE}) en appartement. Pour comparer avec les autres marques, voir notre{' '}
                <Link href="/comparatif/meilleur-kit-solaire-terrasse-2026" className="text-green hover:underline">comparatif des kits pour terrasse</Link> et notre{' '}
                <Link href="/comparatif/kit-solaire-petit-budget" className="text-green hover:underline">comparatif des kits petit budget</Link>.
              </p>
            </section>

            <AffiliateCTA productName={BALCON.name} merchantName="Solarcoop" affiliateUrl={SOLARCOOP.kitBalcon} label="Voir le Kit balcon chez Solarcoop" variant="box" position="footer-box" price={BALCON_PRICE} />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between gap-4">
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
                <Link href="/guide/achat-groupe-kit-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Achat group&eacute; de kits solaires&nbsp;: comment &ccedil;a marche</h3>
                  <p className="text-xs text-charcoal-light mt-1">Qui organise, les &eacute;tapes, les prix constat&eacute;s et la rentabilit&eacute;</p>
                </Link>
                <Link href="/comparatif/meilleur-kit-solaire-terrasse-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire pour terrasse 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les kits Essentiel face &agrave; Beem, Sunology, Zendure et Jackery</p>
                </Link>
                <Link href="/comparatif/kit-solaire-petit-budget" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleur kit solaire petit budget&nbsp;: moins de 400&nbsp;&euro;</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le Kit balcon Solarcoop face au Sunology GO et aux kits Beem</p>
                </Link>
                <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;claration CACSI Enedis pas &agrave; pas</h3>
                  <p className="text-xs text-charcoal-light mt-1">La d&eacute;marche obligatoire avant de brancher son kit</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed mb-2">
                <strong>Sources&nbsp;:</strong> informations transmises par Solarcoop entre octobre et novembre 2026 (prix, composition et garanties des kits, frais de livraison, fixation et lest, r&eacute;f&eacute;rence des panneaux)&nbsp;; solarcoop.fr consult&eacute; le 2 d&eacute;cembre 2026 (pages Notre histoire, Partenaires, Boutique, FAQ, Ressources, fiches produit, CGV et mentions l&eacute;gales)&nbsp;; pr&eacute;sentations de Solarcoop publi&eacute;es par le Parc naturel r&eacute;gional des Caps et Marais d&apos;Opale (2024, 2025) et la commune de Loos-en-Gohelle (f&eacute;vrier 2026). Les chiffres de clients, d&apos;installateurs, de puissance install&eacute;e et de satisfaction sont des d&eacute;clarations de Solarcoop, non v&eacute;rifi&eacute;es de fa&ccedil;on ind&eacute;pendante.
              </p>
              <p className="text-xs text-stone leading-relaxed mb-2">
                <strong>M&eacute;thodologie&nbsp;:</strong> analyse sur documentation, sans test physique des kits. ROI calcul&eacute; avec le tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;%, Performance Ratio 0,85, Lyon sud, via <code>src/lib/pricing.ts</code>&nbsp;; pose verticale du Kit balcon&nbsp;: productible PVGIS &agrave; 90&deg; de la pr&eacute;fecture du Rh&ocirc;ne.{' '}
                <Link href="/methodologie" className="text-green hover:underline">Notre m&eacute;thodologie</Link>.
              </p>
              <p className="text-xs text-stone leading-relaxed">
                <strong>Transparence&nbsp;:</strong> cet avis est ind&eacute;pendant. Les liens vers solarcoop.fr sont des liens d&apos;affiliation&nbsp;: si vous achetez, nous touchons une commission, sans surco&ucirc;t pour vous. Solarcoop ne nous a pas pay&eacute;s pour cet article et n&apos;en a pas valid&eacute; le verdict.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
