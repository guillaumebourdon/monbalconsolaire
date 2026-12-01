import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { AffLink } from '@/components/ui/AffLink';
import { BUY } from '@/lib/affiliate';
import { withCanonicalOg } from '@/lib/metadata';
import { KWH_PRICE_LABEL, calculateFirstYearSavings } from '@/lib/pricing';
import { PRODUCTS } from '@/data/products';

// Gain d'un nettoyage, chiffré avec pricing.ts : kit de référence à Lyon plein sud, 5 à 15 % de production récupérée.
const REF = PRODUCTS['sunology-play'];
const ECO_REF = calculateFirstYearSavings({ kitPriceEur: REF.priceEur, kitPowerWc: REF.powerWc });
const GAIN_MIN = Math.round(ECO_REF * 0.05);
const GAIN_MAX = Math.round(ECO_REF * 0.15);

const AMAZON_GRILLAGE = 'https://www.amazon.fr/s?k=grillage+anti+pigeon+panneau+solaire&tag=monbalconsola-21';

export const metadata: Metadata = withCanonicalOg({
  title: 'Nettoyer et protéger un panneau solaire de balcon',
  description: 'Nettoyage d\'un panneau solaire de balcon : fréquence, méthode, erreurs. Pluie, grêle, neige, vent, oiseaux : risques réels, solutions et assurance.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/entretien-nettoyage-panneau-solaire-balcon',
  },
});

const faqData = [
  {
    question: 'À quelle fréquence faut-il nettoyer un panneau solaire de balcon ?',
    answer: '2 à 4 fois par an suffisent dans la plupart des cas. En ville, un nettoyage au printemps et un à l\'automne couvrent l\'essentiel. Près d\'arbres, en zone industrielle ou avec des oiseaux qui se posent au-dessus, passez à 4 nettoyages et retirez les fientes dès qu\'elles apparaissent.',
  },
  {
    question: 'Peut-on utiliser un Kärcher sur un panneau solaire ?',
    answer: 'Non. La haute pression (80 à 150 bars) peut abîmer le joint entre le verre et le cadre et provoquer des infiltrations. Un jet d\'eau au tuyau d\'arrosage suffit. Les notices des fabricants excluent généralement le nettoyeur haute pression.',
  },
  {
    question: 'Quel produit utiliser pour nettoyer un panneau solaire ?',
    answer: 'De l\'eau claire dans la grande majorité des cas, de préférence déminéralisée pour éviter les traces de calcaire. Si nécessaire, une goutte de liquide vaisselle neutre. Pas de Javel, pas de vinaigre, pas de produit à vitres ni d\'abrasif : ils attaquent le revêtement antireflet.',
  },
  {
    question: 'Un panneau solaire fonctionne-t-il sous la pluie ?',
    answer: 'Oui, mais il produit peu : 5 à 15 % de sa puissance crête sous une pluie continue, 15 à 30 % par ciel couvert. Il ne risque rien : les boîtiers de jonction sont étanches (IP65 à IP68). La pluie rince aussi la poussière fine, pas les fientes séchées.',
  },
  {
    question: 'La grêle peut-elle casser un panneau solaire de balcon ?',
    answer: 'C\'est rare. La norme IEC 61215 impose un essai avec des billes de glace de 25 mm projetées à 23 m/s (83 km/h) sur 11 points du panneau. Les grêlons courants ne posent pas de problème ; au-delà de 35 à 40 mm, des microfissures ou une casse deviennent possibles. Les dégâts de grêle relèvent en général de la garantie tempête, grêle et neige de l\'assurance habitation.',
  },
  {
    question: 'Faut-il rentrer son panneau solaire en cas de tempête ?',
    answer: 'Non, s\'il est correctement fixé ou lesté. Le panneau lui-même résiste à des charges élevées ; le vrai risque est le basculement d\'un support mal lesté ou une fixation desserrée. Avant une alerte vent, vérifiez le serrage et les lests ; si votre support est réglable, réduisez l\'inclinaison.',
  },
  {
    question: 'Comment empêcher les pigeons de s\'installer sous un panneau solaire ?',
    answer: 'Un grillage de bord en PVC ou en inox, fixé sur le cadre avec des colliers, ferme l\'espace sous le panneau sans lui faire d\'ombre. Comptez 15 à 35 € pour un kit de balcon. Des pics anti-oiseaux sur le dessus du garde-corps complètent le dispositif.',
  },
  {
    question: 'Un panneau solaire de balcon nécessite-t-il un entretien technique ?',
    answer: 'Très peu. Vérifiez le câble et la prise 1 à 2 fois par an (pas de fissure, pas de jaunissement, pas de morsure), contrôlez les fixations et les lests après chaque tempête. Le micro-onduleur ne demande aucun entretien.',
  },
];

const salissures = [
  { type: 'Poussière urbaine', impact: '5-8 %', frequence: 'Constant', solution: 'Eau claire + chiffon doux. 2 nettoyages par an.' },
  { type: 'Pollen', impact: '10-15 %', frequence: 'Mars-juin', solution: 'Eau tiède + microfibre, dès que la couche jaune est visible.' },
  { type: 'Fientes d\'oiseaux', impact: '20-30 %', frequence: 'Variable', solution: 'Ramollir 10 min à l\'eau tiède, puis éponge douce. Ne pas gratter.' },
  { type: 'Feuilles mortes', impact: '15-40 %', frequence: 'Oct-déc', solution: 'Retirer à la main, y compris sous le cadre.' },
  { type: 'Pollution grasse (suie)', impact: '8-12 %', frequence: 'Zones urbaines', solution: 'Eau + goutte de liquide vaisselle neutre, rincer abondamment.' },
  { type: 'Calcaire (eau dure)', impact: '3-5 %', frequence: 'Après nettoyage', solution: 'Eau déminéralisée, ou nettoyer tôt le matin.' },
];

const erreurs = [
  {
    titre: 'Utiliser un Kärcher ou un nettoyeur haute pression',
    risque: 'Abîme les joints, risque d\'infiltration, généralement exclu par les notices',
    alternative: 'Jet d\'eau au tuyau d\'arrosage, sans buse haute pression',
  },
  {
    titre: 'Nettoyer ou arroser un panneau chaud en plein soleil',
    risque: 'Choc thermique (eau froide sur un verre à 60-70 °C, risque de microfissures) et traces de calcaire dues à l\'évaporation rapide',
    alternative: 'Nettoyer tôt le matin ou en fin de journée, panneau froid. Ne jamais arroser un panneau pour le « refroidir »',
  },
  {
    titre: 'Utiliser des produits abrasifs ou acides',
    risque: 'Raye ou attaque le revêtement antireflet, perte de production durable',
    alternative: 'Eau claire ou liquide vaisselle neutre uniquement',
  },
  {
    titre: 'Gratter les fientes séchées, la neige ou la glace',
    risque: 'Rayures sur le verre, pression ponctuelle qui peut microfissurer les cellules',
    alternative: 'Tremper 10 minutes à l\'eau tiède, puis éponge douce. Laisser fondre la neige ou utiliser un balai à poils souples',
  },
  {
    titre: 'Appuyer ou poser des objets sur le panneau',
    risque: 'Poids concentré = microfissures invisibles dans les cellules (points chauds)',
    alternative: 'Nettoyer depuis le côté, sans appui sur la surface',
  },
];

const checklistSaisonniere = [
  {
    saison: 'Printemps (mars-avril)',
    taches: [
      'Nettoyer le panneau (pollen, poussière hivernale)',
      'Vérifier les fixations et les lests après les tempêtes d\'hiver',
      'Contrôler le câble et la prise',
      'Vérifier que l\'application de suivi remonte bien la production',
    ],
  },
  {
    saison: 'Été (juin-juillet)',
    taches: [
      'Retirer les fientes dès qu\'elles apparaissent',
      'Contrôler que la ventilation arrière n\'est pas obstruée (nid, objets)',
      'Comparer la production aux chiffres PVGIS du mois',
    ],
  },
  {
    saison: 'Automne (septembre-octobre)',
    taches: [
      'Grand nettoyage : poussière d\'été, feuilles mortes',
      'Resserrer les fixations, vérifier le poids des lests avant les vents d\'hiver',
      'Inspecter le câble : pas de fissure, pas de morsure (rongeurs en terrasse)',
      'Photographier l\'installation (utile pour l\'assurance)',
    ],
  },
  {
    saison: 'Hiver (décembre-février)',
    taches: [
      'Retirer les feuilles mortes collées',
      'Pas de nettoyage nécessaire en général : la pluie suffit',
      'Laisser fondre la neige, ne pas gratter',
    ],
  },
  {
    saison: 'Après une tempête ou un orage de grêle',
    taches: [
      'Inspecter le verre en lumière rasante : points blancs ou fissures = microdommages',
      'Vérifier l\'alignement du panneau et le serrage des fixations',
      'Comparer la production des jours suivants à celle d\'avant (même météo)',
      'En cas de dégât : photos, puis déclaration à l\'assureur dans les délais du contrat',
    ],
  },
];

const meteo = [
  ['Plein soleil', '70-85 %'],
  ['Soleil voilé, nuages fins', '40-60 %'],
  ['Ciel couvert (gris uniforme)', '15-30 %'],
  ['Pluie continue', '5-15 %'],
  ['Forte pluie, orage', '2-8 %'],
  ['Neige sur le panneau', '0 %'],
];

export default function EntretienNettoyagePage() {
  return (
    <>
      <SchemaArticle
        title="Nettoyer et protéger un panneau solaire de balcon"
        description="Nettoyage et entretien d'un panneau solaire de balcon, résistance à la pluie, à la grêle, à la neige et au vent, protection contre les oiseaux et assurance."
        url="https://monbalconsolaire.fr/blog/entretien-nettoyage-panneau-solaire-balcon"
        datePublished="2026-06-04"
        dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: 'Entretien et nettoyage' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: 'Entretien et nettoyage' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Guide pratique</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Entretien d&apos;un panneau solaire de balcon&nbsp;: nettoyage, intemp&eacute;ries et oiseaux
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Un panneau solaire de balcon demande <strong>tr&egrave;s peu d&apos;entretien</strong>, mais le peu qu&apos;il faut faire compte&nbsp;: un panneau sale perd <strong>5 &agrave; 20&nbsp;% de production</strong>. Comment le nettoyer, &agrave; quelle fr&eacute;quence, ce que la pluie, la gr&ecirc;le, la neige et le vent lui font vraiment, et comment tenir les pigeons &agrave; distance.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>4 juin 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>13 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel</h2>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li>&bull; <strong>Nettoyage&nbsp;:</strong> 2 &agrave; 4 fois par an, eau claire et microfibre, t&ocirc;t le matin, panneau froid</li>
              <li>&bull; <strong>Interdit&nbsp;:</strong> K&auml;rcher, abrasifs, vinaigre, grattoir, eau froide sur un panneau chaud</li>
              <li>&bull; <strong>Pluie&nbsp;:</strong> le panneau produit 5 &agrave; 15&nbsp;% de sa puissance et ne risque rien (IP65 &agrave; IP68)</li>
              <li>&bull; <strong>Gr&ecirc;le&nbsp;:</strong> essai normalis&eacute; avec des gr&ecirc;lons de 25&nbsp;mm &agrave; 83&nbsp;km/h (IEC 61215)&nbsp;; la casse reste rare</li>
              <li>&bull; <strong>Vent&nbsp;:</strong> le risque, c&apos;est le support mal lest&eacute;, pas le panneau</li>
              <li>&bull; <strong>Oiseaux&nbsp;:</strong> un grillage de bord (15 &agrave; 35&nbsp;&euro;) emp&ecirc;che les nids sous le panneau</li>
            </ul>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi nettoyer son panneau solaire&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Tout ce qui se d&eacute;pose sur la vitre &mdash; poussi&egrave;re, pollen, fientes, pollution &mdash; <strong>r&eacute;duit la lumi&egrave;re</strong> qui atteint les cellules. La perte est progressive et souvent invisible &agrave; l&apos;&oelig;il nu&nbsp;; une <Link href="/blog/prises-connectees-suivi-solaire" className="text-green hover:underline font-semibold">prise connect&eacute;e de suivi</Link> la mesure.
              </p>
              <div className="card-lg bg-amber-pale/30 border-amber/10">
                <p className="text-sm text-charcoal-light leading-relaxed">
                  <strong>Le pi&egrave;ge des fientes&nbsp;:</strong> une fiente sur une seule cellule peut r&eacute;duire la production de 20 &agrave; 30&nbsp;%, pas seulement celle de la cellule. Comme avec une <Link href="/guide/orientation-panneau-solaire-balcon#ombre" className="text-green hover:underline">ombre partielle</Link>, les cellules c&acirc;bl&eacute;es en s&eacute;rie font que le maillon faible p&eacute;nalise toute la cha&icirc;ne. La cellule masqu&eacute;e chauffe (point chaud), ce qui acc&eacute;l&egrave;re son vieillissement si la fiente reste des semaines. Les fientes sont aussi acides et finissent par marquer le rev&ecirc;tement antireflet.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Impact de chaque type de salissure</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Salissure</th>
                      <th className="p-3 text-right font-bold">Perte</th>
                      <th className="p-3 text-left font-bold">P&eacute;riode</th>
                      <th className="p-3 text-left font-bold">Solution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salissures.map((s, i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{s.type}</td>
                        <td className="p-3 text-right font-mono text-amber-dark">{s.impact}</td>
                        <td className="p-3 text-xs text-charcoal-light">{s.frequence}</td>
                        <td className="p-3 text-xs text-charcoal-light">{s.solution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">
                Ordres de grandeur pour des panneaux monocristallins de 400 &agrave; 500&nbsp;Wc. Sources&nbsp;: &eacute;tudes NREL sur l&apos;encrassement et retours d&apos;utilisateurs (forum-photovoltaique.fr).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Comment nettoyer&nbsp;: la m&eacute;thode en 5 &eacute;tapes</h2>
              <div className="space-y-4">
                {[
                  { num: '1', titre: 'Choisir le bon moment', detail: 'Tôt le matin ou en fin de journée. Le panneau est froid, la rosée ramollit les dépôts, et il n\'y a pas de risque de choc thermique.' },
                  { num: '2', titre: 'Rincer à l\'eau claire', detail: 'Un jet d\'eau au tuyau d\'arrosage enlève la plupart des salissures. L\'eau du robinet convient, l\'eau déminéralisée évite les traces de calcaire.' },
                  { num: '3', titre: 'Frotter doucement si nécessaire', detail: 'Pour les dépôts tenaces (fientes, pollen collé, résine), chiffon microfibre ou éponge douce avec de l\'eau tiède, une goutte de liquide vaisselle neutre si besoin. Sans appuyer.' },
                  { num: '4', titre: 'Rincer et laisser sécher', detail: 'Un dernier rinçage pour éliminer le savon. Le panneau sèche seul : l\'essuyer avec un chiffon sec peut laisser des microrayures.' },
                  { num: '5', titre: 'Vérifier la production', detail: 'Comparez la production du lendemain avec celle des jours précédents, à météo égale. Un gain net confirme que le panneau était sale ; notez la date pour planifier le suivant.' },
                ].map((step) => (
                  <div key={step.num} className="card-lg border-l-4 border-l-green">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{step.num}</div>
                      <h3 className="font-bold text-base">{step.titre}</h3>
                    </div>
                    <p className="text-sm text-charcoal-light leading-relaxed pl-11">{step.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 5 erreurs qui co&ucirc;tent cher</h2>
              <div className="space-y-4">
                {erreurs.map((e, i) => (
                  <div key={i} className="card border-l-4 border-l-amber bg-amber-pale/10">
                    <h3 className="font-bold text-sm mb-2 text-amber-dark">{e.titre}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed mb-2"><strong>Risque :</strong> {e.risque}</p>
                    <div className="bg-green-pale/30 rounded-brand p-2">
                      <p className="text-xs text-charcoal-light leading-relaxed"><strong className="text-green">Faire plut&ocirc;t :</strong> {e.alternative}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="oiseaux">
              <h2 className="text-2xl font-extrabold mb-4">Les oiseaux&nbsp;: fientes et nids sous le panneau</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Sur un balcon en ville, un panneau inclin&eacute; offre aux pigeons un abri chaud, prot&eacute;g&eacute; du vent et de la pluie. Trois cons&eacute;quences&nbsp;: des fientes sur le verre (perte de production, points chauds), des d&eacute;p&ocirc;ts acides qui marquent le rev&ecirc;tement s&apos;ils restent longtemps, et des nids qui bouchent la ventilation arri&egrave;re et font chauffer le panneau.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Solution</th>
                      <th className="p-3 text-left font-bold">Ce qu&apos;elle emp&ecirc;che</th>
                      <th className="p-3 text-left font-bold">Co&ucirc;t indicatif</th>
                      <th className="p-3 text-left font-bold">O&ugrave; l&apos;acheter</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { sol: 'Grillage de bord PVC ou inox', eff: 'Nids sous le panneau', cout: '15-35 €', url: AMAZON_GRILLAGE },
                      { sol: 'Pics anti-oiseaux inox', eff: 'Perchoir au-dessus du panneau', cout: '10-25 €', url: 'https://www.amazon.fr/s?k=pics+anti+pigeons+inox&tag=monbalconsola-21' },
                      { sol: 'Filet polypropylène', eff: 'Accès à tout le balcon', cout: '20-50 €', url: 'https://www.amazon.fr/s?k=filet+anti+oiseaux+polypropyl%C3%A8ne&tag=monbalconsola-21' },
                    ].map((r, i) => (
                      <tr key={r.sol} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{r.sol}</td>
                        <td className="p-3 text-xs text-charcoal-light">{r.eff}</td>
                        <td className="p-3 font-mono text-xs">{r.cout}</td>
                        <td className="p-3 text-xs">
                          <a href={r.url} target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">Voir sur Amazon</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card-lg bg-green-pale/30 border-green/10 mb-4">
                <h3 className="font-bold text-base mb-2">La solution la plus simple pour un kit de balcon</h3>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  Un <strong>grillage de bord</strong> fix&eacute; sur le cadre alu avec des colliers de serrage, maille de 5 &agrave; 8&nbsp;cm, hauteur de 10 &agrave; 12&nbsp;cm. Il ferme l&apos;espace sous le panneau sans lui faire d&apos;ombre. Comptez 15 &agrave; 35&nbsp;&euro; en magasin de bricolage ou en ligne, et une demi-heure de pose. Ne collez rien sur le verre et ne percez pas le cadre.
                </p>
              </div>
              <AffiliateCTA
                productName="Grillage anti-pigeons panneau solaire"
                merchantName="Amazon"
                affiliateUrl={AMAZON_GRILLAGE}
                label="Voir les grillages anti-pigeons sur Amazon"
                variant="secondary"
                position="after-top-pick"
              />
            </section>

            <section id="pluie-grele">
              <h2 className="text-2xl font-extrabold mb-4">Pluie, gr&ecirc;le, neige, vent&nbsp;: ce que risque un kit de balcon</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Un kit plug-and-play est con&ccedil;u pour rester dehors toute l&apos;ann&eacute;e. Le rentrer &agrave; chaque al&eacute;a m&eacute;t&eacute;o ferait plus de mal que de bien&nbsp;: risque de casse &agrave; la manipulation, usure des connecteurs, production perdue.
              </p>

              <h3 className="text-lg font-bold mb-2">Pluie et ciel couvert&nbsp;: une production r&eacute;duite, pas nulle</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                C&apos;est la lumi&egrave;re qui compte, pas le soleil direct. Ordres de grandeur de la puissance d&eacute;livr&eacute;e selon la m&eacute;t&eacute;o&nbsp;:
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Conditions</th>
                      <th className="p-3 text-right font-bold">Part de la puissance cr&ecirc;te</th>
                      <th className="p-3 text-right font-bold">Kit de {REF.powerWc}&nbsp;Wc</th>
                    </tr>
                  </thead>
                  <tbody>
                    {meteo.map(([cond, pct], i) => {
                      const [a, b] = pct.replace(' %', '').split('-').map(Number);
                      const w = b === undefined ? `${Math.round((a * REF.powerWc) / 100)} W` : `${Math.round((a * REF.powerWc) / 100)}-${Math.round((b * REF.powerWc) / 100)} W`;
                      return (
                        <tr key={cond} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                          <td className="p-3">{cond}</td>
                          <td className="p-3 text-right font-mono">{pct}</td>
                          <td className="p-3 text-right font-mono">{w}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed mb-6">
                Par ciel couvert, la production couvre souvent le talon de consommation (r&eacute;frig&eacute;rateur, box, veilles). La pluie rince aussi la poussi&egrave;re fine, mais pas les fientes s&eacute;ch&eacute;es ni le pollen coll&eacute;. Les jours de pluie sont d&eacute;j&agrave; int&eacute;gr&eacute;s aux moyennes PVGIS qu&apos;utilise notre <Link href="/calculateur" className="text-green font-semibold hover:underline">calculateur</Link>&nbsp;: inutile d&apos;appliquer une &laquo;&nbsp;correction m&eacute;t&eacute;o&nbsp;&raquo;. Une ann&eacute;e particuli&egrave;rement maussade peut en revanche produire 10 &agrave; 15&nbsp;% de moins que la moyenne. La production mois par mois est d&eacute;taill&eacute;e dans notre article <Link href="/blog/production-solaire-ete-vs-hiver" className="text-green font-semibold hover:underline">production &eacute;t&eacute; et hiver</Link>.
              </p>

              <h3 className="text-lg font-bold mb-2">Gr&ecirc;le&nbsp;: ce que dit la norme</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Les panneaux vendus en Europe sont certifi&eacute;s <strong>IEC 61215</strong>, dont l&apos;essai de gr&ecirc;le projette des billes de glace de <strong>25&nbsp;mm</strong> &agrave; <strong>23&nbsp;m/s</strong> (83&nbsp;km/h) sur 11 points du panneau. Le verre tremp&eacute; (3,2&nbsp;mm sur un panneau classique, deux plaques sur un bi-verre comme le {REF.name}) r&eacute;siste bien mieux qu&apos;un verre ordinaire.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {[
                  { val: '< 20 mm', label: 'Grêlons légers', note: 'Aucun dommage attendu', color: 'text-green' },
                  { val: '20-35 mm', label: 'Grêlons moyens', note: 'Microfissures possibles sur un panneau déjà fragilisé', color: 'text-amber-dark' },
                  { val: '> 35-40 mm', label: 'Gros grêlons', note: 'Casse possible : rare, quelques épisodes par décennie selon les régions', color: 'text-charcoal' },
                ].map((g) => (
                  <div key={g.val} className="card text-center">
                    <div className={`font-mono font-extrabold text-lg ${g.color}`}>{g.val}</div>
                    <p className="text-xs font-semibold mt-1">{g.label}</p>
                    <p className="text-xs text-charcoal-light mt-1">{g.note}</p>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mb-6">
                Apr&egrave;s un orage de gr&ecirc;le, inspectez le verre en lumi&egrave;re rasante&nbsp;: des points blancs opaques ou de fines fissures signalent des microdommages, &agrave; confirmer par une baisse de production les jours suivants.
              </p>

              <h3 className="text-lg font-bold mb-2">Neige</h3>
              <p className="text-charcoal-light leading-relaxed mb-6">
                La production est nulle tant que la neige couvre le panneau. Sur un panneau inclin&eacute;, elle glisse ou fond vite d&egrave;s que la lumi&egrave;re revient&nbsp;; sur un panneau vertical fix&eacute; au garde-corps, elle ne s&apos;accumule presque pas. L&apos;essai IEC 61215 impose au moins 2&nbsp;400&nbsp;Pa de charge, et beaucoup de fabricants annoncent 5&nbsp;400&nbsp;Pa. Ne grattez jamais avec une raclette&nbsp;: balai &agrave; poils souples ou eau ti&egrave;de.
              </p>

              <h3 className="text-lg font-bold mb-2">Vent et temp&ecirc;te&nbsp;: tout se joue sur le support</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Aucun kit n&apos;est &laquo;&nbsp;certifi&eacute;&nbsp;&raquo; pour une vitesse de vent donn&eacute;e. La norme teste le panneau seul (charge de 2&nbsp;400&nbsp;Pa, soit la pression dynamique d&apos;un vent d&apos;environ 225&nbsp;km/h), pas la stabilit&eacute; de son support. Sunology annonce pour le PLAY un ch&acirc;ssis qui supporte 100&nbsp;kg/m&sup2; &agrave; l&apos;arrachement (environ 1&nbsp;000&nbsp;Pa, l&apos;&eacute;quivalent d&apos;un vent d&apos;environ 145&nbsp;km/h hors rafales). Les chiffres de r&eacute;sistance au vent qui circulent chez certains revendeurs ne sont pas des certifications.
              </p>
              <ul className="text-sm text-charcoal-light space-y-2 mb-4">
                <li>&#10003; <strong>Lestez selon la notice</strong>&nbsp;: ballasts remplis d&apos;eau ou de sable. Un panneau non lest&eacute; se comporte comme une voile.</li>
                <li>&#10003; <strong>En &eacute;tage &eacute;lev&eacute; ou en terrasse d&eacute;gag&eacute;e</strong>, le vent est plus fort&nbsp;: privil&eacute;giez une fixation au garde-corps et augmentez le lestage dans les limites de la notice.</li>
                <li>&#10003; <strong>Avant une alerte vent</strong>&nbsp;: resserrez les fixations, v&eacute;rifiez qu&apos;il n&apos;y a aucun jeu, r&eacute;duisez l&apos;inclinaison si le support est r&eacute;glable.</li>
                <li>&#10003; <strong>En vigilance rouge</strong>, si le support n&apos;est ni fix&eacute; ni lest&eacute; conform&eacute;ment &agrave; la notice, d&eacute;montez-le. D&eacute;branchez d&apos;abord la prise murale, puis les connecteurs entre panneau et micro-onduleur.</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed">
                Lestage et fixation pas &agrave; pas&nbsp;: notre <Link href="/guide/installer-kit-solaire-balcon" className="text-green font-semibold hover:underline">guide d&apos;installation</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Assurance&nbsp;: &ecirc;tes-vous couvert&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                En g&eacute;n&eacute;ral oui&nbsp;: un kit plug-and-play amovible est un bien mobilier, couvert par la multirisque habitation. V&eacute;rifiez toutefois que votre contrat inclut les biens situ&eacute;s sur le balcon ou la terrasse, certains les excluent ou les plafonnent.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">&Eacute;v&eacute;nement</th>
                      <th className="p-3 text-left font-bold">Garantie habituellement concern&eacute;e</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Grêle, tempête, poids de la neige', 'Garantie tempête, grêle et neige (incluse dans les contrats qui couvrent l’incendie)'],
                      ['Foudre', 'Garantie incendie et événements assimilés'],
                      ['Vol, vandalisme', 'Garantie vol, si souscrite et si elle couvre l’extérieur'],
                      ['Chute du panneau sur un tiers', 'Responsabilité civile du contrat habitation'],
                      ['Vieillissement, usure', 'Non couvert (garanties du fabricant)'],
                    ].map(([ev, g], i) => (
                      <tr key={ev} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold text-xs">{ev}</td>
                        <td className="p-3 text-xs text-charcoal-light">{g}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                D&egrave;s l&apos;achat&nbsp;: signalez le kit &agrave; votre assureur, gardez la facture et les fiches techniques, photographiez l&apos;installation. En cas de sinistre, d&eacute;clarez-le dans les d&eacute;lais du contrat (en g&eacute;n&eacute;ral 5 jours ouvr&eacute;s, 2 pour un vol). Le d&eacute;tail, contrat par contrat&nbsp;: <Link href="/guide/panneau-solaire-assurance-balcon" className="text-green font-semibold hover:underline">assurance d&apos;un panneau solaire de balcon</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Checklist d&apos;entretien saisonnier</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                <strong>10 minutes par saison</strong> suffisent &agrave; maintenir la production.
              </p>
              <div className="space-y-4">
                {checklistSaisonniere.map((s, i) => (
                  <div key={i} className="card-lg">
                    <h3 className="font-bold text-base mb-3">{s.saison}</h3>
                    <ul className="text-sm text-charcoal-light space-y-2">
                      {s.taches.map((t, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded-md bg-green/10 text-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">{'✓'}</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Entretien technique&nbsp;: ce qu&apos;il faut v&eacute;rifier</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">C&acirc;ble et connecteurs</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Le c&acirc;ble entre le kit et la prise ne doit &ecirc;tre ni fissur&eacute;, ni jauni, ni mordu. En terrasse, les rongeurs peuvent s&apos;y attaquer&nbsp;: une gaine le prot&egrave;ge.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Fixations et lests</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Resserrez les vis du ch&acirc;ssis 2 fois par an, v&eacute;rifiez que les lests sont en place et au poids pr&eacute;vu par la notice. Apr&egrave;s une temp&ecirc;te, contr&ocirc;lez imm&eacute;diatement.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Micro-onduleur</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Aucun entretien. V&eacute;rifiez que son voyant indique un fonctionnement normal et que son bo&icirc;tier n&apos;est pas couvert (il doit pouvoir dissiper sa chaleur). Si le Wi-Fi d&eacute;croche, rapprochez un r&eacute;p&eacute;teur. Sa garantie d&eacute;pend du fabricant&nbsp;: v&eacute;rifiez-la sur la fiche de votre kit.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Prise ext&eacute;rieure</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">La prise doit &ecirc;tre &eacute;tanche (IP44 minimum). Une rallonge, si vous en utilisez une, doit &ecirc;tre pr&eacute;vue pour l&apos;ext&eacute;rieur. <Link href="/accessoires" className="text-green hover:underline">Nos recommandations d&apos;accessoires</Link>.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Cas particuliers</h2>
              <div className="space-y-3">
                <div className="card-lg bg-cream/40">
                  <h3 className="font-bold text-base mb-2">Panneau vertical (fix&eacute; au garde-corps)</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">Il se salit beaucoup moins qu&apos;un panneau inclin&eacute;&nbsp;: la pluie le rince, la poussi&egrave;re et la neige glissent. Un nettoyage par an suffit souvent, sauf si des oiseaux se perchent au-dessus.</p>
                </div>
                <div className="card-lg bg-cream/40">
                  <h3 className="font-bold text-base mb-2">Panneau sous un arbre</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">Pollen au printemps, r&eacute;sine en &eacute;t&eacute;, feuilles en automne&nbsp;: pr&eacute;voyez 4 nettoyages par an. Contre la r&eacute;sine, eau ti&egrave;de et microfibre, sans gratter. Si possible, <Link href="/guide/orientation-panneau-solaire-balcon#ombre" className="text-green hover:underline">d&eacute;placez le panneau</Link>&nbsp;: l&apos;ombre du feuillage co&ucirc;te souvent plus que la salissure.</p>
                </div>
                <div className="card-lg bg-cream/40">
                  <h3 className="font-bold text-base mb-2">Bord de mer</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">Le sel forme un voile sur le verre&nbsp;: rincez &agrave; l&apos;eau douce apr&egrave;s les p&eacute;riodes de vent marin, et surveillez les vis et le cadre pour rep&eacute;rer un d&eacute;but de corrosion.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Co&ucirc;t de l&apos;entretien et mat&eacute;riel utile</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Quelques litres d&apos;eau, un chiffon microfibre r&eacute;utilisable et 5 &agrave; 10 minutes par nettoyage&nbsp;: moins de 5&nbsp;&euro; et une demi-heure par an. En face, r&eacute;cup&eacute;rer 5 &agrave; 15&nbsp;% de production sur un {REF.name} &agrave; Lyon plein sud repr&eacute;sente <strong>{GAIN_MIN} &agrave; {GAIN_MAX}&nbsp;&euro;</strong> d&apos;&eacute;conomies par an (tarif {KWH_PRICE_LABEL}). Inutile d&apos;acheter un &laquo;&nbsp;kit pro&nbsp;&raquo;&nbsp;:
              </p>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Brosse douce &agrave; manche t&eacute;lescopique</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Si le panneau est hors de port&eacute;e de bras (c&ocirc;t&eacute; rue du garde-corps, pergola). Poils souples uniquement. <a href="https://www.amazon.fr/s?k=brosse+nettoyage+panneau+solaire+t%C3%A9lescopique&tag=monbalconsola-21" target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">Voir sur Amazon</a></p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Chiffons microfibre</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un lot suffit pour des ann&eacute;es. &Agrave; laver sans adoucissant, qui laisse un film gras sur la vitre. <a href="https://www.amazon.fr/s?k=chiffon+microfibre+lot&tag=monbalconsola-21" target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">Voir sur Amazon</a></p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Prise connect&eacute;e pour mesurer le gain</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Pour savoir si le nettoyage a servi (&eacute;tape 5), une prise &agrave; mesure de consommation affiche la production avant et apr&egrave;s. <Link href="/blog/prises-connectees-suivi-solaire" className="text-green hover:underline">Notre comparatif des prises</Link>. <AffLink item={BUY.tapoP110ManoMano} position="mid_article">Voir la Tapo P110 (FR) chez ManoMano &rarr;</AffLink></p>
                </div>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-10">
              <p className="font-semibold text-lg mb-2">Combien produirait un panneau propre sur votre balcon&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Estimez la production attendue selon votre d&eacute;partement et votre orientation.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer ma production &rarr;
              </Link>
            </div>

            <AffiliateCTA
              productName="TP-Link Tapo P110"
              merchantName="Amazon"
              affiliateUrl="https://www.amazon.fr/dp/B09J1497Y4?tag=monbalconsola-21"
              label="Mesurer ma production avec la Tapo P110"
              variant="box"
              position="footer-box"
            />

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
                <Link href="/blog/production-solaire-ete-vs-hiver" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Production &eacute;t&eacute;, hiver et sous-production</h3>
                  <p className="text-xs text-charcoal-light mt-1">Production mois par mois (PVGIS) et diagnostic en 7 points si votre kit produit moins que pr&eacute;vu</p>
                </Link>
                <Link href="/guide/panneau-solaire-assurance-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Assurance d&apos;un panneau solaire de balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Gr&ecirc;le, vol, chute, responsabilit&eacute; civile&nbsp;: ce qui est garanti</p>
                </Link>
                <Link href="/guide/installer-kit-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Installer un kit solaire de balcon pas &agrave; pas</h3>
                  <p className="text-xs text-charcoal-light mt-1">Lestage, fixation, c&acirc;blage</p>
                </Link>
                <Link href="/guide/orientation-panneau-solaire-balcon#ombre" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Panneau solaire et ombre&nbsp;: optimiser la production</h3>
                  <p className="text-xs text-charcoal-light mt-1">M&ecirc;me effet que la salissure&nbsp;: une cellule bloqu&eacute;e p&eacute;nalise toute la cha&icirc;ne</p>
                </Link>
                <Link href="/accessoires" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Accessoires utiles pour un kit solaire de balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Rallonge &eacute;tanche, prise connect&eacute;e, fixation</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>Sources&nbsp;:</strong> NREL (National Renewable Energy Laboratory) sur l&apos;encrassement, norme IEC 61215 (essais de gr&ecirc;le et de charge m&eacute;canique), fiches techniques Sunology, Beem, EcoFlow, retours d&apos;utilisateurs forum-photovoltaique.fr. Tarif r&eacute;glement&eacute; Base en vigueur&nbsp;: {KWH_PRICE_LABEL}.{' '}
                <Link href="/methodologie" className="text-green hover:underline">Notre m&eacute;thodologie</Link>.
              </p>
              <p className="text-xs text-stone leading-relaxed mt-2">
                <strong>Transparence&nbsp;:</strong> liens Amazon et ManoMano affili&eacute;s&nbsp;: nous touchons une commission sans surco&ucirc;t pour vous. Produits s&eacute;lectionn&eacute;s sur fiche, non test&eacute;s physiquement&nbsp;; prix indicatifs. Notre analyse reste ind&eacute;pendante.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
