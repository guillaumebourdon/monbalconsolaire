import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { zendureUrl, BUY } from '@/lib/affiliate';
import { withCanonicalOg } from '@/lib/metadata';
import { calculateProductionKwh, calculateROIYears, calculateTotalSavings25Years, KWH_PRICE_EUR, KWH_PRICE_LABEL } from '@/lib/pricing';
import { PRODUCTS, priceLabel } from '@/data/products';

// Exemple calculé au build : Sunology PLAY à Lyon, plein sud (pricing.ts + products.ts).
const PLAY = PRODUCTS['sunology-play'];
const PROD = calculateProductionKwh({ kitPriceEur: PLAY.priceEur, kitPowerWc: PLAY.powerWc });
const valo = (ac: number) => ({ kwh: Math.round(PROD * ac), eur: Math.round(PROD * ac * KWH_PRICE_EUR) });
const AC40 = valo(0.4);
const AC70 = valo(0.7);
const AC85 = valo(0.85);
const pct = (a: number, b: number) => Math.round((a / b - 1) * 100);
const fr = (n: number) => n.toLocaleString('fr-FR');
const ZENDURE_PRICE = priceLabel('zendure-solarflow-800-pro-2');
// Retour sur investissement selon le taux d'autoconsommation (même kit, pricing.ts : inflation et dégradation incluses).
const KIT_PLAY = { kitPriceEur: PLAY.priceEur, kitPowerWc: PLAY.powerWc };
const ROI40 = calculateROIYears({ ...KIT_PLAY, autoconsoOverride: 0.4 });
const ROI85 = calculateROIYears({ ...KIT_PLAY, autoconsoOverride: 0.85 });
const TOT40 = Math.round(calculateTotalSavings25Years({ ...KIT_PLAY, autoconsoOverride: 0.4 }) / 10) * 10;
const TOT85 = Math.round(calculateTotalSavings25Years({ ...KIT_PLAY, autoconsoOverride: 0.85 }) / 10) * 10;

export const metadata: Metadata = withCanonicalOg({
  title: 'Autoconsommation solaire : fonctionnement et 8 astuces',
  description: 'Autoconsommation solaire : comment un kit de balcon alimente vos appareils, ce que devient le surplus, et 8 astuces pour passer de 40 % à 85 %.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/guide/optimiser-autoconsommation-solaire',
  },
});

const faqData = [
  {
    question: 'L’autoconsommation solaire, c’est quoi ?',
    answer: 'C’est le fait de consommer directement l’électricité que produit votre panneau. Au lieu d’acheter toute votre électricité à votre fournisseur, vous en produisez une partie vous-même, et votre facture baisse d’autant. La nuit ou quand le panneau produit moins que vos besoins, le réseau prend le relais automatiquement, sans coupure.',
  },
  {
    question: 'Que devient le surplus d’électricité ?',
    answer: 'Deux cas. Si votre kit est déclaré en CACSI (convention d’autoconsommation sans injection), vous vous engagez à ne rien injecter : l’onduleur est réglé en « zéro injection » (réglage, compteur type Shelly, boîtier du fabricant) ou une batterie absorbe le surplus. Sinon, vous déclarez la cession gratuite de votre surplus à Enedis (installations de 3 kW maximum) : le surplus part sur le réseau sans rémunération. Dans les deux cas, il ne vous fait rien économiser.',
  },
  {
    question: 'C\u2019est quoi le taux d\u2019autoconsommation ?',
    answer: 'C\u2019est le pourcentage de votre production solaire que vous consommez r\u00e9ellement au lieu de l\u2019injecter gratuitement sur le r\u00e9seau. \u00c0 40 %, vous perdez 60 % de votre production. \u00c0 85 %, vous valorisez presque tout. Plus ce taux est \u00e9lev\u00e9, plus votre kit est rentable.',
  },
  {
    question: 'Quel est le taux d\u2019autoconsommation moyen sans effort ?',
    answer: 'Sans aucune adaptation, un foyer actif en journ\u00e9e autoconsomme environ 40-50 % de sa production. Le reste part sur le r\u00e9seau sans r\u00e9mun\u00e9ration (cession gratuite du surplus \u00e0 Enedis) ou n\u2019est pas produit si le kit est r\u00e9gl\u00e9 en z\u00e9ro injection (CACSI). Avec des gestes simples (d\u00e9calage d\u2019appareils), on monte \u00e0 70-85 %. Avec une batterie, 85-95 %.',
  },
  {
    question: 'Faut-il une batterie pour bien autoconsommer ?',
    answer: `Non, c\u2019est le dernier recours. D\u00e9caler le lave-linge et le lave-vaisselle en journ\u00e9e est gratuit et fait passer de 40 % \u00e0 70 %. La batterie (Zendure SolarFlow 800 Pro 2 \u00e0 ${ZENDURE_PRICE} sans panneaux, Sunology PLAY MAX avec batterie 700 Wh \u00e0 ${priceLabel('sunology-play-max')}) fait passer de 70 % \u00e0 90 %+ mais co\u00fbte cher. Rentabilisez d\u2019abord les gestes gratuits.`,
  },
  {
    question: 'Comment savoir ce que j\u2019autoconsomme ?',
    answer: 'Deux m\u00e9thodes : (1) L\u2019app de votre kit (Sunology STREAM, Beem App) montre la production. (2) Une prise connect\u00e9e Tapo P110 (15 \u20ac) mesure les watts en temps r\u00e9el. Si le Linky montre 0 W d\u2019injection, c\u2019est que vous autoconsommez 100 % \u2014 bonne nouvelle.',
  },
  {
    question: 'Le ballon d\u2019eau chaude peut-il absorber le surplus ?',
    answer: 'Oui, c\u2019est m\u00eame le meilleur \u00ab absorbeur \u00bb de surplus. Un cumulus \u00e9lectrique consomme 1 500-2 000 W pendant 2-3h. Si vous le programmez aux heures de production solaire (11h-14h), il absorbe tout le surplus au lieu de chauffer en heures creuses. Gain potentiel : +15-25 % d\u2019autoconsommation.',
  },
  {
    question: 'Est-ce qu\u2019on peut programmer ses appareils facilement ?',
    answer: 'La plupart des lave-linge et lave-vaisselle r\u00e9cents ont un mode \u00ab d\u00e9part diff\u00e9r\u00e9 \u00bb. Sinon, une prise programmable (5-10 \u20ac) fait le travail. Pour le ballon d\u2019eau chaude, un contacteur horaire sur le tableau \u00e9lectrique (20 \u20ac, intervention simple) permet de choisir les heures de chauffe.',
  },
];

const astuces = [
  {
    num: '1',
    titre: 'D\u00e9caler le lave-linge en journ\u00e9e',
    gain: '+10-15 %',
    cout: 'Gratuit',
    detail: 'Un cycle de lave-linge consomme 500-2 000 W pendant 1-2h. En le lan\u00e7ant entre 11h et 14h (pic de production solaire), vous absorbez ce surplus au lieu de le perdre. Utilisez le mode \u00ab d\u00e9part diff\u00e9r\u00e9 \u00bb si vous n\u2019\u00eates pas l\u00e0.',
  },
  {
    num: '2',
    titre: 'D\u00e9caler le lave-vaisselle',
    gain: '+5-10 %',
    cout: 'Gratuit',
    detail: 'M\u00eame logique. Un cycle consomme 1 200-1 800 W. Lancez-le apr\u00e8s le d\u00e9jeuner (13h) au lieu du soir. Si vous avez les deux (lave-linge + lave-vaisselle), ne les lancez pas en m\u00eame temps \u2014 votre kit 450 W ne peut pas couvrir les deux.',
  },
  {
    num: '3',
    titre: 'Programmer le ballon d\u2019eau chaude en journ\u00e9e',
    gain: '+15-25 %',
    cout: '0-20 \u20ac',
    detail: 'Le cumulus \u00e9lectrique est le plus gros consommateur r\u00e9gulier du foyer (1 500-2 000 W, 2-3h par jour). Par d\u00e9faut il chauffe la nuit (heures creuses). Reprogrammez-le pour chauffer de 11h \u00e0 14h : il absorbe tout le surplus solaire. N\u00e9cessite un contacteur horaire sur le tableau (20 \u20ac, 30 min d\u2019installation).',
  },
  {
    num: '4',
    titre: 'Cuisiner \u00e0 l\u2019\u00e9lectricit\u00e9 le midi',
    gain: '+3-5 %',
    cout: 'Gratuit',
    detail: 'Si vous \u00eates chez vous le midi, cuisinez \u00e0 ce moment-l\u00e0 plut\u00f4t que le soir. Plaques \u00e0 induction, four, bouilloire \u2014 tout ce qui consomme du courant est \u00ab gratuit \u00bb quand le panneau produit. Le soir, le panneau ne produit plus.',
  },
  {
    num: '5',
    titre: 'Installer une prise connect\u00e9e pour mesurer',
    gain: 'Indirect',
    cout: '15 \u20ac',
    detail: 'Une Tapo P110 (15 \u20ac) branch\u00e9e entre le kit et la prise murale vous montre en temps r\u00e9el combien vous produisez. L\u2019app garde l\u2019historique jour/mois/ann\u00e9e. Sans mesure, vous ne savez pas si vos efforts fonctionnent.',
    lien: { href: '/blog/prises-connectees-suivi-solaire', label: 'Voir notre comparatif prises connect\u00e9es' },
    achat: { url: BUY.tapoP110Amazon.url, produit: BUY.tapoP110Amazon.product, marchand: 'Amazon', label: 'Voir la Tapo P110 sur Amazon' },
  },
  {
    num: '6',
    titre: 'Charger les appareils portables en journ\u00e9e',
    gain: '+2-3 %',
    cout: 'Gratuit',
    detail: 'T\u00e9l\u00e9phone, tablette, ordinateur portable, aspirateur robot, tondeuse \u00e9lectrique \u2014 branchez-les pendant les heures de production au lieu du soir. Chaque petit appareil absorbe du surplus.',
  },
  {
    num: '7',
    titre: 'Conna\u00eetre son talon de consommation',
    gain: 'Indirect',
    cout: 'Gratuit',
    detail: 'Votre talon (frigo + box + veilles = 150-300 W en permanence) est automatiquement couvert par le panneau pendant la journ\u00e9e. Si votre talon est \u00e9lev\u00e9 (> 200 W), votre autoconsommation de base est d\u00e9j\u00e0 bonne sans rien faire.',
    lien: { href: '/blog/talon-consommation-solaire', label: 'Comment mesurer votre talon' },
  },
  {
    num: '8',
    titre: 'Ajouter une batterie (dernier recours)',
    gain: '+20-30 %',
    cout: `\u00e0 partir de ${ZENDURE_PRICE}`,
    detail: `Si vous avez d\u00e9j\u00e0 optimis\u00e9 les gestes gratuits et que votre taux plafonne \u00e0 70 %, une batterie fait passer \u00e0 85-95 %. Le Zendure SolarFlow 800 Pro 2 (${ZENDURE_PRICE} sans panneaux, 1,92 kWh, prix v\u00e9rifi\u00e9 le 23 novembre 2026) est le plus abordable de notre s\u00e9lection : le SolarFlow 800 Plus, qui tenait ce r\u00f4le, est \u00e9puis\u00e9 chez Zendure (constat\u00e9 le 23/11/2026). Mais ne commencez pas par l\u00e0 \u2014 rentabilisez d\u2019abord les gestes gratuits.`,
    lien: { href: '/avis/zendure-solarflow', label: 'Voir l\u2019avis du SolarFlow 800 Plus' },
    achat: { url: zendureUrl(PRODUCTS['zendure-solarflow-800-pro-2'].url), produit: 'Zendure SolarFlow 800 Pro 2', marchand: 'Zendure', label: 'Voir le prix du 800 Pro 2 chez Zendure' },
  },
];

export default function OptimiserAutoconsommationPage() {
  return (
    <>
      <SchemaArticle
        title="Autoconsommation solaire : fonctionnement et 8 astuces"
        description="Comment un kit solaire de balcon alimente vos appareils, ce que devient le surplus, et 8 astuces pour passer de 40 % à 85 % d’autoconsommation."
        url="https://monbalconsolaire.fr/guide/optimiser-autoconsommation-solaire"
        datePublished="2026-05-25"
        dateModified="2026-11-23"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Guides', href: '/guide' }, { label: 'Autoconsommation solaire' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Guides', href: '/guide' }, { label: 'Autoconsommation solaire' }]} />

          <div className="mb-10">
            <div className="badge-green mb-4 inline-block">Guide pratique</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Autoconsommation solaire&nbsp;: comment &ccedil;a marche et comment l&apos;optimiser
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Vous branchez un panneau sur une prise et votre facture baisse. Comment l&apos;&eacute;lectricit&eacute; sait-elle o&ugrave; aller, et que devient celle que vous ne consommez pas&nbsp;? Ce guide explique d&apos;abord le principe, puis comment en tirer le maximum. Votre kit solaire produit de l&apos;&eacute;lectricit&eacute;, mais <strong>combien en utilisez-vous vraiment ?</strong> Sans adaptation, un foyer autoconsomme seulement 40-50 % de sa production. Le reste part sur le r&eacute;seau sans &ecirc;tre pay&eacute;, ou n&apos;est pas produit si le kit est r&eacute;gl&eacute; en z&eacute;ro injection. Voici <strong>8 astuces</strong> class&eacute;es par impact pour passer de 40 % &agrave; 85 % &mdash; dont 6 sont enti&egrave;rement gratuites.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>25 mai 2026</span>
              <span>&middot;</span>
              <span>Mis &agrave; jour le 23 novembre 2026</span>
              <span>&middot;</span>
              <span>14 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel</h2>
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
              <div>
                <div className="font-mono font-bold text-amber-dark text-2xl">40-50 %</div>
                <div className="text-xs text-stone mt-1">Sans effort</div>
              </div>
              <div>
                <div className="font-mono font-bold text-green text-2xl">70-85 %</div>
                <div className="text-xs text-stone mt-1">Avec gestes gratuits</div>
              </div>
              <div>
                <div className="font-mono font-bold text-green text-2xl">85-95 %</div>
                <div className="text-xs text-stone mt-1">Avec batterie</div>
              </div>
            </div>
            <p className="text-sm text-charcoal-light text-center">Chaque point d&apos;autoconsommation gagn&eacute; = plus d&apos;&eacute;conomies sur votre facture EDF.</p>
          </div>

          <div className="space-y-10">
            <section id="principe">
              <h2 className="text-2xl font-extrabold mb-4">Le principe en 3 &eacute;tapes</h2>
              <div className="space-y-4">
                {[
                  { step: '1', title: 'Le panneau produit de l\'\u00e9lectricit\u00e9', desc: 'Les cellules photovolta\u00efques captent la lumi\u00e8re et la transforment en courant continu. Le micro-onduleur du kit le convertit en courant alternatif 230 V, le m\u00eame que celui de vos prises.' },
                  { step: '2', title: 'Vos appareils consomment en priorit\u00e9', desc: 'L\'\u00e9lectricit\u00e9 produite circule dans votre installation et alimente les appareils qui fonctionnent \u00e0 ce moment-l\u00e0 : frigo, box internet, veilles, \u00e9clairage. C\'est automatique et instantan\u00e9.' },
                  { step: '3', title: 'Le compteur voit moins de courant arriver', desc: 'Chaque kWh produit et consomm\u00e9 chez vous est un kWh que vous n\'achetez pas. Votre compteur Linky enregistre moins de soutirage sur le r\u00e9seau, et votre facture baisse d\'autant.' },
                ].map((st) => (
                  <div key={st.step} className="card-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-green text-white flex items-center justify-center font-extrabold">{st.step}</div>
                      <h3 className="font-bold text-lg">{st.title}</h3>
                    </div>
                    <p className="text-sm text-charcoal-light leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">
                Ce que le panneau efface en premier, c&apos;est votre <strong>talon de consommation</strong>&nbsp;: les appareils qui tournent en permanence (frigo, box, VMC, veilles). Pour le mesurer avec votre Linky&nbsp;: <Link href="/blog/talon-consommation-solaire" className="text-green hover:underline">notre article sur le talon</Link>.
              </p>
            </section>

            <section id="nuit">
              <h2 className="text-2xl font-extrabold mb-4">La nuit, par temps couvert, en plein soleil</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2">La nuit</h3>
                  <p className="text-xs text-charcoal-light">Le panneau ne produit pas. Votre logement est aliment&eacute; par le r&eacute;seau, comme avant&nbsp;: pas de coupure, rien &agrave; faire.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2">Par temps couvert</h3>
                  <p className="text-xs text-charcoal-light">Le panneau produit moins, mais il produit. Le r&eacute;seau compl&egrave;te automatiquement ce qui manque.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2">En plein soleil</h3>
                  <p className="text-xs text-charcoal-light">Vos appareils sont aliment&eacute;s par le panneau. Si la production d&eacute;passe votre consommation, le surplus est soit bloqu&eacute; (r&eacute;glage &laquo;&nbsp;z&eacute;ro injection&nbsp;&raquo;, d&eacute;claration CACSI), soit c&eacute;d&eacute; gratuitement &agrave; Enedis.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2">Avec une batterie</h3>
                  <p className="text-xs text-charcoal-light">Le surplus est stock&eacute; au lieu d&apos;&ecirc;tre perdu, et vous le consommez le soir. <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">Notre comparatif des kits avec batterie &rarr;</Link></p>
                </div>
              </div>
            </section>

            <section id="surplus">
              <h2 className="text-2xl font-extrabold mb-4">Le surplus&nbsp;: ce que vous ne valorisez pas</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Avec un kit plug-and-play, le surplus n&apos;est jamais pay&eacute;. Soit vous le bloquez&nbsp;: c&apos;est l&apos;engagement de la CACSI (convention d&apos;autoconsommation sans injection), tenu par un r&eacute;glage &laquo;&nbsp;z&eacute;ro injection&nbsp;&raquo; de l&apos;onduleur, un compteur type Shelly, le bo&icirc;tier du fabricant ou une batterie. Soit vous d&eacute;clarez la cession gratuite de votre surplus &agrave; Enedis (article L315-5 du Code de l&apos;&eacute;nergie, installations de 3&nbsp;kW maximum)&nbsp;: il part alors sur le r&eacute;seau sans r&eacute;mun&eacute;ration. Revendre ce surplus &agrave; EDF OA suppose une autre installation et un contrat&nbsp;: <Link href="/blog/linky-panneau-solaire-injection#revendre-surplus" className="text-green hover:underline">pourquoi ce n&apos;est pas int&eacute;ressant depuis un balcon</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi l&apos;autoconsommation est la cl&eacute; de la rentabilit&eacute;</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Votre kit solaire ne vous fait &eacute;conomiser de l&apos;argent que sur les kWh que <strong>vous consommez vous-m&ecirc;me</strong>. Chaque kWh qui part sur le r&eacute;seau sans &ecirc;tre pay&eacute; (cession gratuite du surplus &agrave; Enedis, la voie de d&eacute;claration des kits qui injectent) est une perte s&egrave;che. Avec une CACSI, vous vous &ecirc;tes engag&eacute; &agrave; ne rien injecter&nbsp;: le surplus non consomm&eacute; est alors simplement bloqu&eacute; par le r&eacute;glage &laquo;&nbsp;z&eacute;ro injection&nbsp;&raquo;, et n&apos;est pas valoris&eacute; non plus.
              </p>
              <div className="card-lg bg-cream/40">
                <h3 className="font-bold text-sm mb-3">Exemple concret (Sunology PLAY {PLAY.powerWc}&nbsp;W, Lyon sud, tarif {KWH_PRICE_LABEL})</h3>
                <ul className="text-sm text-charcoal-light space-y-2">
                  <li>&bull; Production : <strong>{fr(PROD)} kWh/an</strong></li>
                  <li>&bull; &Agrave; 40 % d&apos;autoconsommation : {AC40.kwh} kWh valoris&eacute;s = <strong>{AC40.eur} &euro;/an</strong></li>
                  <li>&bull; &Agrave; 70 % : {AC70.kwh} kWh = <strong>{AC70.eur} &euro;/an</strong> (+{pct(AC70.eur, AC40.eur)} %)</li>
                  <li>&bull; &Agrave; 85 % : {AC85.kwh} kWh = <strong>{AC85.eur} &euro;/an</strong> (+{pct(AC85.eur, AC40.eur)} %)</li>
                </ul>
                <p className="text-xs text-stone mt-3">Le m&ecirc;me kit, la m&ecirc;me production, mais <strong>2x plus d&apos;&eacute;conomies</strong> juste en changeant vos habitudes.</p>
              </div>
              <p className="text-charcoal-light leading-relaxed mt-4">
                Sur le retour sur investissement, l&apos;&eacute;cart est aussi net&nbsp;: pour ce kit &agrave; {priceLabel('sunology-play')}, {fr(ROI40)} ans &agrave; 40&nbsp;% d&apos;autoconsommation contre {fr(ROI85)} ans &agrave; 85&nbsp;% (notre hypoth&egrave;se standard). Sur 25 ans, les &eacute;conomies cumul&eacute;es vont de {fr(TOT40)}&nbsp;&euro; &agrave; {fr(TOT85)}&nbsp;&euro; (inflation du tarif et d&eacute;gradation des panneaux de 0,5&nbsp;%/an incluses).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Les 8 astuces (par ordre d&apos;impact)</h2>
              <div className="space-y-6">
                {astuces.map((a) => (
                  <div key={a.num} className="card-lg border-l-4 border-l-green">
                    <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{a.num}</div>
                        <h3 className="font-bold text-base">{a.titre}</h3>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-xs font-mono font-semibold text-green bg-green-pale px-2 py-1 rounded-md">{a.gain}</span>
                        <span className="text-xs font-mono text-stone bg-cream px-2 py-1 rounded-md">{a.cout}</span>
                      </div>
                    </div>
                    <div className="pl-11">
                      <p className="text-sm text-charcoal-light leading-relaxed">{a.detail}</p>
                      {a.lien && (
                        <Link href={a.lien.href} className="text-green text-sm font-semibold hover:underline inline-flex items-center gap-1 mt-2">
                          {a.lien.label} &rarr;
                        </Link>
                      )}
                      {'achat' in a && a.achat && (
                        <span className="ml-4">
                          <AffiliateCTA productName={a.achat.produit} merchantName={a.achat.marchand} affiliateUrl={a.achat.url} label={a.achat.label} variant="inline" position="mid_article" />
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le planning type d&apos;une journ&eacute;e optimis&eacute;e</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Heure</th>
                      <th className="p-3 text-left font-bold">Production</th>
                      <th className="p-3 text-left font-bold">Quoi lancer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['7h-9h', 'Faible (50-150 W)', 'Talon couvert (frigo, box). Charger t\u00e9l\u00e9phone.'],
                      ['9h-11h', 'Moyenne (200-300 W)', 'Lancer le lave-linge (d\u00e9part diff\u00e9r\u00e9 si absent).'],
                      ['11h-14h', '\u2600\ufe0f Pic (300-400 W)', 'Ballon d\u2019eau chaude + lave-vaisselle + cuisine. Maximum de surplus \u00e0 absorber.'],
                      ['14h-17h', 'Moyenne (200-300 W)', 'Aspirateur robot, recharge appareils portables.'],
                      ['17h-20h', 'Faible (50-150 W)', 'Fin de production. Cuisson du soir = r\u00e9seau EDF.'],
                      ['20h+', 'Z\u00e9ro', 'Batterie si vous en avez. Sinon, r\u00e9seau.'],
                    ].map(([h, prod, quoi], i) => (
                      <tr key={i} className={`border-b border-border-light ${i === 2 ? 'bg-green-pale/20 font-semibold' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-mono text-xs">{h}</td>
                        <td className="p-3 text-xs">{prod}</td>
                        <td className="p-3 text-xs">{quoi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mt-3">
                Kit 450 Wc, orientation sud, journ&eacute;e ensoleill&eacute;e. Par temps couvert, r&eacute;duisez les usages simultan&eacute;s.
              </p>
            </section>

            <section id="kit-vs-toiture">
              <h2 className="text-2xl font-extrabold mb-4">Autoconsommation&nbsp;: kit de balcon ou installation en toiture</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-4">
                <table className="w-full text-sm border-collapse min-w-[500px]">
                  <thead><tr className="bg-green text-white"><th className="text-left p-3 rounded-tl-xl">Crit&egrave;re</th><th className="text-center p-3">Kit plug-and-play</th><th className="text-center p-3 rounded-tr-xl">Installation en toiture</th></tr></thead>
                  <tbody>
                    {[
                      ['Installation', 'Vous-m\u00eame, sur une prise', 'Installateur, raccordement Enedis'],
                      ['Surplus', 'Non pay\u00e9 (CACSI sans injection ou cession gratuite \u00e0 Enedis)', 'Vendable (contrat EDF OA, 1,1 c\u20ac/kWh HT pour les demandes depuis le 5 juin 2026)'],
                      ['Aides de l\'\u00c9tat', 'Aucune (jamais \u00e9ligible \u00e0 la prime \u00e0 l\'autoconsommation)', 'TVA 5,5 % sous conditions ; prime \u00e0 l\'autoconsommation supprim\u00e9e pour les demandes d\u00e9pos\u00e9es \u00e0 partir du 5 juin 2026'],
                      ['Locataire ?', 'Oui', 'Non'],
                      ['Amovible ?', 'Oui', 'Non'],
                    ].map(([c, k, t], i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}><td className="p-3 font-semibold">{c}</td><td className="text-center p-3">{k}</td><td className="text-center p-3">{t}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                Le kit ne remplace pas une installation en toiture&nbsp;: il sert quand elle n&apos;est pas possible (appartement, location, petit budget). Comparaison compl&egrave;te&nbsp;: <Link href="/guide/panneau-solaire-balcon-debutant#balcon-ou-toiture" className="text-green hover:underline">kit de balcon ou toiture</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Batterie : quand est-ce que &ccedil;a vaut le coup ?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2 text-green">Batterie justifi&eacute;e si :</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>{'\u2713'} Vous &ecirc;tes absent toute la journ&eacute;e en semaine</li>
                    <li>{'\u2713'} Votre autoconsommation plafonne &agrave; 50-60 % malgr&eacute; les gestes</li>
                    <li>{'\u2713'} Vous avez un talon de nuit &eacute;lev&eacute; (&gt; 200 W)</li>
                    <li>{'\u2713'} Vous &ecirc;tes en tarif HP/HC (optimisation automatique)</li>
                  </ul>
                </div>
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-2 text-amber-dark">Batterie pas n&eacute;cessaire si :</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>{'\u2717'} Vous &ecirc;tes chez vous la journ&eacute;e (t&eacute;l&eacute;travail, retraite)</li>
                    <li>{'\u2717'} Vous atteignez d&eacute;j&agrave; 70-80 % avec les gestes gratuits</li>
                    <li>{'\u2717'} Votre budget est serr&eacute; (&lt; 600 &euro;)</li>
                    <li>{'\u2717'} Votre kit fait &lt; 400 Wc (pas assez de surplus &agrave; stocker)</li>
                  </ul>
                </div>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-10">
              <p className="font-semibold text-lg mb-2">Calculez votre &eacute;conomie r&eacute;elle</p>
              <p className="text-sm text-charcoal-light mb-4">
                Notre calculateur int&egrave;gre votre taux d&apos;autoconsommation selon votre profil de pr&eacute;sence.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer mes &eacute;conomies &rarr;
              </Link>
            </div>

            <div className="my-8">
              <AffiliateCTA productName="Sunology PLAY" merchantName="Sunology" affiliateUrl="https://sunology.eu/products/play-kit-solaire-plug-play" label="Voir le Sunology PLAY" variant="box" position="article_bottom" price={priceLabel('sunology-play')} />
            </div>

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/comparatif/kit-solaire-batterie-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Guide : choisir la bonne capacité de batterie solaire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Seuils 700 Wh, 2 kWh, 5 kWh — le calcul ROI honnête selon votre profil de présence</p>
                </Link>
                <Link href="/blog/talon-consommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Talon de consommation : le calculer et l&apos;effacer</h3>
                  <p className="text-xs text-charcoal-light mt-1">Mesurez votre consommation permanente avec le Linky</p>
                </Link>
                <Link href="/blog/linky-panneau-solaire-injection" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Linky et panneau solaire : injection, index, surplus</h3>
                  <p className="text-xs text-charcoal-light mt-1">Ce que voit exactement le Linky, index injection vs soutirage, CACSI</p>
                </Link>
                <Link href="/blog/prises-connectees-suivi-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Meilleures prises connect&eacute;es pour suivi solaire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Tapo P110, Shelly : mesurez votre production en temps r&eacute;el</p>
                </Link>
                <Link href="/blog/production-solaire-ete-vs-hiver#moins-que-prevu" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Mon panneau produit moins que pr&eacute;vu : que faire ?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Diagnostic si votre autoconsommation semble anormale</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fr&eacute;quentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <span className="text-stone group-open:rotate-180 transition-transform">{'\u25BC'}</span>
                    </summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>M&eacute;thodologie :</strong> donn&eacute;es PVGIS, retours utilisateurs forum-photovoltaique.fr, tarif EDF {KWH_PRICE_LABEL} (tarif r&eacute;glement&eacute; Base 6 kVA), prix v&eacute;rifi&eacute;s le 5 novembre 2026. <Link href="/methodologie" className="text-green hover:underline">Notre m&eacute;thodologie</Link>.
                {' '}<strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
