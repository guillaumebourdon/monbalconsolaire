import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { KWH_PRICE_LABEL, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL, calculateROIYears, calculateFirstYearSavings, calculateProductionKwh } from '@/lib/pricing';
import { PRODUCTS, priceLabel } from '@/data/products';
import { BUY } from '@/lib/affiliate';
import { AffLink } from '@/components/ui/AffLink';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';

/**
 * Page « avis marque » Zendure (01/12/2026).
 * - Prix des produits présents dans src/data/products.ts : lus via priceLabel().
 * - Produits absents de products.ts (1600 AC+, 2400 AC+, 2400 Pro, 800 Pro, Mix au détail) :
 *   prix et disponibilité relevés sur zendure.fr/products/<handle>.js le 01/12/2026, datés dans la page.
 * - ROI : pricing.ts, mêmes hypothèses que /avis/zendure-solarflow-800-pro-2 (pack 959 €, 2 × 500 W, batterie).
 */
const PRO2 = PRODUCTS['zendure-solarflow-800-pro-2'];
const PRO2_PRICE = priceLabel('zendure-solarflow-800-pro-2');
const PLUS_PRICE = priceLabel('zendure-solarflow-800-plus');
const MIX_PRICE = priceLabel('zendure-solarflow-mix');
const AC1600_PRICE = priceLabel('zendure-solarflow-1600-ac-plus');
const AC2400_PRICE = priceLabel('zendure-solarflow-2400-ac-plus');
const PRO2400_PRICE = priceLabel('zendure-solarflow-2400-pro');
const MIX4000AC_PRICE = priceLabel('zendure-solarflow-4000-mix-ac-plus');
const MIX4000PRO_PRICE = priceLabel('zendure-solarflow-4000-mix-pro');
const PRO800_PRICE = priceLabel('zendure-solarflow-800-pro');

const PACK = { kitPriceEur: 959, kitPowerWc: 1000, hasBattery: true };
const PACK_PROD = calculateProductionKwh(PACK).toLocaleString('fr-FR');
const PACK_SAVINGS = Math.round(calculateFirstYearSavings(PACK)).toLocaleString('fr-FR');
const PACK_ROI = calculateROIYears(PACK).toLocaleString('fr-FR');

const CHECKED = '1er décembre 2026';

export const metadata: Metadata = withCanonicalOg({
  title: 'Zendure avis 2026 : marque, gamme, SAV, prix et verdict',
  description: 'Zendure avis 2026 : qui est la marque, gamme SolarFlow en stock ou épuisée, garantie, SAV, avis Trustpilot et presse, prix et verdict par produit.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/avis/zendure',
  },
});

const faqData = [
  {
    question: 'Zendure est-elle une marque fiable ?',
    answer: 'Sur le matériel, les tests de presse publiés en 2026 sont plutôt bons : 8,5/10 pour le SolarFlow 2400 AC+ chez Tom’s Guide (8 avril 2026), 8/10 pour le SolarFlow 2400 Pro chez Clubic (25 octobre 2026), avec des réserves sur la documentation, la chaleur et les premières versions du logiciel. Côté clients, les avis sont contrastés : 4,6/5 sur la page Trustpilot de zendure.fr (459 avis), 4,1/5 sur celle de zendure.com (1 140 avis, dont 34 % d’une étoile), consultées le 1er décembre 2026. Les plaintes portent surtout sur le délai des remplacements sous garantie et certaines mises à jour du firmware.',
  },
  {
    question: 'Zendure est-elle une marque chinoise ?',
    answer: 'Zendure se présente comme une entreprise fondée en 2017, avec des implantations dans la Silicon Valley, la région de la Grande Baie en Chine, au Japon et en Allemagne. Ses produits sont fabriqués en Chine, dans une usine à Shenzhen que la marque a fait visiter à la presse en février 2026. En France, la boutique zendure.fr est exploitée par Zendure DE GmbH, société allemande basée à Düsseldorf, d’après ses conditions générales de vente.',
  },
  {
    question: 'Où acheter Zendure en France ?',
    answer: 'Sur la boutique officielle zendure.fr (vendeur : Zendure DE GmbH), qui affiche la livraison offerte et une garantie de prix de 30 jours. Zendure indique que sa garantie couvre aussi les achats faits sur ses boutiques Amazon et chez ses revendeurs agréés. Un code de -8 % (AF5E24) est valable sur une partie de la gamme jusqu’au 4 janvier 2027, à vérifier au panier.',
  },
  {
    question: 'Quelle est la garantie Zendure ?',
    answer: 'Les fiches des SolarFlow 1600 AC+, 2400 AC+, 2400 Pro et de la gamme Mix affichent une garantie de 10 ans (consultées le 1er décembre 2026) ; la fiche du SolarFlow 800 Pro 2 n’indique pas de durée à cette date. En garantie, Zendure remplace le produit défectueux par un modèle reconditionné d’usine de valeur égale ou supérieure, ou par un neuf s’il n’en a pas. Les retours sont acceptés 30 jours après réception (au lieu des 14 jours légaux), mais hors défaut, les frais de retour d’une grosse batterie sont à votre charge : 150 à 250 € selon Zendure.',
  },
  {
    question: 'Quel Zendure choisir pour un balcon ?',
    answer: `Le SolarFlow 800 Pro 2 : batterie 1,92 kWh et onduleur 800 W dans un seul boîtier, avec une sortie de secours de 1 000 W. Il coûte ${PRO2_PRICE} seul ou 959 € en pack avec 2 panneaux (prix relevés sur zendure.fr le 1er décembre 2026). Le SolarFlow 800 Plus, moins cher, est épuisé sur toutes ses versions. Les 1600 AC+ et 2400 AC+ n’ont pas d’entrée solaire : ils se couplent à un kit déjà en place. La gamme Mix (à partir de ${MIX_PRICE}) vise la maison, pas le balcon.`,
  },
  {
    question: 'Le SAV Zendure répond-il ?',
    answer: 'D’après les avis Trustpilot consultés le 1er décembre 2026, les deux expériences coexistent : réponses rapides et remplacements en une semaine pour une partie des clients, attentes longues et relances répétées pour d’autres. Trustpilot signale que Zendure ne répond pas aux avis négatifs sur sa page zendure.com. La procédure officielle demande le numéro de commande, une vidéo ou des photos du défaut et vos coordonnées ; Zendure annonce une étude du dossier sous 1 à 2 jours ouvrables.',
  },
];

type Row = { name: string; usage: string; price: string; status: string; buyable: boolean; href?: string; note?: string };

const gamme: Row[] = [
  { name: 'SolarFlow 800 Pro 2', usage: 'Balcon : onduleur 800 W + batterie 1,92 kWh, 4 MPPT, secours 1 000 W', price: `${PRO2_PRICE} seul, 959 € en pack 2 panneaux`, status: 'En stock', buyable: true, href: '/avis/zendure-solarflow-800-pro-2', note: '8/10' },
  { name: 'SolarFlow 1600 AC+', usage: 'Batterie 1,92 kWh à coupler en AC à un kit existant (pas d’entrée solaire)', price: `${AC1600_PRICE} seul`, status: 'En stock', buyable: true },
  { name: 'SolarFlow 2400 AC+', usage: 'Batterie 2,4 kWh à coupler en AC (pas d’entrée solaire), extensible à 16,8 kWh', price: `${AC2400_PRICE} seul`, status: 'En stock', buyable: true },
  { name: 'SolarFlow 2400 Pro', usage: 'Batterie 2,4 kWh avec 4 MPPT (entrée solaire directe), extensible', price: `${PRO2400_PRICE} seul`, status: 'En stock', buyable: true },
  { name: 'SolarFlow 3000 / 4000 Mix AC+', usage: 'Stockage résidentiel 8 kWh, pour maison avec installation existante', price: `${MIX_PRICE} / ${MIX4000AC_PRICE}`, status: 'En stock', buyable: true, href: '/avis/zendure-solarflow-mix', note: '8/10' },
  { name: 'SolarFlow 4000 Mix Pro', usage: 'Stockage résidentiel 8 kWh avec entrées solaires directes', price: MIX4000PRO_PRICE, status: 'En stock', buyable: true, href: '/avis/zendure-solarflow-mix' },
  { name: 'SolarFlow 800 Plus', usage: 'Balcon : onduleur 800 W + batterie 1,92 kWh, sans secours', price: `${PLUS_PRICE} (dernier prix affiché)`, status: 'Épuisé', buyable: false, href: '/avis/zendure-solarflow', note: '8,5/10' },
  { name: 'SolarFlow 800 Pro', usage: 'Balcon : onduleur 800 W + batterie 1,92 kWh (génération précédente)', price: `${PRO800_PRICE} (dernier prix affiché)`, status: 'Épuisé', buyable: false },
  { name: 'SolarFlow 2400 AC', usage: 'Batterie à couplage AC, remplacée par le 2400 AC+', price: '—', status: 'Épuisé', buyable: false },
  { name: 'SolarFlow 800, Hyper 2000, Hub 2000 (kits)', usage: 'Anciennes générations (onduleur ou hub + batteries séparées)', price: '—', status: 'Épuisé', buyable: false },
];

const aime = [
  {
    titre: 'Le stockage de balcon parmi les moins chers au kWh',
    detail: `Zendure a fait baisser le prix d’entrée du stockage plug-and-play : le SolarFlow 800 Plus coûtait ${PLUS_PRICE} pour 1,92 kWh (281 €/kWh) avant sa rupture, et son successeur le 800 Pro 2 est à ${PRO2_PRICE} (312 €/kWh). Seuls le Jackery SolarVault 3 Pro et le Bluetti Balco 260 font mieux sur ce critère dans nos comparatifs (~285 €/kWh).`,
  },
  {
    titre: 'Batteries LiFePO4 et gamme extensible',
    detail: 'Toute la gamme SolarFlow actuelle utilise la chimie LiFePO4, la plus stable pour un cyclage quotidien. Les boîtiers acceptent des batteries supplémentaires (AB2000L sur la série 800 et le 1600 AC+, AB3000L sur la série 2400) : jusqu’à 11,5 kWh sur le 800 Pro 2 et 16,8 kWh sur les 2400, d’après les configurations proposées sur zendure.fr.',
  },
  {
    titre: 'Une application qui pilote vraiment la batterie',
    detail: 'Plages heures pleines/creuses, couplage à un compteur (Smart Meter 3CT-S, Shelly) pour viser l’injection zéro, mode IA « Zenki ». Tom’s Guide relève 16 fournisseurs français préréglés dans l’app. Depuis août 2026, l’offre à prix dynamique du fournisseur Sobry y est intégrée (partenariat annoncé le 6 août 2026).',
  },
  {
    titre: 'Garantie de 10 ans affichée sur la gamme récente',
    detail: 'Les fiches des 1600 AC+, 2400 AC+, 2400 Pro et Mix annoncent 10 ans (zendure.fr, consulté le 1er décembre 2026). C’est au niveau des meilleurs du secteur pour une batterie de balcon. Seule réserve : la fiche du 800 Pro 2 n’affiche pas de durée à cette date.',
  },
  {
    titre: 'Retours acceptés 30 jours, prix garanti 30 jours',
    detail: 'Zendure prolonge le délai de rétractation à 30 jours après réception (14 jours imposés par la loi) et rembourse la différence si le prix baisse dans les 30 jours, d’après les conditions affichées sur zendure.fr.',
  },
];

const aimeMoins = [
  {
    titre: 'Une gamme qui change vite',
    detail: 'Au 1er décembre 2026, zendure.fr n’a plus aucune variante disponible des SolarFlow 800, Hyper 2000, 800 Pro, 2400 AC et 800 Plus, remplacés par de nouvelles références (le 800 Plus a basculé en rupture autour du 20 novembre 2026). Pour l’acheteur, ça veut dire des avis et des tutoriels vite datés, et une question ouverte sur la durée du suivi logiciel des anciens modèles.',
  },
  {
    titre: 'Des mises à jour du firmware parfois douloureuses',
    detail: 'Sur le forum officiel, plusieurs fils décrivent des comportements modifiés après une mise à jour (prise hors réseau du 2400 AC après la version 1.0.19.0, par exemple), et Zendure a publié un correctif après la mise à jour de juin pour les séries 800 et 2400. Tom’s Guide a aussi constaté une décharge à 2 % malgré une réserve réglée à 15 % sur les premiers cycles du 2400 AC+.',
  },
  {
    titre: 'Un SAV inégal selon les témoignages',
    detail: 'Sur Trustpilot, 34 % des 1 140 avis de la page zendure.com sont à une étoile (contre 5 % sur la page zendure.fr) : remplacements sous garantie longs, relances sans réponse, litiges sur la couverture. En garantie, le produit est remplacé par un modèle reconditionné d’usine quand il y en a en stock.',
  },
  {
    titre: 'Retour hors défaut coûteux',
    detail: 'Les 30 jours de retour ont une limite pratique : pour une grosse batterie renvoyée sans défaut, Zendure indique des frais de transport de 150 à 250 € à la charge du client, et un remboursement ajusté selon l’état du produit.',
  },
  {
    titre: 'Prix barrés très élevés',
    detail: `Le 800 Pro 2 est affiché ${PRO2_PRICE} « au lieu de » 979 €. Nous ne l’avons jamais vu vendu à 979 € depuis nos premiers relevés (18 novembre 2026) : jugez sur le prix payé et comparez au kWh stocké, pas au pourcentage de remise.`,
  },
];

export default function ZendureMarqueAvisPage() {
  return (
    <>
      <SchemaArticle
        title="Zendure avis 2026 : marque, gamme, SAV, prix et verdict"
        description="Avis sur la marque Zendure : entreprise, gamme SolarFlow en stock ou épuisée, garantie, SAV, avis publics, prix et verdict par produit."
        url="https://monbalconsolaire.fr/avis/zendure"
        datePublished="2026-12-01"
        dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Avis', href: '/avis' }, { label: 'Zendure' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Avis', href: '/avis' }, { label: 'Zendure' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Avis marque</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Zendure avis 2026&nbsp;: la marque, sa gamme, son SAV et notre verdict
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Zendure est devenu en deux ans l&apos;une des marques les plus cit&eacute;es pour les batteries de balcon en France. Qui est derri&egrave;re, quels mod&egrave;les sont vraiment en vente aujourd&apos;hui, que disent les clients et la presse, et lequel choisir&nbsp;? Synth&egrave;se de nos avis d&eacute;taill&eacute;s, avec des prix et une disponibilit&eacute; v&eacute;rifi&eacute;s sur zendure.fr le {CHECKED}.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>Mis &agrave; jour le 1er d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>12 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">Notre avis sur Zendure en 30 secondes</h2>
            <p className="text-charcoal-light text-sm leading-relaxed">
              Zendure propose l&apos;un des meilleurs rapports prix/stockage du march&eacute; du balcon, avec une application qui pilote r&eacute;ellement la batterie (heures creuses, compteur, injection z&eacute;ro). Les tests de presse de 2026 sont bons (8 &agrave; 8,5/10). Les points faibles sont ailleurs&nbsp;: une gamme renouvel&eacute;e tr&egrave;s vite (le 800 Plus que nous recommandions est &eacute;puis&eacute;), des mises &agrave; jour logicielles qui ont parfois cr&eacute;&eacute; des bugs, et un SAV jug&eacute; s&eacute;v&egrave;rement par une partie des clients.
            </p>
            <p className="text-charcoal-light text-sm leading-relaxed mt-3">
              Pour un balcon, le mod&egrave;le &agrave; regarder aujourd&apos;hui est le <Link href="/avis/zendure-solarflow-800-pro-2" className="text-green hover:underline font-semibold">SolarFlow 800 Pro 2</Link> ({PRO2_PRICE} seul, 959&nbsp;&euro; en pack avec 2 panneaux)&nbsp;: retour sur investissement d&apos;environ {PACK_ROI}&nbsp;ans en pack avec notre m&eacute;thode standard.
            </p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Qui est Zendure&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Zendure se pr&eacute;sente comme une entreprise <strong>fond&eacute;e en 2017</strong>, implant&eacute;e dans la Silicon Valley, dans la r&eacute;gion de la Grande Baie en Chine, au Japon et en Allemagne, et dirig&eacute;e par son fondateur Bryan Liu (communiqu&eacute; du 6 ao&ucirc;t 2026). Ses produits sont fabriqu&eacute;s en Chine&nbsp;: en f&eacute;vrier 2026, la marque a fait visiter &agrave; la presse et &agrave; ses partenaires une nouvelle usine &agrave; Shenzhen, et a pr&eacute;sent&eacute; Han&apos;s Laser Technology comme nouveau partenaire industriel et financier apr&egrave;s une ann&eacute;e difficile avec un fournisseur d&eacute;faillant (Tom&apos;s Guide, 16 f&eacute;vrier 2026). La fabrication des panneaux est sous-trait&eacute;e.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                <strong>En France</strong>, la boutique zendure.fr est exploit&eacute;e par <strong>Zendure DE GmbH</strong>, soci&eacute;t&eacute; allemande dont l&apos;adresse indiqu&eacute;e est &agrave; D&uuml;sseldorf (conditions g&eacute;n&eacute;rales de vente et mentions du site). Nous n&apos;avons pas trouv&eacute; de filiale fran&ccedil;aise ni d&apos;adresse de SAV en France&nbsp;: les retours passent par un &laquo;&nbsp;entrep&ocirc;t partenaire&nbsp;&raquo; communiqu&eacute; au cas par cas. L&apos;Europe est aujourd&apos;hui le seul march&eacute; de la marque, avec la France, l&apos;Allemagne et les Pays-Bas comme priorit&eacute;s.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                <strong>Actualit&eacute; 2026</strong>&nbsp;: lancement des SolarFlow 2400 Pro, 2400 AC+ et 1600 AC+ (f&eacute;vrier), de la gamme r&eacute;sidentielle SolarFlow Mix (avril), partenariat avec le fournisseur &agrave; prix dynamique Sobry int&eacute;gr&eacute; &agrave; l&apos;application (ao&ucirc;t), puis rupture du SolarFlow 800 Plus sur zendure.fr (constat&eacute;e le 20 novembre) et arriv&eacute;e du 800 Pro 2.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La gamme Zendure en d&eacute;cembre 2026&nbsp;: en vente, &eacute;puis&eacute;s, remplac&eacute;s</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Disponibilit&eacute; et prix (bo&icirc;tier seul, sans panneaux sauf mention) relev&eacute;s sur zendure.fr le {CHECKED}. Les notes renvoient &agrave; nos avis d&eacute;taill&eacute;s quand il en existe un.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-2 text-left font-bold">Mod&egrave;le</th>
                      <th className="p-2 text-left font-bold">Pour quoi faire</th>
                      <th className="p-2 text-left font-bold">Prix</th>
                      <th className="p-2 text-left font-bold">Dispo</th>
                      <th className="p-2 text-left font-bold">Notre avis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gamme.map((r, i) => (
                      <tr key={r.name} className={`border-b border-border-light ${i === 0 ? 'bg-green-pale/30 font-semibold' : i % 2 === 0 ? 'bg-cream/50' : ''}`}>
                        <td className="p-2 font-semibold">{r.name}</td>
                        <td className="p-2">{r.usage}</td>
                        <td className="p-2 font-mono">{r.price}</td>
                        <td className={`p-2 font-semibold ${r.buyable ? 'text-green' : 'text-amber-dark'}`}>{r.status}</td>
                        <td className="p-2">
                          {r.href ? (
                            <Link href={r.href} className="text-green hover:underline">{r.note ? `${r.note} →` : 'Lire →'}</Link>
                          ) : (
                            <span className="text-stone">Pas d&apos;avis d&eacute;taill&eacute;</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">
                Pack 800 Pro 2&nbsp;: 959&nbsp;&euro; avec 2 panneaux bifaciaux, 899&nbsp;&euro; avec 2 panneaux de 450&nbsp;W. Les mod&egrave;les &laquo;&nbsp;AC+&nbsp;&raquo; n&apos;ont pas d&apos;entr&eacute;e solaire&nbsp;: ils se branchent en courant alternatif &agrave; c&ocirc;t&eacute; d&apos;un kit ou d&apos;une installation d&eacute;j&agrave; en place (ESS News, 10 f&eacute;vrier 2026). Les SolarFlow 800 Plus, 800 Pro, 2400 AC et les anciens kits Hyper 2000 et Hub 2000 sont affich&eacute;s sans aucune variante disponible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime chez Zendure</h2>
              <div className="space-y-3">
                {aime.map((p) => (
                  <div key={p.titre} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1 text-green">{p.titre}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA productName="Zendure SolarFlow 800 Pro 2" merchantName="Zendure" affiliateUrl={BUY.solarflow800Pro2.url} label="Voir le SolarFlow 800 Pro 2 sur Zendure" variant="secondary" position="after-pros" />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce qu&apos;on aime moins</h2>
              <div className="space-y-3">
                {aimeMoins.map((p) => (
                  <div key={p.titre} className="card border-l-4 border-l-amber bg-amber-pale/10">
                    <h3 className="font-bold text-sm mb-1 text-amber-dark">{p.titre}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que disent les avis publics</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                R&eacute;sum&eacute; des sources consult&eacute;es le {CHECKED}. Nous ne citons aucun avis individuel&nbsp;: seulement les notes, les volumes et les th&egrave;mes qui reviennent.
              </p>

              <h3 className="font-bold text-lg mb-2">Trustpilot&nbsp;: deux pages, deux tableaux</h3>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Page</th>
                      <th className="p-3 text-left font-bold">Note</th>
                      <th className="p-3 text-left font-bold">Avis</th>
                      <th className="p-3 text-left font-bold">5 &eacute;toiles</th>
                      <th className="p-3 text-left font-bold">1 &eacute;toile</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border-light bg-white">
                      <td className="p-3"><a href="https://fr.trustpilot.com/review/zendure.fr" target="_blank" rel="noopener" className="text-green hover:underline">zendure.fr</a></td>
                      <td className="p-3 font-mono">4,6/5</td>
                      <td className="p-3 font-mono">459</td>
                      <td className="p-3 font-mono">78&nbsp;%</td>
                      <td className="p-3 font-mono">5&nbsp;%</td>
                    </tr>
                    <tr className="bg-cream/50">
                      <td className="p-3"><a href="https://www.trustpilot.com/review/zendure.com" target="_blank" rel="noopener" className="text-green hover:underline">zendure.com</a></td>
                      <td className="p-3 font-mono">4,1/5</td>
                      <td className="p-3 font-mono">1&nbsp;140</td>
                      <td className="p-3 font-mono">56&nbsp;%</td>
                      <td className="p-3 font-mono">34&nbsp;%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-3">
                La page fran&ccedil;aise est nettement plus favorable que la page internationale. Trustpilot pr&eacute;cise sur les deux pages que Zendure n&apos;a pas (ou pas r&eacute;cemment) invit&eacute; ses clients &agrave; laisser un avis (les avis sont spontan&eacute;s, donc pas forc&eacute;ment repr&eacute;sentatifs), que la page zendure.fr n&apos;est pas revendiqu&eacute;e par la marque et que Zendure ne r&eacute;pond pas aux avis n&eacute;gatifs sur zendure.com.
              </p>
              <ul className="text-sm text-charcoal-light space-y-2 mb-6">
                <li>&bull; <strong>Ce qui revient en positif</strong>&nbsp;: installation simple, application jug&eacute;e stable et intuitive, livraison rapide et emballage soign&eacute;, support r&eacute;actif par e-mail pour une partie des clients, remplacements sous garantie parfois r&eacute;gl&eacute;s en une semaine.</li>
                <li>&bull; <strong>Ce qui revient en n&eacute;gatif</strong>&nbsp;: d&eacute;lais de remplacement longs et relances r&eacute;p&eacute;t&eacute;es, litiges sur l&apos;&eacute;tendue de la garantie, appareil bloqu&eacute; apr&egrave;s une mise &agrave; jour, documentation uniquement num&eacute;rique, r&eacute;glage des tarifs jug&eacute; complexe, traductions fran&ccedil;aises approximatives, retours de mat&eacute;riel lourd p&eacute;nibles.</li>
              </ul>

              <h3 className="font-bold text-lg mb-2">Tests de presse</h3>
              <ul className="text-sm text-charcoal-light space-y-2 mb-6">
                <li>&bull; <a href="https://www.tomsguide.fr/test-zendure-solarflow-2400-ac-une-batterie-performante-au-rendement-impressionnant/" target="_blank" rel="noopener" className="text-green hover:underline">Tom&apos;s Guide, SolarFlow 2400 AC+</a> (8 avril 2026)&nbsp;: <strong>8,5/10</strong>. Mise en service rapide, batterie extensible, prise hors r&eacute;seau puissante, application nettement am&eacute;lior&eacute;e. R&eacute;serve&nbsp;: d&eacute;charge &agrave; 2&nbsp;% sur les premiers cycles malgr&eacute; une r&eacute;serve r&eacute;gl&eacute;e &agrave; 15&nbsp;%.</li>
                <li>&bull; <a href="https://www.clubic.com/test-produit-634903-zendure-solarflow-2400-pro.html" target="_blank" rel="noopener" className="text-green hover:underline">Clubic, SolarFlow 2400 Pro</a> (25 octobre 2026, trois mois d&apos;utilisation, panneaux fournis par le fabricant)&nbsp;: <strong>8/10</strong>. Bonne fabrication, pilotage automatique efficace avec le Smart Meter 3CT, application claire. R&eacute;serves&nbsp;: environ 28&nbsp;kg, notice papier insuffisante, arr&ecirc;ts pendant les canicules, historique non exportable.</li>
                <li>&bull; <a href="https://www.quechoisir.org/comparatif-batteries-domestiques-n177590/zendure-solarflow-2400-ac-p292718/" target="_blank" rel="noopener" className="text-green hover:underline">UFC-Que Choisir</a> a test&eacute; le SolarFlow 2400 AC+ dans son comparatif de batteries domestiques (et auparavant le Hyper 2000). Le r&eacute;sultat est r&eacute;serv&eacute; aux abonn&eacute;s&nbsp;: nous ne l&apos;avons pas consult&eacute;.</li>
              </ul>

              <h3 className="font-bold text-lg mb-2">Forums d&apos;utilisateurs</h3>
              <p className="text-charcoal-light leading-relaxed">
                Le <a href="https://forum.zendure.com/d/23048" target="_blank" rel="noopener" className="text-green hover:underline">forum officiel Zendure</a> est actif et Zendure y publie des annonces (dont un correctif pour les s&eacute;ries 800 et 2400 apr&egrave;s la mise &agrave; jour de juin). On y trouve surtout des fils sur des changements de comportement apr&egrave;s une mise &agrave; jour du firmware et des codes d&apos;erreur, dont certains se r&eacute;solvent par un firmware pouss&eacute; par le support. Des utilisateurs y signalent aussi des &eacute;carts entre l&apos;application Zendure et un compteur Shelly (voir notre <Link href="/comparatif/application-suivi-production-solaire" className="text-green hover:underline">comparatif des applis de suivi</Link>). Ce sont des t&eacute;moignages non v&eacute;rifi&eacute;s, souvent non dat&eacute;s&nbsp;: ils montrent les sujets sensibles, pas leur fr&eacute;quence.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Application, garantie et SAV</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">L&apos;application Zendure</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Suivi en temps r&eacute;el, historique, plages heures pleines/creuses, couplage &agrave; un compteur pour l&apos;injection z&eacute;ro, mode IA &laquo;&nbsp;Zenki&nbsp;&raquo; et fournisseurs fran&ccedil;ais pr&eacute;r&eacute;gl&eacute;s. Connexion en Wi-Fi 2,4&nbsp;GHz. Tom&apos;s Guide note que la programmation manuelle demande de d&eacute;sactiver le pilotage automatique (HEMS) et que certains grands fournisseurs manquent&nbsp;; Clubic regrette l&apos;absence d&apos;export de l&apos;historique et des plages horaires limit&eacute;es au quart d&apos;heure.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Garantie</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">10&nbsp;ans affich&eacute;s sur les fiches 1600 AC+, 2400 AC+, 2400 Pro et Mix&nbsp;; aucune dur&eacute;e affich&eacute;e sur la fiche 800 Pro 2 le {CHECKED} (demandez-la avant d&apos;acheter). La garantie couvre les achats sur les sites officiels, les boutiques Amazon de Zendure et les revendeurs agr&eacute;&eacute;s. En cas de d&eacute;faut non r&eacute;parable, Zendure remplace par un mod&egrave;le reconditionn&eacute; d&apos;usine, ou neuf s&apos;il n&apos;en a pas, et prend en charge la logistique.</p>
                </div>
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">SAV et retours</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Demande par formulaire ou e-mail avec num&eacute;ro de commande, vid&eacute;o ou photos du d&eacute;faut et coordonn&eacute;es&nbsp;; Zendure annonce une r&eacute;ponse sous 1 &agrave; 2&nbsp;jours ouvrables puis l&apos;envoi d&apos;une &eacute;tiquette vers un entrep&ocirc;t partenaire. Retour possible 30&nbsp;jours apr&egrave;s r&eacute;ception, mais hors d&eacute;faut les frais (150 &agrave; 250&nbsp;&euro; pour une grosse batterie) sont &agrave; votre charge. Gardez l&apos;emballage d&apos;origine&nbsp;: son absence peut r&eacute;duire le remboursement.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">O&ugrave; acheter Zendure et &agrave; quel prix</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                La boutique officielle <strong>zendure.fr</strong> est la source la plus s&ucirc;re pour la disponibilit&eacute; r&eacute;elle (chaque variante y est marqu&eacute;e en stock ou &eacute;puis&eacute;e) et la garantie. Elle affiche la livraison offerte et une garantie de prix de 30&nbsp;jours. Zendure vend aussi via ses boutiques Amazon et des revendeurs agr&eacute;&eacute;s&nbsp;: v&eacute;rifiez dans ce cas que le vendeur est bien Zendure ou un revendeur agr&eacute;&eacute;, sans quoi la garantie constructeur peut ne pas s&apos;appliquer.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Jusqu&apos;au 4 janvier 2027, le code <strong>AF5E24</strong> retire 8&nbsp;% de plus sur une partie de la gamme (800 Pro 2, 1600 AC+, Mix AC+, batteries), mais pas sur le 2400 AC+ ni le 2400 Pro. D&eacute;tails et tests au panier sur notre page <Link href="/codes-promo" className="text-green hover:underline">codes promo</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Rentabilit&eacute;&nbsp;: l&apos;exemple du pack 800 Pro 2</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Pack SolarFlow 800 Pro 2 + 2 panneaux &agrave; 959&nbsp;&euro; (zendure.fr, {CHECKED}), Lyon, exposition sud, m&ecirc;mes hypoth&egrave;ses que notre <Link href="/avis/zendure-solarflow-800-pro-2" className="text-green hover:underline">avis d&eacute;taill&eacute;</Link>&nbsp;:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
                {[
                  { v: `${PACK_PROD} kWh`, l: 'Production / an' },
                  { v: '95 %', l: 'Autoconsommation' },
                  { v: `${PACK_SAVINGS} €`, l: '1re année' },
                  { v: `${PACK_ROI} ans`, l: 'Retour sur invest.' },
                ].map((s) => (
                  <div key={s.l} className="text-center p-4 bg-green-pale/40 rounded-brand-lg">
                    <div className="font-mono font-medium text-xl text-green">{s.v}</div>
                    <div className="text-xs text-stone mt-1 font-medium">{s.l}</div>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed text-sm">
                Tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}. Les 95&nbsp;% d&apos;autoconsommation supposent une consommation suffisante le soir pour vider la batterie&nbsp;: <Link href="/calculateur" className="text-green hover:underline">le calculateur</Link> refait le calcul avec votre d&eacute;partement et votre profil.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Notre verdict, produit par produit</h2>
              <div className="space-y-3">
                <Link href="/avis/zendure-solarflow-800-pro-2" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">SolarFlow 800 Pro 2&nbsp;: 8/10, le choix balcon actuel</h3>
                  <p className="text-xs text-charcoal-light mt-1">M&ecirc;me batterie et m&ecirc;me onduleur que le 800 Plus, plus une sortie de secours 1&nbsp;000&nbsp;W et 4 MPPT. Plus cher au kWh stock&eacute; (312&nbsp;&euro;/kWh) que son pr&eacute;d&eacute;cesseur. {PRO2.availability === 'instock' ? 'En stock.' : ''}</p>
                </Link>
                <Link href="/avis/zendure-solarflow" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">SolarFlow 800 Plus&nbsp;: 8,5/10, mais &eacute;puis&eacute;</h3>
                  <p className="text-xs text-charcoal-light mt-1">Notre kit avec batterie pr&eacute;f&eacute;r&eacute; tant qu&apos;il &eacute;tait en vente ({PLUS_PRICE} seul). Plus disponible sur zendure.fr&nbsp;: utile seulement si vous en trouvez un neuf chez un revendeur agr&eacute;&eacute;.</p>
                </Link>
                <Link href="/avis/zendure-solarflow-mix" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">SolarFlow Mix&nbsp;: 8/10, pour la maison, pas le balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Stockage r&eacute;sidentiel 8&nbsp;kWh extensible, &agrave; partir de {MIX_PRICE}. Surdimensionn&eacute; pour 1 ou 2 panneaux de balcon. Les trois versions (3000 Mix AC+, 4000 Mix AC+, 4000 Mix Pro) &eacute;taient en vente sur zendure.fr le {CHECKED}.</p>
                </Link>
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">SolarFlow 1600 AC+, 2400 AC+ et 2400 Pro&nbsp;: pas encore d&apos;avis d&eacute;taill&eacute;</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">
                    Nous ne les notons pas sans analyse compl&egrave;te. Rep&egrave;res&nbsp;: le <AffLink item={BUY.solarflow1600AcPlus} position="verdict">1600 AC+</AffLink> ({AC1600_PRICE}) et le <AffLink item={BUY.solarflow2400AcPlus} position="verdict">2400 AC+</AffLink> ({AC2400_PRICE}) servent &agrave; ajouter une batterie &agrave; un kit existant&nbsp;; le 2400 Pro ({PRO2400_PRICE}) accepte des panneaux en direct et vise les installations plus grandes qu&apos;un balcon. Prix du {CHECKED}. Voir aussi notre <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">comparatif des batteries de balcon</Link>.
                  </p>
                </div>
              </div>
            </section>

            <div className="card-lg bg-cream/50 border-border text-center my-8">
              <p className="text-sm font-semibold mb-1">Une batterie Zendure est-elle rentable chez vous&nbsp;?</p>
              <p className="text-xs text-charcoal-light mb-3">Le calculateur compare un kit avec et sans batterie selon votre d&eacute;partement, votre exposition et votre pr&eacute;sence.</p>
              <Link href="/calculateur" className="btn-secondary text-sm inline-flex">
                Calculer mon ROI &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pour qui Zendure est un bon choix</h2>
              <div className="space-y-2">
                {[
                  'Vous voulez stocker la production de midi pour le soir, avec un budget sous 1 000 € en pack',
                  'Vous êtes absent en journée : la batterie récupère le surplus qui partirait gratuitement sur le réseau',
                  'Vous êtes à l’aise avec une application et un peu de câblage (panneaux MC4, réglage du compteur)',
                  'Vous voulez pouvoir ajouter des batteries plus tard sans changer de boîtier',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-sm text-charcoal-light">
                    <span className="text-green font-bold">&#10003;</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">&Agrave; &eacute;viter si&hellip;</h2>
              <div className="space-y-2">
                {[
                  'Vous voulez un kit tout-en-un à déplier et brancher en 5 minutes (un Sunology PLAY ou un Beem On est plus simple)',
                  'Vous êtes présent en journée avec une consommation de fond suffisante : sans batterie, un kit 500 W se rentabilise souvent plus vite',
                  'Vous attendez un SAV de proximité : le support passe par formulaire et e-mail, le vendeur de zendure.fr est une société allemande et les retours partent vers un entrepôt partenaire',
                  'Vous n’aimez pas les mises à jour logicielles fréquentes et leurs aléas',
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
              <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10">
                <p className="text-charcoal-light leading-relaxed mb-4">
                  Zendure est aujourd&apos;hui l&apos;une des deux ou trois marques &agrave; regarder en premier si vous voulez une batterie de balcon&nbsp;: prix au kWh comp&eacute;titif, chimie LiFePO4, application qui va plus loin que le simple suivi, garantie de 10&nbsp;ans sur la gamme r&eacute;cente. Les tests de presse de 2026 le confirment.
                </p>
                <p className="text-charcoal-light leading-relaxed mb-4">
                  Achetez-la en connaissant ses d&eacute;fauts&nbsp;: une gamme qui se renouvelle tous les quelques mois, un logiciel qui &eacute;volue (en bien comme en mal) &agrave; chaque mise &agrave; jour, et un SAV dont la qualit&eacute; varie selon les dossiers. Achetez chez Zendure ou un revendeur agr&eacute;&eacute;, gardez l&apos;emballage, et v&eacute;rifiez la dur&eacute;e de garantie du mod&egrave;le exact.
                </p>
                <p className="text-sm text-charcoal-light text-center mt-6">
                  Notes de nos avis d&eacute;taill&eacute;s&nbsp;: <Link href="/avis/zendure-solarflow-800-pro-2" className="text-green hover:underline">800 Pro 2</Link> <span className="text-amber-dark text-xl font-extrabold">8/10</span> &middot; <Link href="/avis/zendure-solarflow" className="text-green hover:underline">800 Plus</Link> <span className="text-amber-dark text-xl font-extrabold">8,5/10</span> (&eacute;puis&eacute;) &middot; <Link href="/avis/zendure-solarflow-mix" className="text-green hover:underline">Mix</Link> <span className="text-amber-dark text-xl font-extrabold">8/10</span>
                </p>
              </div>
            </section>

            <AffiliateCTA productName="Zendure SolarFlow 800 Pro 2" merchantName="Zendure" affiliateUrl={BUY.solarflow800Pro2.url} label="Voir le SolarFlow 800 Pro 2 sur Zendure" variant="box" position="footer-box" price={PRO2_PRICE} />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={faq.question} className="card group" open={i === 0}>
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
                <Link href="/comparatif/zendure-vs-sunology-vs-beem" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Zendure vs Sunology vs Beem</h3>
                  <p className="text-xs text-charcoal-light mt-1">Stockage, simplicit&eacute; ou prix au Wc&nbsp;: les trois approches compar&eacute;es</p>
                </Link>
                <Link href="/comparatif/kit-solaire-batterie-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleure batterie solaire de balcon 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Zendure, Bluetti, Jackery, EcoFlow&nbsp;: prix au kWh et verdict</p>
                </Link>
                <Link href="/comparatif/application-suivi-production-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Applis de suivi solaire compar&eacute;es</h3>
                  <p className="text-xs text-charcoal-light mt-1">L&apos;app Zendure face &agrave; Beem, Sunology, EcoFlow et Shelly</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>M&eacute;thodologie&nbsp;:</strong> page de synth&egrave;se sur la marque, sans test physique des produits. Prix et disponibilit&eacute; relev&eacute;s sur les fiches zendure.fr le {CHECKED}&nbsp;; conditions de retour, de garantie et identit&eacute; du vendeur lues dans les CGV et la politique de remboursement de zendure.fr le m&ecirc;me jour. Sources&nbsp;: Trustpilot (pages zendure.fr et zendure.com, consult&eacute;es le {CHECKED}), Tom&apos;s Guide (16 f&eacute;vrier et 8 avril 2026), Clubic (25 octobre 2026), ESS News (10 f&eacute;vrier 2026), communiqu&eacute; Zendure &times; Sobry (PR Newswire, 6 ao&ucirc;t 2026), forum.zendure.com. ROI calcul&eacute; avec tarif {KWH_PRICE_LABEL}, inflation {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, autoconsommation 85&nbsp;% (95&nbsp;% avec batterie), Performance Ratio 0,85, Lyon sud. Article r&eacute;dig&eacute; sans r&eacute;mun&eacute;ration de Zendure. <strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s (programme Awin). Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus sur notre m&eacute;thode</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
