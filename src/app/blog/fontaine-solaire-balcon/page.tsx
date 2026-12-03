import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';

const PAGE_URL = 'https://monbalconsolaire.fr/blog/fontaine-solaire-balcon';
const AMAZON_TAG = 'monbalconsola-21';
const amazon = (asin: string) => `https://www.amazon.fr/dp/${asin}?tag=${AMAZON_TAG}`;

export const metadata: Metadata = withCanonicalOg({
  title: 'Fontaine solaire balcon : 5 modèles analysés (2026)',
  description:
    'Fontaine solaire pour balcon ou terrasse : pompe avec ou sans batterie, poids de l\'eau, hiver. 5 modèles Amazon analysés, du bain d\'oiseaux à la cascade.',
  alternates: { canonical: PAGE_URL },
});

const faqData = [
  {
    question: 'Une fontaine solaire fonctionne-t-elle à l\'ombre ou par temps couvert ?',
    answer:
      'Une pompe sans batterie s\'arrête dès que le panneau ne reçoit plus assez de lumière : un nuage suffit à couper le jet. Les modèles avec batterie (2 200 à 3 000 mAh dans notre sélection) continuent quelques heures : Biling annonce 2 à 3 heures à pleine puissance pour son modèle à 3 000 mAh, SZMP 4 à 6 heures pour le sien à 2 200 mAh.',
  },
  {
    question: 'Une fontaine solaire marche-t-elle la nuit ?',
    answer:
      'Seulement si elle a une batterie, et pour peu de temps. Biling précise même que sa pompe à batterie ne fonctionne pas la nuit. Les modèles à LED, comme celui de SZMP, utilisent la batterie pour éclairer et faire tourner la pompe après le coucher du soleil, dans la limite de sa capacité.',
  },
  {
    question: 'Quel poids pour une fontaine sur un balcon ?',
    answer:
      'Un litre d\'eau pèse un kilo. Un bain d\'oiseaux de 5,5 L ajoute donc 5,5 kg d\'eau, une vasque de 30 L en ajoute 30. La fontaine cascade Teamson pèse 10,5 kg à vide selon sa fiche. Sur un balcon ancien ou en porte-à-faux, placez les charges lourdes près du mur, et en copropriété vérifiez le règlement.',
  },
  {
    question: 'Faut-il rentrer la fontaine solaire en hiver ?',
    answer:
      'Oui pour la pompe. Une pompe immergée dans une eau qui gèle peut se fendre. Videz le bac, rincez la pompe et le filtre, et rangez-les au sec jusqu\'au printemps. Les vasques en résine se rentrent aussi si possible : l\'eau qui gèle dans un creux peut les faire éclater.',
  },
  {
    question: 'Comment éviter que la pompe se bouche ?',
    answer:
      'En nettoyant le filtre ou l\'éponge régulièrement et en changeant l\'eau. Plusieurs modèles (POPOSOAP, Biling) ont un filtre et une coupure automatique quand l\'eau manque, ce qui protège la pompe d\'un fonctionnement à sec. Les feuilles et le calcaire restent les premières causes de baisse du jet.',
  },
  {
    question: 'Une fontaine solaire est-elle bruyante ?',
    answer:
      'La pompe elle-même est discrète ; c\'est la chute d\'eau qui fait le bruit. Un jet vertical dans une vasque peu profonde clapote, une cascade à plusieurs niveaux produit un bruit d\'eau continu, que Teamson présente comme un moyen de couvrir les bruits de la rue. Pensez aux voisins si la fontaine tourne tôt le matin.',
  },
];

type Fontaine = {
  nom: string;
  asin: string;
  type: string;
  prix: string;
  avis: string;
  energie: string;
  pointsCles: string[];
  limites: string[];
  pourQui: string;
};

const fontaines: Fontaine[] = [
  {
    nom: 'POPOSOAP pompe solaire 6,5 W avec batterie',
    asin: 'B0FW52TNXV',
    type: 'Pompe à poser dans un bac',
    prix: 'environ 39 €',
    avis: '4,2/5 · 220+ avis',
    energie: 'Panneau en verre 6,5 W, batterie de 3 000 mAh, 240 l/h',
    pointsCles: [
      'Meilleure note de la sélection pour une pompe seule',
      'Capteur de manque d\'eau : la pompe se met en protection si le niveau baisse',
      '5 buses, 8 effets de jet et 1,5 m de tuyau pour monter une petite cascade',
      'Utilisable immergée ou flottante',
    ],
    limites: [
      'Bac ou vasque à prévoir',
      'Garantie d\'un an seulement',
    ],
    pourQui: 'Transformer un grand pot étanche ou une jardinière en fontaine',
  },
  {
    nom: 'Biling pompe solaire 6 W avec batterie',
    asin: 'B0DP8TH9QB',
    type: 'Pompe à poser dans un bac',
    prix: 'environ 40 €',
    avis: '3,9/5 · 440+ avis',
    energie: 'Panneau en verre 6 W, batterie de 3 000 mAh',
    pointsCles: [
      'Protection contre le fonctionnement à sec et filtre en coton',
      '10 buses différentes',
      'Longueur de 3 m indiquée sur la fiche (câble étanche) : le panneau peut aller au soleil, la vasque rester à l\'ombre',
    ],
    limites: [
      'Le fabricant annonce 2 à 3 h à pleine puissance sur batterie, et pas de fonctionnement la nuit',
      'Note moyenne en dessous de 4/5',
    ],
    pourQui: 'Balcon où le soleil et l\'emplacement de la fontaine ne coïncident pas',
  },
  {
    nom: 'SZMP pompe flottante 3,5 W avec LED',
    asin: 'B0G24W4VSH',
    type: 'Pompe flottante',
    prix: 'environ 20 €',
    avis: '3,7/5 · 4 700+ avis',
    energie: 'Panneau 3,5 W, batterie de 2 200 mAh, 8 LED',
    pointsCles: [
      'La plus vendue de la sélection, de loin',
      'Batterie annoncée pour 4 à 6 h à pleine puissance',
      '8 buses et 4 fixations pour garder la pompe au centre de la vasque',
    ],
    limites: [
      'Note moyenne la plus basse de la sélection',
      'Pompe flottante : il faut une vasque assez large pour qu\'elle n\'arrose pas le balcon',
    ],
    pourQui: 'Bain d\'oiseaux ou petite vasque existante, petit budget',
  },
  {
    nom: 'VIVOHOME bain d\'oiseaux avec fontaine solaire',
    asin: 'B0G25HCPHS',
    type: 'Bain d\'oiseaux complet',
    prix: 'environ 65 €',
    avis: '4,2/5 · 80 avis',
    energie: 'Pompe solaire 1,4 W sans batterie',
    pointsCles: [
      'Tout-en-un : vasque sur pied métallique et pompe solaire',
      'Vasque de 5,5 L, aussi utilisable en mangeoire',
      '4 buses, jet de 10 à 50 cm selon la fiche, arrêt automatique quand le bassin est sec',
    ],
    limites: [
      'Sans batterie : le jet s\'arrête dès que le soleil se cache',
      'Encombrement d\'un bain d\'oiseaux sur pied (le titre de la fiche annonce 74 cm)',
    ],
    pourQui: 'Terrasse ou grand balcon, pour attirer les oiseaux',
  },
  {
    nom: 'Teamson Home fontaine cascade solaire 4 niveaux',
    asin: 'B08Y5YWMRV',
    type: 'Fontaine cascade complète',
    prix: 'environ 135 €',
    avis: '3,6/5 · 390+ avis',
    energie: 'Pompe solaire et LED incluses',
    pointsCles: [
      'Prête à poser : 4 vasques en cascade sur un décor de rochers',
      'Polyrésine traitée contre la rouille, LED sous l\'eau',
      '43 × 30 × 69 cm pour 10,5 kg à vide selon la fiche',
    ],
    limites: [
      'Note moyenne de 3,6/5 : lisez les avis récents avant d\'acheter',
      'La plus chère et la plus lourde de la sélection',
    ],
    pourQui: 'Coin détente sur une terrasse, quand on veut le bruit de l\'eau',
  },
];

export default function FontaineSolaireBalconPage() {
  return (
    <>
      <SchemaArticle
        title="Fontaine solaire pour balcon : 5 modèles analysés (2026)"
        description="Fontaine solaire sur un balcon ou une terrasse : pompe avec ou sans batterie, poids de l'eau, entretien, hiver, et 5 modèles Amazon analysés."
        url={PAGE_URL}
        datePublished="2026-12-03"
        dateModified="2026-12-03"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Fontaine solaire balcon' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Fontaine solaire balcon' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">S&eacute;lection 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Fontaine solaire pour balcon&nbsp;: 5 mod&egrave;les analys&eacute;s
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Une fontaine solaire, c&apos;est une petite pompe, un panneau et de l&apos;eau qui bouge, sans c&acirc;ble jusqu&apos;&agrave; une prise. Sur un balcon, il faut pourtant r&eacute;gler trois questions avant de commander&nbsp;: avec ou sans batterie, o&ugrave; mettre le panneau, et combien p&egrave;se l&apos;ensemble une fois rempli. Voici les r&eacute;ponses, puis cinq mod&egrave;les disponibles sur Amazon.fr, de la pompe &agrave; 20&nbsp;&euro; &agrave; la cascade pr&ecirc;te &agrave; poser.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>3 d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>8 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel</h2>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li><strong className="text-green">{'✓'} Pour un bac ou une jardini&egrave;re&nbsp;:</strong> une pompe avec batterie, comme la POPOSOAP 6,5&nbsp;W (environ 39&nbsp;&euro;).</li>
              <li><strong className="text-green">{'✓'} Pour les oiseaux&nbsp;:</strong> le bain d&apos;oiseaux VIVOHOME avec pompe incluse (environ 65&nbsp;&euro;).</li>
              <li><strong className="text-green">{'✓'} Pour le bruit de l&apos;eau&nbsp;:</strong> une cascade compl&egrave;te, en acceptant 10&nbsp;kg et plus sur le balcon.</li>
              <li><strong className="text-amber-dark">{'⚠'} &Agrave; savoir&nbsp;:</strong> les notes moyennes de cette cat&eacute;gorie sont plus basses qu&apos;ailleurs (3,6 &agrave; 4,2/5 dans notre s&eacute;lection). Lisez les avis r&eacute;cents.</li>
            </ul>
          </div>

          <AffiliateCTA
            productName="POPOSOAP pompe solaire 6,5 W avec batterie"
            merchantName="Amazon"
            affiliateUrl={amazon('B0FW52TNXV')}
            label="Voir la pompe solaire POPOSOAP sur Amazon"
            variant="secondary"
            position="after-top-pick"
            price="environ 39 €"
          />

          <div className="space-y-10 mt-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Avec ou sans batterie&nbsp;: la vraie diff&eacute;rence</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Une pompe <strong>sans batterie</strong> est branch&eacute;e en direct sur son panneau. Elle d&eacute;marre en quelques secondes au soleil, et s&apos;arr&ecirc;te d&egrave;s qu&apos;un nuage passe ou que l&apos;ombre de l&apos;immeuble d&apos;en face arrive. C&apos;est le cas de la pompe du bain d&apos;oiseaux VIVOHOME.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Une pompe <strong>avec batterie</strong> stocke une partie de l&apos;&eacute;nergie et lisse ces coupures. Les mod&egrave;les de notre s&eacute;lection annoncent 2&nbsp;200 &agrave; 3&nbsp;000&nbsp;mAh, pour quelques heures de fonctionnement sans soleil. Sur un balcon qui n&apos;a que la lumi&egrave;re du matin ou de l&apos;apr&egrave;s-midi, c&apos;est presque indispensable.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Trois contraintes propres au balcon</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Le panneau doit voir le ciel, pas la fontaine</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Avec un c&acirc;ble entre les deux (3&nbsp;m indiqu&eacute;s sur la fiche de la Biling), le panneau peut aller sur le garde-corps pendant que la vasque reste au calme contre le mur. Le principe d&apos;orientation est le m&ecirc;me que pour un panneau de kit solaire&nbsp;: voir notre guide sur <Link href="/guide/orientation-panneau-solaire-balcon" className="text-green hover:underline">l&apos;orientation au balcon</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1 text-green">Le poids de l&apos;eau</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un litre p&egrave;se un kilo. Une vasque de 30&nbsp;L, c&apos;est 30&nbsp;kg d&apos;eau en plus du contenant. Placez les charges lourdes pr&egrave;s du mur porteur plut&ocirc;t qu&apos;au bord du balcon.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">Les &eacute;claboussures chez le voisin</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un jet haut dans une vasque &eacute;troite, avec du vent, finit sur le sol du balcon et parfois plus bas. Choisissez une buse basse ou un jet en cloche, et une vasque large.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 5 mod&egrave;les compar&eacute;s</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-xs border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-2.5 rounded-tl-xl font-semibold">Mod&egrave;le</th>
                      <th className="text-center p-2.5 font-semibold">Type</th>
                      <th className="text-center p-2.5 font-semibold">Prix</th>
                      <th className="text-center p-2.5 rounded-tr-xl font-semibold">Avis Amazon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fontaines.map((f, i) => (
                      <tr key={f.asin} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-cream/50' : ''}`}>
                        <td className="p-2.5 font-semibold">
                          {f.nom}
                          <br />
                          <a href={amazon(f.asin)} target="_blank" rel="sponsored noopener" className="text-green hover:underline text-[11px]">Voir sur Amazon</a>
                        </td>
                        <td className="text-center p-2.5">{f.type}</td>
                        <td className="text-center p-2.5 font-mono">{f.prix}</td>
                        <td className="text-center p-2.5">{f.avis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-charcoal-light leading-relaxed mb-6">
                Mod&egrave;les analys&eacute;s sur leur fiche Amazon.fr et les avis clients, sans manipulation physique. Prix, notes et disponibilit&eacute; relev&eacute;s le 3 d&eacute;cembre 2026.
              </p>
              <div className="space-y-6">
                {fontaines.map((f, i) => (
                  <div key={f.asin} className="card-lg">
                    <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                      <div>
                        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${i === 0 ? 'bg-green text-white' : 'bg-amber-pale text-amber-dark'}`}>{f.type}</span>
                        <h3 className="mt-2 font-bold text-lg">{i + 1}. {f.nom}</h3>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-lg">{f.prix}</div>
                        <div className="text-xs text-stone">{f.avis}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs mb-4">
                      <div className="bg-cream rounded-brand p-2"><span className="text-stone">&Eacute;nergie</span><br /><strong>{f.energie}</strong></div>
                      <div className="bg-cream rounded-brand p-2"><span className="text-stone">Pour qui</span><br /><strong>{f.pourQui}</strong></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-xs mb-4">
                      <div>
                        <p className="font-bold text-green mb-1">Points forts</p>
                        <ul className="space-y-1 text-charcoal-light">
                          {f.pointsCles.map((x, j) => <li key={j}>{'✓'} {x}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="font-bold text-amber-dark mb-1">Limites</p>
                        <ul className="space-y-1 text-charcoal-light">
                          {f.limites.map((x, j) => <li key={j}>{'✗'} {x}</li>)}
                        </ul>
                      </div>
                    </div>
                    <a href={amazon(f.asin)} target="_blank" rel="sponsored noopener" className="btn-affiliate inline-flex text-sm">
                      Voir sur Amazon &rarr;
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <AffiliateCTA
              productName="VIVOHOME bain d'oiseaux avec fontaine solaire"
              merchantName="Amazon"
              affiliateUrl={amazon('B0G25HCPHS')}
              label="Voir le bain d'oiseaux solaire VIVOHOME sur Amazon"
              variant="inline"
              position="after-selection"
              price="environ 65 €"
            />

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Monter sa propre fontaine de balcon</h2>
              <ol className="text-sm text-charcoal-light space-y-2 list-decimal pl-5">
                <li><strong>Choisir un contenant &eacute;tanche</strong>&nbsp;: grand pot &eacute;maill&eacute; sans trou, bac en zinc, vasque. Plus il est large, moins l&apos;eau &eacute;clabousse.</li>
                <li><strong>Poser la pompe</strong> au fond (ou la laisser flotter si elle est faite pour), sur une pierre plate pour la sortir de la vase.</li>
                <li><strong>Placer le panneau</strong> au soleil, en profitant de la longueur du c&acirc;ble.</li>
                <li><strong>Choisir une buse basse</strong> pour commencer, puis monter si l&apos;eau reste dans le bac.</li>
                <li><strong>Surveiller le niveau</strong>&nbsp;: en &eacute;t&eacute;, l&apos;eau s&apos;&eacute;vapore vite et une pompe qui tourne &agrave; sec s&apos;ab&icirc;me, sauf mod&egrave;le avec coupure automatique.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les erreurs &agrave; &eacute;viter</h2>
              <ul className="text-sm text-charcoal-light space-y-2">
                <li><span className="text-amber-dark font-bold">&#10007;</span> Acheter une pompe sans batterie pour un balcon qui n&apos;a que deux ou trois heures de soleil direct.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Installer une vasque lourde au bord d&apos;un balcon ancien sans se poser la question de la charge.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Laisser la pompe dans l&apos;eau en hiver.</li>
                <li><span className="text-amber-dark font-bold">&#10007;</span> Ne jamais nettoyer le filtre&nbsp;: c&apos;est la premi&egrave;re cause de jet qui faiblit.</li>
              </ul>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
              <p className="font-semibold text-lg mb-2">Votre balcon a du soleil&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Le m&ecirc;me soleil peut faire tourner un kit solaire de balcon branch&eacute; sur une prise. Le calculateur estime sa production chez vous.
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
                <Link href="/blog/arrosage-automatique-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Arrosage automatique solaire pour balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Arroser ses jardini&egrave;res sans robinet ni prise&nbsp;: 6 kits analys&eacute;s</p>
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
                <strong>M&eacute;thodologie&nbsp;:</strong> mod&egrave;les analys&eacute;s sur leurs fiches Amazon.fr (caract&eacute;ristiques, note et nombre d&apos;avis), relev&eacute;es le 3 d&eacute;cembre 2026, sans manipulation physique. Puissances, capacit&eacute;s de batterie, autonomies, d&eacute;bits et dimensions sont ceux annonc&eacute;s par les vendeurs. Prix susceptibles de varier.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus</Link>.
              </p>
              <p>
                <strong>Transparence affili&eacute;&nbsp;:</strong> les liens Amazon de cet article sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela ne change pas nos recommandations&nbsp;: les notes moyennes et les limites de chaque mod&egrave;le sont indiqu&eacute;es telles quelles.
              </p>
            </footer>
          </div>
        </div>
      </article>
    </>
  );
}
