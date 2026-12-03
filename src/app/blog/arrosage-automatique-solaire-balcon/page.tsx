import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';

const PAGE_URL = 'https://monbalconsolaire.fr/blog/arrosage-automatique-solaire-balcon';
const AMAZON_TAG = 'monbalconsola-21';
const amazon = (asin: string) => `https://www.amazon.fr/dp/${asin}?tag=${AMAZON_TAG}`;

export const metadata: Metadata = withCanonicalOg({
  title: 'Arrosage automatique solaire balcon : 6 kits analysés',
  description:
    'Arrosage automatique solaire pour balcon sans robinet : réservoir, hauteur de pompage, goutteurs, hiver. 6 kits analysés (Gardena AquaBloom, RainPoint).',
  alternates: { canonical: PAGE_URL },
});

const faqData = [
  {
    question: 'Peut-on installer un arrosage automatique sur un balcon sans robinet ?',
    answer:
      'Oui, c\'est même l\'usage prévu de ces kits. La pompe puise dans un réservoir (bidon, seau, bac de récupération d\'eau de pluie) et le panneau solaire recharge sa batterie. Aucun raccordement à l\'eau ni à l\'électricité n\'est nécessaire. La seule contrainte est de remplir le réservoir à temps.',
  },
  {
    question: 'Combien de plantes peut arroser un kit solaire ?',
    answer:
      'Selon les fiches des fabricants : jusqu\'à 20 plantes pour le Gardena AquaBloom, 30 pour l\'AquaBloom L, 15 pour la plupart des kits RainPoint, Beday, KINEVI ou uksunvi. Ce chiffre correspond au nombre de goutteurs fournis. Une longue jardinière peut en demander deux ou trois à elle seule.',
  },
  {
    question: 'Que se passe-t-il si le réservoir est vide ?',
    answer:
      'Les modèles qui ont un capteur de niveau (KINEVI, uksunvi) s\'arrêtent et préviennent : le uksunvi émet un bip quand l\'eau manque. Sur les autres, la pompe tourne à vide pendant la durée programmée. Choisissez un réservoir assez grand pour la durée de vos absences et testez le débit réel avant de partir.',
  },
  {
    question: 'À quoi sert le dispositif anti-siphon ?',
    answer:
      'Si le réservoir est placé plus haut que les goutteurs, l\'eau peut continuer à couler par gravité une fois la pompe arrêtée, jusqu\'à vider le bidon. Le clapet anti-siphon casse cet effet. Il est fourni avec plusieurs kits (KINEVI, uksunvi). À défaut, posez le réservoir au sol, plus bas que les jardinières.',
  },
  {
    question: 'Faut-il rentrer l\'arrosage solaire en hiver ?',
    answer:
      'Oui. L\'eau qui gèle dans la pompe ou dans les tuyaux fins peut les fendre. En fin de saison, videz le réservoir et les tuyaux, puis rentrez le boîtier (pompe, programmateur, batterie) au sec. Les fabricants ne promettent pas de tenue au gel sur ces modèles.',
  },
  {
    question: 'Un kit d\'arrosage solaire suffit-il pour partir en vacances ?',
    answer:
      'C\'est son principal intérêt. Gardena présente l\'AquaBloom comme une solution pour la période des vacances. Deux conditions : un réservoir dimensionné pour toute l\'absence, et un essai d\'une semaine avant le départ pour régler durée et fréquence plante par plante.',
  },
];

type Kit = {
  nom: string;
  asin: string;
  prix: string;
  avis: string;
  plantes: string;
  energie: string;
  reservoir: string;
  pointsCles: string[];
  limites: string[];
  pourQui: string;
};

const kits: Kit[] = [
  {
    nom: 'Gardena AquaBloom (kit de base)',
    asin: 'B07YSTB5HX',
    prix: 'environ 106 €',
    avis: '4,1/5 · 1 900+ avis',
    plantes: 'Jusqu\'à 20',
    energie: 'Panneau intégré + 3 piles rechargeables AA 1,2 V 2 400 mAh',
    reservoir: 'Non fourni',
    pointsCles: [
      'Pompe, panneau solaire et programmateur réunis dans un seul boîtier',
      'Hauteur d\'arrosage jusqu\'à 4 m au-dessus du réservoir selon Gardena',
      '20 m de tuyau de distribution, 8 raccords en T, filtre',
      'Le plus gros volume d\'avis de la sélection',
    ],
    limites: [
      'Réservoir à prévoir (un bidon ou un bac suffit)',
      'Goutteurs non inclus dans ce kit de base selon la liste du contenu',
    ],
    pourQui: 'Balcon de 10 à 20 pots, quand on a déjà un récipient pour l\'eau',
  },
  {
    nom: 'Gardena AquaBloom avec réserve d\'eau',
    asin: 'B09J92JPTP',
    prix: 'environ 132 €',
    avis: '4,2/5 · 870+ avis',
    plantes: 'Jusqu\'à 20',
    energie: 'Panneau intégré + 3 piles rechargeables AA',
    reservoir: '10,5 L inclus',
    pointsCles: [
      'Kit complet : réservoir de 10,5 L et 20 goutteurs à compensation de pression (0,5 l/h)',
      'Les goutteurs à compensation de pression donnent le même débit au premier et au dernier pot',
      'Réservoir composé à plus de 80 % de plastique recyclé selon la fiche',
    ],
    limites: [
      '10,5 L, c\'est court pour 20 plantes en plein été : à compléter par un plus grand bidon pour les longues absences',
      'Environ 26 € de plus que le kit de base',
    ],
    pourQui: 'Premier équipement, quand on veut tout dans la même boîte',
  },
  {
    nom: 'Gardena AquaBloom L',
    asin: 'B0DNFHQQ9W',
    prix: 'environ 159 €',
    avis: '4,3/5 · 290+ avis',
    plantes: 'Jusqu\'à 30',
    energie: 'Panneau intégré + batterie lithium-ion',
    reservoir: 'Non fourni',
    pointsCles: [
      '20 goutteurs à 2 l/h et 10 goutteurs à 0,5 l/h : deux débits pour mélanger grands bacs et petits pots',
      'Batterie lithium-ion à la place des piles AA',
      'Pensé aussi pour les carrés potagers surélevés',
    ],
    limites: [
      'Le plus cher de la sélection',
      'Stock limité sur Amazon au 3 décembre 2026',
    ],
    pourQui: 'Grande terrasse ou balcon potager avec des bacs gourmands en eau',
  },
  {
    nom: 'RainPoint kit goutte-à-goutte solaire 45 L/h',
    asin: 'B0CCSBZX51',
    prix: 'environ 80 €',
    avis: '4,4/5 · 370+ avis',
    plantes: 'Jusqu\'à 15',
    energie: 'Panneau de 5 W + batterie de 2 600 mAh',
    reservoir: 'Non fourni',
    pointsCles: [
      'Débit annoncé de 45 L/h et hauteur de pompage de 4 m',
      'Écran LCD : durée de 15 s à 30 min, fréquence de 12 h à 7 jours, heure de départ',
      'Mode « retard de pluie » (24, 48 ou 72 h) et arrosage manuel',
    ],
    limites: [
      'Débit élevé : sur de petits pots, gardez des durées très courtes',
      'Pas de capteur de niveau d\'eau mentionné',
    ],
    pourQui: 'Ceux qui veulent régler finement l\'heure et la fréquence',
  },
  {
    nom: 'Beday kit goutte-à-goutte solaire avec capteur d\'humidité',
    asin: 'B0D9416KX8',
    prix: 'environ 50 €',
    avis: '4,3/5 · 570+ avis',
    plantes: 'Jusqu\'à 15',
    energie: 'Panneau solaire + batterie intégrée',
    reservoir: 'Non fourni',
    pointsCles: [
      'Capteur d\'humidité du sol fourni : arrosage selon la terre, pas seulement selon l\'horloge',
      'Trois modes : programmation, mesure d\'humidité, manuel',
      'Tuyau de 15 m (50 pieds), 15 pointes d\'arrosage, filtre et clapet anti-retour',
    ],
    limites: [
      'Fiche en partie en allemand',
      'Un seul capteur : il juge pour tous les pots, choisissez un pot représentatif',
    ],
    pourQui: 'Balcon exposé où les besoins changent beaucoup d\'une semaine à l\'autre',
  },
  {
    nom: 'KINEVI kit solaire 15 plantes avec capteur de niveau',
    asin: 'B0GHFR8LH5',
    prix: 'environ 28 €',
    avis: '4,2/5 · 240+ avis',
    plantes: 'Jusqu\'à 15',
    energie: 'Panneau 5 V / 3 W + batterie de 2 200 mAh',
    reservoir: 'Non fourni',
    pointsCles: [
      'Le moins cher de la sélection',
      'Capteur de niveau d\'eau et dispositif anti-siphon fournis',
      '22 modes : durée de 1 à 30 min, fréquence de 1 à 12 h',
    ],
    limites: [
      'Résistance à l\'eau IPX5 seulement : à abriter des grosses pluies',
      'Fréquence maximale de 12 h : pas de cycle tous les 2 ou 3 jours',
    ],
    pourQui: 'Petit budget, quelques jardinières, usage en été',
  },
];

export default function ArrosageSolaireBalconPage() {
  return (
    <>
      <SchemaArticle
        title="Arrosage automatique solaire pour balcon : 6 kits analysés"
        description="Arroser ses jardinières de balcon sans robinet ni prise : fonctionnement d'un kit solaire, réservoir, hauteur de pompage, hiver, et 6 kits Amazon analysés."
        url={PAGE_URL}
        datePublished="2026-12-03"
        dateModified="2026-12-03"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Arrosage automatique solaire' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Arrosage automatique solaire' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">S&eacute;lection 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Arrosage automatique solaire pour balcon&nbsp;: 6 kits analys&eacute;s
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Sur un balcon, il y a rarement un robinet et souvent pas de prise. Les kits d&apos;arrosage solaires contournent les deux&nbsp;: une petite pompe puise dans un bidon, un panneau recharge la batterie, un programmateur d&eacute;cide quand arroser. Voici comment ils fonctionnent, ce qu&apos;il faut v&eacute;rifier avant d&apos;acheter, et six kits disponibles sur Amazon.fr compar&eacute;s sur leur fiche technique.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>3 d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>9 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel</h2>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li><strong className="text-green">{'✓'} Le plus simple&nbsp;:</strong> Gardena AquaBloom avec r&eacute;serve d&apos;eau (environ 132&nbsp;&euro;), tout est dans la bo&icirc;te.</li>
              <li><strong className="text-green">{'✓'} Le plus r&eacute;glable&nbsp;:</strong> RainPoint (environ 80&nbsp;&euro;), avec &eacute;cran, fr&eacute;quence jusqu&apos;&agrave; 7 jours et retard de pluie.</li>
              <li><strong className="text-green">{'✓'} Le moins cher&nbsp;:</strong> KINEVI (environ 28&nbsp;&euro;), avec capteur de niveau et anti-siphon, pour un usage estival.</li>
              <li><strong className="text-amber-dark">{'⚠'} &Agrave; pr&eacute;voir&nbsp;:</strong> un r&eacute;servoir assez grand, un essai avant de partir, et le rangement du bo&icirc;tier avant le gel.</li>
            </ul>
          </div>

          <AffiliateCTA
            productName="Gardena AquaBloom avec réserve d'eau"
            merchantName="Amazon"
            affiliateUrl={amazon('B09J92JPTP')}
            label="Voir le Gardena AquaBloom avec réserve sur Amazon"
            variant="secondary"
            position="after-top-pick"
            price="environ 132 €"
          />

          <div className="space-y-10 mt-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Comment fonctionne un arrosage solaire de balcon</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Tous les kits de cette s&eacute;lection reposent sur le m&ecirc;me sch&eacute;ma. Une <strong>pompe</strong> plong&eacute;e (ou reli&eacute;e) dans un r&eacute;servoir envoie l&apos;eau dans un tuyau fin. Des <strong>raccords en T</strong> r&eacute;partissent ce tuyau vers chaque pot, o&ugrave; un <strong>goutteur</strong> ou une pointe d&apos;arrosage d&eacute;livre l&apos;eau au pied de la plante. Un <strong>programmateur</strong> fixe la dur&eacute;e et la fr&eacute;quence, et un <strong>panneau solaire</strong> recharge la batterie qui alimente le tout.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Le panneau n&apos;a pas besoin d&apos;&ecirc;tre grand&nbsp;: la pompe ne tourne que quelques minutes par jour. Sur un balcon expos&eacute; nord, la recharge reste possible en lumi&egrave;re diffuse, mais plus lente. Comme pour une guirlande, c&apos;est la position du panneau qui compte&nbsp;; notre guide sur <Link href="/guide/orientation-panneau-solaire-balcon" className="text-green hover:underline">l&apos;orientation d&apos;un panneau de balcon</Link> s&apos;applique aussi &agrave; ces petits mod&egrave;les.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 5 points &agrave; v&eacute;rifier avant d&apos;acheter</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">1. Le nombre de goutteurs, pas le nombre de &laquo;&nbsp;plantes&nbsp;&raquo;</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Le chiffre affich&eacute; (15, 20, 30 plantes) correspond aux goutteurs fournis. Une jardini&egrave;re d&apos;un m&egrave;tre en demande souvent deux ou trois. Comptez vos points d&apos;arrosage, pas vos pots.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">2. La hauteur de pompage</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Gardena et RainPoint annoncent 4&nbsp;m. Utile si les jardini&egrave;res sont accroch&eacute;es au garde-corps et le bidon pos&eacute; au sol. Les fiches des kits les moins chers ne donnent souvent pas ce chiffre.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">3. Le d&eacute;bit et la plage de r&eacute;glage</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un goutteur de 0,5&nbsp;l/h qui coule 15 minutes d&eacute;livre 0,125&nbsp;L. Avec 2&nbsp;l/h, c&apos;est quatre fois plus. V&eacute;rifiez que la dur&eacute;e minimale et la fr&eacute;quence maximale du programmateur collent &agrave; vos plantes&nbsp;: certains kits ne savent pas espacer au-del&agrave; de 12&nbsp;h.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">4. Capteur de niveau et anti-siphon</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Le capteur de niveau &eacute;vite de faire tourner la pompe &agrave; sec. L&apos;anti-siphon emp&ecirc;che le r&eacute;servoir de se vider par gravit&eacute; s&apos;il est plus haut que les pots. Deux pi&egrave;ces bon march&eacute;, pr&eacute;sentes sur les kits KINEVI et uksunvi.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">5. L&apos;&eacute;tanch&eacute;it&eacute; du bo&icirc;tier</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Les indices vont d&apos;IPX5 (projections, KINEVI) &agrave; IP67 (immersion temporaire, uksunvi). Sur un balcon ouvert aux averses, un bo&icirc;tier IPX5 se place sous l&apos;avanc&eacute;e du balcon du dessus.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 6 kits compar&eacute;s</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-xs border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-2.5 rounded-tl-xl font-semibold">Kit</th>
                      <th className="text-center p-2.5 font-semibold">Plantes</th>
                      <th className="text-center p-2.5 font-semibold">R&eacute;servoir</th>
                      <th className="text-center p-2.5 font-semibold">Prix</th>
                      <th className="text-center p-2.5 rounded-tr-xl font-semibold">Avis Amazon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kits.map((k, i) => (
                      <tr key={k.asin} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-cream/50' : ''}`}>
                        <td className="p-2.5 font-semibold">
                          {k.nom}
                          <br />
                          <a href={amazon(k.asin)} target="_blank" rel="sponsored noopener" className="text-green hover:underline text-[11px]">Voir sur Amazon</a>
                        </td>
                        <td className="text-center p-2.5">{k.plantes}</td>
                        <td className="text-center p-2.5">{k.reservoir}</td>
                        <td className="text-center p-2.5 font-mono">{k.prix}</td>
                        <td className="text-center p-2.5">{k.avis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed mb-6">
                Kits analys&eacute;s sur leur fiche Amazon.fr, la liste du contenu et les avis clients, sans manipulation physique. Prix, notes et disponibilit&eacute; relev&eacute;s le 3 d&eacute;cembre 2026.
              </p>
              <div className="space-y-6">
                {kits.map((k, i) => (
                  <div key={k.asin} className="card-lg">
                    <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                      <h3 className="font-bold text-lg">{i + 1}. {k.nom}</h3>
                      <div className="text-right">
                        <div className="font-mono font-bold text-lg">{k.prix}</div>
                        <div className="text-xs text-stone">{k.avis}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs mb-4">
                      <div className="bg-cream rounded-brand p-2"><span className="text-stone">&Eacute;nergie</span><br /><strong>{k.energie}</strong></div>
                      <div className="bg-cream rounded-brand p-2"><span className="text-stone">R&eacute;servoir</span><br /><strong>{k.reservoir}</strong></div>
                      <div className="bg-cream rounded-brand p-2"><span className="text-stone">Pour qui</span><br /><strong>{k.pourQui}</strong></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-xs mb-4">
                      <div>
                        <p className="font-bold text-green mb-1">Points forts</p>
                        <ul className="space-y-1 text-charcoal-light">
                          {k.pointsCles.map((x, j) => <li key={j}>{'✓'} {x}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="font-bold text-amber-dark mb-1">Limites</p>
                        <ul className="space-y-1 text-charcoal-light">
                          {k.limites.map((x, j) => <li key={j}>{'✗'} {x}</li>)}
                        </ul>
                      </div>
                    </div>
                    <a href={amazon(k.asin)} target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex text-sm">
                      Voir sur Amazon &rarr;
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed mt-6">
                &Eacute;cart&eacute; de la s&eacute;lection mais &agrave; conna&icirc;tre&nbsp;: le <a href={amazon('B0CRDPLDVR')} target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">kit uksunvi (environ 40&nbsp;&euro;)</a>, bo&icirc;tier IP67, batterie de 2&nbsp;200&nbsp;mAh, alarme sonore quand l&apos;eau manque, 15 plantes. Il lui manque seulement le volume d&apos;avis des autres (une centaine au 3 d&eacute;cembre 2026).
              </p>
            </section>

            <AffiliateCTA
              productName="RainPoint kit goutte-à-goutte solaire"
              merchantName="Amazon"
              affiliateUrl={amazon('B0CCSBZX51')}
              label="Voir le kit RainPoint sur Amazon"
              variant="inline"
              position="after-selection"
              price="environ 80 €"
            />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Installer le kit en 6 &eacute;tapes</h2>
              <ol className="text-sm text-charcoal-light space-y-2 list-decimal pl-5">
                <li><strong>Placer le r&eacute;servoir</strong> au sol du balcon, &agrave; l&apos;ombre si possible (l&apos;eau chauffe moins et les algues poussent moins vite), et de pr&eacute;f&eacute;rence plus bas que les pots.</li>
                <li><strong>Fixer le panneau</strong> l&agrave; o&ugrave; il voit le ciel le plus longtemps, souvent sur le garde-corps.</li>
                <li><strong>D&eacute;rouler le tuyau</strong> le long des jardini&egrave;res et le couper aux bonnes longueurs avant de poser les raccords en T.</li>
                <li><strong>Planter les goutteurs</strong> au pied des plantes, un ou plusieurs par pot selon sa taille, et boucher les sorties inutiles.</li>
                <li><strong>Programmer court</strong> au d&eacute;part, puis allonger&nbsp;: regardez si l&apos;eau ressort sous les pots, ce qui signale un exc&egrave;s.</li>
                <li><strong>Tester une semaine</strong> avant toute absence, en notant de combien baisse le r&eacute;servoir.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les erreurs &agrave; &eacute;viter</h2>
              <ul className="text-sm text-charcoal-light space-y-2">
                <li><span className="text-amber-dark font-bold">&#10007;</span> Partir en vacances sans avoir mesur&eacute; la consommation r&eacute;elle d&apos;eau sur quelques jours.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Poser le bidon sur une &eacute;tag&egrave;re au-dessus des pots sans anti-siphon&nbsp;: il se vide tout seul.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Laisser couler l&apos;eau en exc&egrave;s sur le balcon du voisin du dessous&nbsp;: une soucoupe sous chaque pot r&egrave;gle la question.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Oublier le bo&icirc;tier dehors en hiver avec de l&apos;eau dans la pompe.</li>
              </ul>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
              <p className="font-semibold text-lg mb-2">Et si le panneau du balcon servait aussi &agrave; la maison&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Un kit solaire plug-and-play se branche sur une prise et r&eacute;duit la facture. Le calculateur estime sa production selon votre d&eacute;partement et votre orientation.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer ma production &rarr;
              </Link>
            </div>

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <span className="text-stone group-open:rotate-180 transition-transform">{'▼'}</span>
                    </summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/blog/fontaine-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Fontaine solaire pour balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pompes &agrave; batterie, bains d&apos;oiseaux, cascades&nbsp;: 5 mod&egrave;les analys&eacute;s</p>
                </Link>
                <Link href="/blog/lampes-solaires-balcon-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Lampes solaires pour balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Appliques, projecteurs, lanternes et lampes de table</p>
                </Link>
                <Link href="/blog/guirlande-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Guirlande solaire balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">8 mod&egrave;les et leur autonomie r&eacute;elle en hiver</p>
                </Link>
                <Link href="/accessoires" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Tous les accessoires</h3>
                  <p className="text-xs text-charcoal-light mt-1">Mesure, fixation, branchement et objets solaires pour le balcon</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <footer className="mt-10 pt-8 border-t border-border-light text-xs text-stone leading-relaxed space-y-2">
              <p>
                <strong>M&eacute;thodologie&nbsp;:</strong> kits analys&eacute;s sur leurs fiches Amazon.fr (caract&eacute;ristiques, contenu du colis, note et nombre d&apos;avis), relev&eacute;es le 3 d&eacute;cembre 2026, sans manipulation physique. Hauteurs de pompage, d&eacute;bits, capacit&eacute;s de batterie et nombres de plantes sont ceux annonc&eacute;s par les fabricants. Prix susceptibles de varier.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.
              </p>
              <p>
                <strong>Transparence affili&eacute;&nbsp;:</strong> les liens Amazon de cet article sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela ne change pas nos recommandations&nbsp;: chaque kit a ses limites, d&eacute;taill&eacute;es plus haut.
              </p>
            </footer>
          </div>
        </div>
      </article>
    </>
  );
}
