import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { withCanonicalOg } from '@/lib/metadata';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { AffLink } from '@/components/ui/AffLink';
import { BUY } from '@/lib/affiliate';
import { KWH_PRICE_EUR, KWH_PRICE_LABEL, KWH_PRICE_SHORT, AUTOCONSO_STANDARD, AUTOCONSO_BATTERY, calculateProductionKwh } from '@/lib/pricing';

// Tarif de rachat EDF OA cité dans l'article (1,1 c€/kWh) comparé au tarif réglementé en vigueur.
const RACHAT_OA = 0.011;
const RATIO = Math.round(KWH_PRICE_EUR / RACHAT_OA);
const TARIF_CTS = (Math.round(KWH_PRICE_EUR * 1000) / 10).toLocaleString('fr-FR');
const fr = (n: number) => n.toLocaleString('fr-FR');
// Hypothèse de revente « par l'absurde » : kit de 450 Wc à Lyon plein sud, méthode du site (pricing.ts).
const PROD_450 = calculateProductionKwh({ kitPriceEur: 0, kitPowerWc: 450 });
const AUTO_450 = Math.round(PROD_450 * AUTOCONSO_STANDARD);
const SURPLUS_450 = PROD_450 - AUTO_450;
const ECO_450 = Math.round(AUTO_450 * KWH_PRICE_EUR);
const VENTE_450 = Math.round(SURPLUS_450 * RACHAT_OA * 100) / 100;

export const metadata: Metadata = withCanonicalOg({
  title: 'Linky et panneau solaire : injection, surplus et revente',
  description: 'Ce que voit le Linky avec un kit solaire : index injection et soutirage, surplus cédé à Enedis, et pourquoi un kit de balcon ne peut pas revendre à EDF.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/linky-panneau-solaire-injection',
  },
});

const faqData = [
  {
    question: 'Le Linky voit-il la production de mes panneaux solaires ?',
    answer: 'Non. Le Linky ne voit pas votre production brute. Il mesure uniquement ce qui entre ou sort de votre logement via le réseau Enedis : l’électricité que vous tirez du réseau (soutirage) et l’électricité que vous injectez dessus (surplus). Ce que vous autoconsommez directement n’apparaît jamais sur le Linky.',
  },
  {
    question: 'C’est quoi l’index injection sur le Linky ?',
    answer: 'L’index injection (parfois noté « index 2 » ou « EJPHN inj » sur certains modèles) est le compteur du surplus que vous envoyez sur le réseau. Il s’incrémente uniquement quand votre panneau produit plus que ce que vous consommez à l’instant T. Si vous avez déclaré la cession gratuite de votre surplus à Enedis, cet index est relevé mais vous n’êtes pas payé. En CACSI (convention d’autoconsommation sans injection), vous vous êtes engagé à ne rien injecter : il doit rester à zéro.',
  },
  {
    question: 'Le compteur Linky tourne-t-il à l’envers avec le solaire ?',
    answer: 'Non. C’est un mythe hérité des vieux compteurs électromécaniques à disque. Ces anciens compteurs physiques reculaient effectivement lors de l’injection — ce qui était illégal. Le Linky est un compteur numérique bidirectionnel : il compte séparément ce qui entre et ce qui sort. Pas de rotation, pas de recul, pas d’astuce.',
  },
  {
    question: 'Mon surplus part gratuitement chez EDF ?',
    answer: 'Pas chez EDF : chez Enedis, et seulement si vous l’avez déclaré ainsi. En CACSI (convention d’autoconsommation sans injection), vous vous engagez à ne rien injecter, grâce à un réglage « zéro injection » de l’onduleur, un compteur type Shelly, le boîtier du fabricant ou une batterie. Si votre kit renvoie du surplus, vous le déclarez en cession gratuite à Enedis (article L315-5 du Code de l’énergie, 3 kW maximum en sortie d’onduleur) : il part sur le réseau sans rémunération. Dans tous les cas, l’objectif est d’autoconsommer un maximum.',
  },
  {
    question: 'Peut-on revendre le surplus d’un kit solaire de balcon à EDF ?',
    answer: `Non. Un kit branché sur une prise n’a ni raccordement producteur ni contrat d’achat : il relève de la CACSI ou de la cession gratuite du surplus, qui ne rapportent rien. Et même si c’était possible, au tarif de rachat de 1,1 c€/kWh HT fixé par l’arrêté du 1er juin 2026, un kit de 450 W à Lyon rapporterait environ ${fr(VENTE_450)} € par an, contre ${ECO_450} € d’économies grâce à l’autoconsommation.`,
  },
  {
    question: 'Comment valoriser son surplus au lieu de l’injecter gratuitement ?',
    answer: `En le consommant : programmer lave-linge, lave-vaisselle ou chauffe-eau aux heures de production, ou ajouter une batterie de balcon qui stocke le surplus de midi et le restitue le soir. Notre méthode passe alors de ${Math.round(AUTOCONSO_STANDARD * 100)} % à ${Math.round(AUTOCONSO_BATTERY * 100)} % d’autoconsommation, et chaque kWh stocké vaut ${KWH_PRICE_SHORT} au lieu de 0,011 € à la revente.`,
  },
  {
    question: 'Faut-il déclarer son kit solaire à Enedis ?',
    answer: 'Oui, une déclaration à Enedis est obligatoire dès que le kit est branché sur une prise du logement : la CACSI si votre kit n’injecte rien, sinon la cession gratuite du surplus. Elle se fait gratuitement en ligne. N’injectez rien avant la mise en service par Enedis. Voir notre guide détaillé sur la déclaration.',
  },
  {
    question: 'Comment lire les index injection et soutirage sur le Linky ?',
    answer: 'Appuyez sur le bouton « + » du Linky pour faire défiler les écrans. L’index soutirage (votre consommation réseau) s’affiche en premier. L’index injection apparaît ensuite, souvent noté « EAIT » (Energie Active Injectée Totale). Vous pouvez aussi tout voir dans l’application « Enedis à mes côtés » ou sur l’espace client enedis.fr.',
  },
];

export default function LinkyPanneauSolaireInjectionPage() {
  return (
    <>
      <SchemaArticle
        title="Linky et panneau solaire : injection, surplus et revente"
        description="Ce que voit le Linky avec un kit solaire : index injection et soutirage, CACSI ou cession du surplus à Enedis, et pourquoi la revente à EDF est impossible."
        url="https://monbalconsolaire.fr/blog/linky-panneau-solaire-injection"
        datePublished="2026-07-24" dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: 'Linky et panneau solaire' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: 'Linky et panneau solaire' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Comprendre</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Linky et panneau solaire&nbsp;: injection, index, surplus et revente
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              &laquo;&nbsp;Est-ce que mon Linky va tourner &agrave; l&apos;envers&nbsp;?&nbsp;&raquo; &laquo;&nbsp;Mon surplus part-il gratuitement chez EDF&nbsp;?&nbsp;&raquo; &laquo;&nbsp;C&apos;est quoi l&apos;index injection&nbsp;?&nbsp;&raquo; &laquo;&nbsp;Puis-je revendre mon surplus&nbsp;?&nbsp;&raquo; Ce sont les questions que pose chaque d&eacute;butant. R&eacute;ponses factuelles, sans jargon.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>24 juillet 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>12 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel en 30 secondes</h2>
            <ul className="text-sm text-charcoal-light space-y-2">
              <li>&bull; Le Linky <strong>ne voit pas votre production</strong> &mdash; il voit uniquement ce qui entre ou sort de votre r&eacute;seau domestique</li>
              <li>&bull; <strong>Index soutirage</strong> : ce que vous tirez du r&eacute;seau EDF &middot; <strong>Index injection</strong> : votre surplus envoy&eacute; sur le r&eacute;seau</li>
              <li>&bull; Le mythe du &laquo;&nbsp;compteur qui tourne &agrave; l&apos;envers&nbsp;&raquo; ne s&apos;applique pas au Linky (num&eacute;rique et bidirectionnel)</li>
              <li>&bull; En CACSI, vous vous engagez &agrave; <strong>ne rien injecter</strong>&nbsp;; sinon, le surplus est <strong>c&eacute;d&eacute; gratuitement</strong> &agrave; Enedis, sans compensation</li>
              <li>&bull; Une <strong>d&eacute;claration &agrave; Enedis est obligatoire</strong> (CACSI ou cession du surplus), gratuite, en ligne</li>
              <li>&bull; Un kit de balcon <strong>ne peut pas revendre</strong> son surplus &agrave; EDF&nbsp;; m&ecirc;me au tarif de rachat de 1,1&nbsp;c&euro;/kWh HT, un kit de 450&nbsp;W rapporterait &asymp;&nbsp;{fr(VENTE_450)}&nbsp;&euro;/an</li>
            </ul>
          </div>

          <div className="space-y-10">

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que le Linky voit (et ce qu&apos;il ne voit pas)</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Le compteur Linky est install&eacute; sur le branchement de votre logement au r&eacute;seau Enedis. Il mesure les &eacute;changes &agrave; cet unique point d&apos;interface. Cons&eacute;quence directe&nbsp;: <strong>il ignore compl&egrave;tement ce qui se passe &agrave; l&apos;int&eacute;rieur</strong> de votre logement.
              </p>
              <div className="grid md:grid-cols-2 gap-4 my-6">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-2 text-green">Ce que le Linky voit &#10003;</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>&bull; L&apos;&eacute;lectricit&eacute; que vous tirez du r&eacute;seau EDF (<strong>soutirage</strong>)</li>
                    <li>&bull; Le surplus que vous injectez sur le r&eacute;seau (<strong>injection</strong>)</li>
                    <li>&bull; Votre puissance instantan&eacute;e appel&eacute;e (en VA)</li>
                    <li>&bull; Les d&eacute;passements de puissance contract&eacute;e</li>
                  </ul>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-2 text-amber-dark">Ce que le Linky ne voit pas &#10007;</h3>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li>&bull; La production brute de vos panneaux</li>
                    <li>&bull; Ce que vous autoconsommez directement</li>
                    <li>&bull; La puissance de votre micro-onduleur</li>
                    <li>&bull; Votre taux d&apos;autoconsommation r&eacute;el</li>
                  </ul>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                Concr&egrave;tement&nbsp;: si votre panneau produit 300&nbsp;W et que vous consommez 250&nbsp;W &agrave; cet instant, le Linky enregistre un <strong>surplus de 50&nbsp;W inject&eacute;</strong> sur le r&eacute;seau. Les 250&nbsp;W autoconsomm&eacute;s sont &laquo;&nbsp;invisibles&nbsp;&raquo; pour lui. C&apos;est en cela que le solaire de balcon est si int&eacute;ressant&nbsp;: <Link href="/guide/optimiser-autoconsommation-solaire" className="text-green hover:underline font-semibold">l&apos;autoconsommation directe n&apos;est pas tax&eacute;e, ni mesur&eacute;e, ni comptabilis&eacute;e</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Index soutirage vs index injection : la diff&eacute;rence</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Le Linky dispose de deux compteurs ind&eacute;pendants qui tournent chacun dans un sens&nbsp;:
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[500px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Index</th>
                      <th className="text-left p-3">Ce qu&apos;il mesure</th>
                      <th className="text-left p-3">S&apos;affiche quand&hellip;</th>
                      <th className="text-left p-3 rounded-tr-xl">Label sur le Linky</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border-light bg-white">
                      <td className="p-3 font-bold">Soutirage</td>
                      <td className="p-3">Electricit&eacute; tir&eacute;e du r&eacute;seau EDF</td>
                      <td className="p-3">Votre conso &gt; votre production</td>
                      <td className="p-3 font-mono text-xs">EAST / index 1</td>
                    </tr>
                    <tr className="border-b border-border-light bg-cream/50">
                      <td className="p-3 font-bold">Injection</td>
                      <td className="p-3">Surplus envoy&eacute; sur le r&eacute;seau</td>
                      <td className="p-3">Votre production &gt; votre conso</td>
                      <td className="p-3 font-mono text-xs">EAIT / index 2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card-lg bg-amber-pale/30 border-amber/10">
                <p className="text-sm text-charcoal-light leading-relaxed">
                  <strong>Bonne nouvelle pour l&apos;autoconsommation&nbsp;:</strong> en milieu de journ&eacute;e ensoleil&eacute;e, votre index soutirage <strong>ne tourne plus</strong> (ou tr&egrave;s peu). Votre facture EDF baisse m&eacute;caniquement. L&apos;index injection, lui, peut tourner si vous produisez plus que vous ne consommez &mdash; mais sans compensation financi&egrave;re (le surplus est c&eacute;d&eacute; gratuitement &agrave; Enedis&nbsp;; en CACSI, il ne doit pas y en avoir). C&apos;est pour &ccedil;a que l&apos;objectif est de <Link href="/blog/talon-consommation-solaire" className="text-green hover:underline">dimensionner le kit sur votre talon de consommation</Link>, pas de maximiser l&apos;injection.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le mythe du compteur qui tourne &agrave; l&apos;envers</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Cette id&eacute;e circule encore dans les forums solaires. Elle vient d&apos;une r&eacute;alit&eacute; ancienne&nbsp;: les vieux compteurs &eacute;lectrom&eacute;caniques &agrave; disque tournant. Quand ces compteurs recevaient un flux &eacute;lectrique inverse (injection), le disque reculait physiquement &mdash; et le compteur affichait moins. Les utilisateurs &eacute;conomisaient ainsi sur leur facture &agrave; la fois par autoconsommation <em>et</em> par r&eacute;duction de l&apos;index.
              </p>
              <div className="space-y-3 mb-4">
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Avec un vieux compteur &eacute;lectrom&eacute;canique (avant Linky)</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Le disque reculait lors de l&apos;injection &rarr; l&apos;index baissait &rarr; la facture &eacute;tait r&eacute;duite &laquo;&nbsp;&agrave; l&apos;envers&nbsp;&raquo;. Ill&eacute;gal selon la r&eacute;glementation Enedis, mais techniquement possible. C&apos;est cette pratique que &laquo;&nbsp;l&apos;envers&nbsp;&raquo; d&eacute;signe.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1">Avec le Linky (num&eacute;rique)</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Pas de disque. Pas de mouvement. Deux compteurs num&eacute;riques ind&eacute;pendants. L&apos;index soutirage ne recule jamais lors de l&apos;injection &mdash; Linky enregistre l&apos;injection s&eacute;par&eacute;ment, dans l&apos;index injection. Le mythe ne s&apos;applique pas.</p>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed">
                En clair&nbsp;: avec le Linky, vous n&apos;avez <strong>rien &agrave; gagner &agrave; injecter du surplus</strong> (sauf revente tr&egrave;s mal r&eacute;mun&eacute;r&eacute;e). Votre gain vient exclusivement de l&apos;autoconsommation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Le surplus&nbsp;: gratuit pour EDF ou pay&eacute; ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Deux sc&eacute;narios selon votre d&eacute;claration&nbsp;:
              </p>
              <div className="space-y-4 mb-6">
                <div className="card-lg border-l-4 border-l-green">
                  <h3 className="font-bold text-base mb-2">Sc&eacute;nario 1 &mdash; CACSI&nbsp;: z&eacute;ro injection</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed mb-2">
                    Vous avez d&eacute;clar&eacute; votre kit en <strong>Convention d&apos;Autoconsommation Sans Injection</strong>&nbsp;: vous vous engagez &agrave; <strong>ne rien injecter</strong> sur le r&eacute;seau. Selon Enedis, cela passe par un r&eacute;glage &laquo;&nbsp;z&eacute;ro injection&nbsp;&raquo; de l&apos;onduleur ou un dispositif anti-injection (facultatif)&nbsp;: compteur type Shelly, bo&icirc;tier du fabricant, ou batterie qui absorbe le surplus. L&apos;index injection doit rester &agrave; z&eacute;ro.
                  </p>
                  <p className="text-xs text-stone">Vos &eacute;conomies viennent <em>uniquement</em> de l&apos;autoconsommation &rarr; kWh non achet&eacute;s &agrave; EDF.</p>
                </div>
                <div className="card-lg border-l-4 border-l-green">
                  <h3 className="font-bold text-base mb-2">Sc&eacute;nario 2 &mdash; Cession gratuite du surplus &agrave; Enedis (kits qui injectent)</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed mb-2">
                    La plupart des kits simples, sans pilotage, renvoient leur surplus sur le r&eacute;seau. Dans ce cas, d&eacute;clarez la <strong>cession gratuite du surplus</strong> &agrave; Enedis (article L315-5 du Code de l&apos;&eacute;nergie, installations de 3&nbsp;kW maximum en sortie d&apos;onduleur selon l&apos;article D315-10)&nbsp;: sur Enedis-Connect, choisissez &laquo;&nbsp;injection du surplus&nbsp;&raquo; puis &laquo;&nbsp;je c&egrave;de mon surplus &agrave; Enedis&nbsp;&raquo;. Enedis passe alors un contrat d&apos;acc&egrave;s en injection avec vous. Le surplus n&apos;est pas r&eacute;mun&eacute;r&eacute;, et une part du tarif d&apos;acheminement (TURPE &laquo;&nbsp;autoproducteur&nbsp;&raquo;) peut s&apos;appliquer.
                  </p>
                  <p className="text-xs text-stone">L&apos;index injection est relev&eacute; par Enedis mais ne donne lieu &agrave; aucun paiement. N&apos;injectez rien avant la mise en service par Enedis.</p>
                </div>
              </div>
            </section>

            <section id="revendre-surplus">
              <h2 className="text-2xl font-extrabold mb-4">Peut-on revendre son surplus &agrave; EDF&nbsp;? Non</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                C&apos;est la question qui revient avant chaque achat. Un kit branch&eacute; sur une prise n&apos;a <strong>ni raccordement producteur ni contrat d&apos;achat</strong>&nbsp;: il rel&egrave;ve de la CACSI ou de la cession gratuite du surplus, qui excluent toute r&eacute;mun&eacute;ration. L&apos;obligation d&apos;achat (EDF OA) ne concerne que les installations raccord&eacute;es comme producteur&nbsp;: pos&eacute;es par un installateur RGE, avec attestation Consuel et contrat d&apos;achat. On sort alors compl&egrave;tement du kit de balcon.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-green/20 bg-cream/50">
                      <th className="p-3 text-left font-bold">Crit&egrave;re</th>
                      <th className="p-3 text-left font-bold">Kit de balcon (CACSI ou cession gratuite)</th>
                      <th className="p-3 text-left font-bold">Installation raccord&eacute;e avec EDF OA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Raccordement', 'Prise 230 V du logement', 'Raccordement producteur Enedis'],
                      ['Installateur RGE', 'Non requis', 'Obligatoire'],
                      ['Consuel', 'Dispense possible pour un kit assemblé conforme à la norme NF EN 50549-1-4 (attestation)', 'Attestation obligatoire'],
                      ['Démarche', 'Déclaration en ligne sur Enedis-Connect, gratuite', 'Dossier de raccordement complet'],
                      ['Surplus', 'Aucun (CACSI) ou cédé gratuitement à Enedis', 'Racheté 1,1 c€/kWh HT (demandes depuis le 5 juin 2026)'],
                      ['Prime à l’autoconsommation', 'Jamais éligible', 'Supprimée (0-100 kWc) pour les demandes complètes de raccordement déposées depuis le 5 juin 2026'],
                    ].map(([c, kit, oa], i) => (
                      <tr key={c} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold text-xs">{c}</td>
                        <td className="p-3 text-xs text-charcoal-light">{kit}</td>
                        <td className="p-3 text-xs text-charcoal-light">{oa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-lg font-bold mb-2">Le tarif de rachat 2026&nbsp;: 1,1&nbsp;c&euro;/kWh</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                L&apos;<a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054190669" target="_blank" rel="noopener noreferrer" className="text-green hover:underline">arr&ecirc;t&eacute; du 1er juin 2026</a> (JO du 4 juin 2026) fixe un tarif unique de rachat du surplus de <strong>1,1&nbsp;c&euro;/kWh HT</strong> pour les demandes d&eacute;pos&eacute;es depuis le 5 juin 2026, index&eacute; de 2&nbsp;% par an&nbsp;: il n&apos;y a plus de grille r&eacute;vis&eacute;e chaque trimestre. Le m&ecirc;me arr&ecirc;t supprime la prime &agrave; l&apos;autoconsommation pour les installations de 0 &agrave; 100&nbsp;kWc dont la demande compl&egrave;te de raccordement est d&eacute;pos&eacute;e &agrave; partir du 5 juin 2026 (les demandes ant&eacute;rieures gardent l&apos;ancien r&eacute;gime). Un kit sur prise n&apos;a de toute fa&ccedil;on jamais &eacute;t&eacute; &eacute;ligible &agrave; cette prime.
              </p>

              <h3 className="text-lg font-bold mb-2">Le calcul, par l&apos;absurde</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Supposons qu&apos;un kit de <strong>450&nbsp;Wc &agrave; Lyon, plein sud</strong>, puisse revendre son surplus&nbsp;:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="card-lg border-l-4 border-l-green">
                  <h4 className="font-bold text-sm mb-3 text-green">Autoconsommation</h4>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li className="flex justify-between gap-2"><span>Production annuelle</span><span className="font-mono">{fr(PROD_450)} kWh</span></li>
                    <li className="flex justify-between gap-2"><span>Autoconsomm&eacute;e ({Math.round(AUTOCONSO_STANDARD * 100)}&nbsp;%)</span><span className="font-mono">{fr(AUTO_450)} kWh</span></li>
                    <li className="flex justify-between gap-2"><span>Tarif &eacute;vit&eacute;</span><span className="font-mono">{KWH_PRICE_LABEL}</span></li>
                    <li className="flex justify-between gap-2 font-bold"><span>&Eacute;conomies</span><span className="font-mono text-green">{ECO_450}&nbsp;&euro;/an</span></li>
                  </ul>
                </div>
                <div className="card-lg border-l-4 border-l-amber">
                  <h4 className="font-bold text-sm mb-3 text-amber-dark">Revente du surplus (hypoth&eacute;tique)</h4>
                  <ul className="text-xs text-charcoal-light space-y-1.5">
                    <li className="flex justify-between gap-2"><span>Surplus inject&eacute;</span><span className="font-mono">{fr(SURPLUS_450)} kWh</span></li>
                    <li className="flex justify-between gap-2"><span>Tarif de rachat</span><span className="font-mono">0,011&nbsp;&euro;/kWh HT</span></li>
                    <li className="flex justify-between gap-2 font-bold"><span>Recette</span><span className="font-mono">{fr(VENTE_450)}&nbsp;&euro;/an</span></li>
                  </ul>
                </div>
              </div>
              <div className="card-lg bg-amber-pale/30 border-amber/10">
                <p className="text-sm text-charcoal-light leading-relaxed">
                  <strong>Verdict&nbsp;:</strong> avec 1,1&nbsp;c&euro;/kWh de tarif de rachat contre {TARIF_CTS}&nbsp;c&euro;/kWh de tarif EDF Base, chaque kWh autoconsomm&eacute; vaut <strong>{RATIO}&times; plus</strong> qu&apos;un kWh revendu. Ne cherchez pas &agrave; maximiser l&apos;injection&nbsp;: maximisez l&apos;autoconsommation. C&apos;est l&agrave; que se construit la <Link href="/blog/combien-rapporte-panneau-solaire-balcon" className="text-green hover:underline">rentabilit&eacute; r&eacute;elle du kit</Link>.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Que faire du surplus, alors&nbsp;?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Si votre index injection grimpe, votre kit produit plus que ce que vous consommez en journ&eacute;e. Deux leviers pour r&eacute;cup&eacute;rer ces kWh&nbsp;:
              </p>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1">D&eacute;caler les appareils &eacute;nergivores</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Lave-linge, lave-vaisselle, chauffe-eau&nbsp;: programmez-les aux heures de production. Une prise connect&eacute;e programmable suffit. C&apos;est le levier le plus rentable si vous &ecirc;tes chez vous en journ&eacute;e (t&eacute;l&eacute;travail, retraite).</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h3 className="font-bold text-sm mb-1">Ajouter une batterie de balcon</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Elle stocke le surplus de midi et le restitue le soir&nbsp;: notre m&eacute;thode passe de {Math.round(AUTOCONSO_STANDARD * 100)}&nbsp;% &agrave; {Math.round(AUTOCONSO_BATTERY * 100)}&nbsp;% d&apos;autoconsommation. Pertinent si vous consommez surtout le soir. Exemple&nbsp;: <AffLink item={BUY.solarflow800Pro2} position="mid_article">Zendure SolarFlow 800 Pro 2</AffLink> (1,92&nbsp;kWh). Notre <Link href="/comparatif/kit-solaire-batterie-2026" className="text-green hover:underline">comparatif des kits avec batterie</Link> d&eacute;taille les options.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La d&eacute;claration &agrave; Enedis (CACSI ou cession du surplus)&nbsp;: obligatoire, gratuite, simple</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Toute installation raccord&eacute;e au r&eacute;seau &mdash; m&ecirc;me via une simple prise &mdash; doit faire l&apos;objet d&apos;une d&eacute;claration aupr&egrave;s d&apos;Enedis. C&apos;est la loi depuis le d&eacute;cret du 6 octobre 2021, toujours en vigueur en 2026.
              </p>
              <div className="space-y-3 mb-4">
                {[
                  { step: '1', title: 'Rendez-vous sur Enedis-Connect (enedis.fr)', desc: 'Choisissez « autoconsommation sans injection » (CACSI) si votre kit n’injecte rien, sinon « injection du surplus » puis « je cède mon surplus à Enedis ».' },
                  { step: '2', title: 'Renseignez les infos de l’installation', desc: 'Puissance crête du kit (ex : 400 Wc), type de kit (mono ou bifacial), marque du micro-onduleur. Tout figure sur la fiche technique de votre kit.' },
                  { step: '3', title: 'Validez et conservez les documents Enedis', desc: 'Convention CACSI ou contrat d’accès en injection selon votre choix. Conservez-les : ils prouvent votre conformité. N’injectez rien avant la mise en service par Enedis.' },
                ].map((s) => (
                  <div key={s.step} className="card border-l-4 border-l-green">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">{s.step}</div>
                      <div>
                        <h3 className="font-bold text-sm mb-1">{s.title}</h3>
                        <p className="text-xs text-charcoal-light leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed text-sm">
                Selon Enedis, un kit d&eacute;j&agrave; assembl&eacute; et conforme &agrave; la norme NF EN 50549-1-4 peut &ecirc;tre <strong>dispens&eacute; de Consuel</strong>, sur attestation. La proc&eacute;dure est en ligne et gratuite. D&eacute;tail complet dans notre <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="text-green hover:underline font-semibold">guide CACSI pas &agrave; pas</Link>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Comment lire les index sur votre Linky</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Votre Linky affiche plusieurs valeurs acc&egrave;s par le bouton &laquo;&nbsp;+&nbsp;&raquo;. Voici comment s&apos;y retrouver&nbsp;:
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[480px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Affichage Linky</th>
                      <th className="text-left p-3">Signification</th>
                      <th className="text-left p-3 rounded-tr-xl">Utile pour&hellip;</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['EAST (kWh)', 'Energie Active Soutirée Totale = votre consommation totale depuis l’installation', 'Suivre vos économies sur le long terme'],
                      ['EAIT (kWh)', 'Energie Active Injectée Totale = surplus total injecté depuis l’installation', 'Vérifier que le kit produit bien du surplus'],
                      ['SINSTI (VA)', 'Puissance instantanée appelée (en Volt-Ampères)', 'Mesurer votre talon de consommation'],
                      ['PREF (A)', 'Puissance maximale contractée (en ampères)', 'Contrôler votre abonnement (3, 6, 9, 12 kVA)'],
                    ].map(([a, b, c], i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-mono font-bold text-xs">{a}</td>
                        <td className="p-3 text-xs text-charcoal-light">{b}</td>
                        <td className="p-3 text-xs text-stone">{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-charcoal-light leading-relaxed text-sm">
                En CACSI, l&apos;index EAIT doit rester &agrave; z&eacute;ro&nbsp;: s&apos;il augmente, votre r&eacute;glage &laquo;&nbsp;z&eacute;ro injection&nbsp;&raquo; ne fonctionne pas. Il ne bouge normalement que si vous avez choisi la cession du surplus. Vous pouvez aussi tout visualiser depuis l&apos;app <strong>Enedis &agrave; mes c&ocirc;t&eacute;s</strong> (iOS/Android).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">Que se passe-t-il si je ne d&eacute;clare pas mon kit ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                C&apos;est la question qu&apos;on ne pose pas assez franchement. Voici la r&eacute;alit&eacute;&nbsp;:
              </p>
              <div className="space-y-3 mb-4">
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Court terme (1-2 ans)</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Tr&egrave;s peu de risques concrets. Enedis ne surveille pas activement les kits non d&eacute;clar&eacute;s. Votre installation fonctionne, le Linky tourne normalement.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">En cas de sinistre (incendie, surtension)</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Votre assurance habitation peut refuser de couvrir le sinistre si l&apos;installation non d&eacute;clar&eacute;e est en cause. Le risque est l&agrave;, m&ecirc;me si le kit est physiquement s&eacute;curis&eacute;.</p>
                </div>
                <div className="card border-l-4 border-l-amber">
                  <h3 className="font-bold text-sm mb-1">Lors d&apos;une vente immobili&egrave;re ou d&apos;un contr&ocirc;le</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">Un diagnostic &eacute;lectrique peut r&eacute;v&eacute;ler l&apos;installation. La d&eacute;claration &agrave; Enedis est alors exig&eacute;e, voire une mise en conformit&eacute;.</p>
                </div>
              </div>
              <p className="text-charcoal-light leading-relaxed text-sm">
                <strong>Notre position&nbsp;:</strong> la d&eacute;claration &agrave; Enedis (CACSI ou cession du surplus) est rapide, co&ucirc;te z&eacute;ro euro et vous met en conformit&eacute; l&eacute;gale. Pas de raison de ne pas le faire. Voir notre <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="text-green hover:underline">guide r&eacute;glementation 2026</Link> pour le contexte complet.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold mb-4">La compensation triphas&eacute;e&nbsp;: le bonus cach&eacute; du Linky</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Si vous &ecirc;tes en triphas&eacute; (rarer en appartement, fr&eacute;quent en maison), le Linky fait une <strong>compensation de phase</strong>&nbsp;: il calcule la somme alg&eacute;brique des productions et consommations sur les trois phases. Un panneau branch&eacute; sur la phase 1 peut compenser une consommation sur la phase 2 ou 3.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                En monophas&eacute; (le cas de quasi tous les appartements), ce point ne s&apos;applique pas. Votre kit branch&eacute; sur n&apos;importe quelle prise compense toute la consommation du logement, car il n&apos;y a qu&apos;une phase.
              </p>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center mt-10">
              <p className="font-semibold text-lg mb-2">Combien allez-vous &eacute;conomiser concr&egrave;tement&nbsp;?</p>
              <p className="text-sm text-charcoal-light mb-4">
                Notre calculateur intègre la r&eacute;partition autoconsommation&nbsp;/ injection selon votre profil de consommation.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer mes &eacute;conomies &rarr;
              </Link>
            </div>

            <OuAcheter
              title="Voir ce que le Linky ne montre pas : votre production"
              intro="Le Linky ne mesure que les &eacute;changes avec le r&eacute;seau. Pour conna&icirc;tre la production brute de votre kit, branchez une prise connect&eacute;e avec mesure de consommation entre le kit et la prise murale (versions fran&ccedil;aises, prise type E)."
              rows={[{ item: BUY.tapoP110Amazon }, { item: BUY.shellyPlugManoMano }]}
              position="footer-box"
            />

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/comparatif/kit-solaire-batterie-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kits solaires avec batterie 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">Stocker le surplus au lieu de le c&eacute;der gratuitement</p>
                </Link>
                <Link href="/guide/optimiser-autoconsommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Autoconsommation solaire&nbsp;: comment &ccedil;a marche concr&egrave;tement&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Le principe complet&nbsp;: talon, surplus, compteur &mdash; sans jargon</p>
                </Link>
                <Link href="/blog/talon-consommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Talon de consommation&nbsp;: comment le calculer et l&apos;effacer</h3>
                  <p className="text-xs text-charcoal-light mt-1">Lire le SINSTI sur le Linky et dimensionner le kit dessus</p>
                </Link>
                <Link href="/blog/panneau-solaire-balcon-voiture-electrique" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Kit solaire balcon et voiture &eacute;lectrique&nbsp;: peut-on recharger&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Ce que le Linky voit (ou pas) quand une recharge co&iuml;ncide avec la production</p>
                </Link>
                <Link href="/guide/declaration-cacsi-enedis-panneau-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;claration CACSI Enedis&nbsp;: guide pas &agrave; pas</h3>
                  <p className="text-xs text-charcoal-light mt-1">Proc&eacute;dure compl&egrave;te pour d&eacute;clarer votre kit en 10 minutes</p>
                </Link>
                <Link href="/guide/reglementation-panneau-solaire-balcon-2026" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">R&eacute;glementation panneau solaire balcon 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">NF C 15-100, rep&egrave;re des 900&nbsp;W, CACSI&nbsp;: ce que dit la loi</p>
                </Link>
                <Link href="/blog/facture-edf-kit-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Comment lire sa facture EDF avec un kit solaire balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Ce qui change (et ne change pas) sur votre facture, &eacute;conomies r&eacute;elles et m&eacute;thode de mesure.</p>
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
                      <span className="text-stone group-open:rotate-180 transition-transform">&#9660;</span>
                    </summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>Sources&nbsp;:</strong> Enedis, documentation technique Linky (janvier 2026), arr&ecirc;t&eacute; du 1er juin 2026 (JO du 4 juin 2026&nbsp;: tarif de rachat du surplus 1,1&nbsp;c&euro;/kWh HT, suppression de la prime &agrave; l&apos;autoconsommation), d&eacute;cret n&deg; 2021-1301 du 6 octobre 2021 relatif &agrave; l&apos;autoconsommation. Code de l&apos;&eacute;nergie, articles L315-5 et D315-10&nbsp;; Enedis, &laquo;&nbsp;Autoconsommer la totalit&eacute; de l&apos;&eacute;nergie produite par vos panneaux&nbsp;&raquo; (consult&eacute; le 5 novembre 2026). Tarif EDF Base&nbsp;: {KWH_PRICE_LABEL}.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus sur notre m&eacute;thode</Link>.
                {' '}<strong>Transparence&nbsp;:</strong> certains liens de cette page sont des liens affili&eacute;s. Si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
