import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { AffLink } from '@/components/ui/AffLink';
import { withCanonicalOg } from '@/lib/metadata';
import { OuAcheter } from '@/components/ui/OuAcheter';
import { BUY } from '@/lib/affiliate';
import { AUTOCONSO_STANDARD, KWH_PRICE_EUR, KWH_PRICE_LABEL, KWH_INFLATION_LABEL, PANEL_DEGRADATION_LABEL } from '@/lib/pricing';
import { priceLabel, PRODUCTS } from '@/data/products';
import { PVGIS_PREFECTURES, PVGIS_META } from '@/data/departments';
import { RENTABILITE_DEPARTEMENTS, REFERENCE_KIT } from '@/lib/rentabilite-departements';

// ─── Données PVGIS 5.3 (src/data/pvgis-prefectures.json) : kit 800 Wc, plein sud, pertes 14 % ───
const VILLES = [
  { ville: 'Lille', code: '59' },
  { ville: 'Paris', code: '75' },
  { ville: 'Strasbourg', code: '67' },
  { ville: 'Lyon', code: '69' },
  { ville: 'Bordeaux', code: '33' },
  { ville: 'Marseille', code: '13' },
] as const;
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const ETE = [4, 5, 6, 7]; // mai-août
const HIVER = [10, 11, 0, 1]; // novembre-février

const fr = (n: number) => n.toLocaleString('fr-FR');
const sum = (m: number[], idx: number[]) => idx.reduce((s, i) => s + m[i], 0);

const DATA = VILLES.map(({ ville, code }) => {
  const p = PVGIS_PREFECTURES[code];
  const m = p.incline30.E_m;
  const v = p.vertical90.E_m;
  const ete = sum(m, ETE);
  const hiver = sum(m, HIVER);
  const best = m.indexOf(Math.max(...m));
  return {
    ville,
    code,
    m,
    v,
    annuel: p.incline30.E_y,
    annuelVertical: p.vertical90.E_y,
    partEte: Math.round((ete * 100) / p.incline30.E_y),
    hiverSurEte: Math.round((hiver * 100) / ete),
    decSurJuil: Math.round((m[11] * 100) / m[6]),
    meilleurMois: MOIS[best],
    rentab: RENTABILITE_DEPARTEMENTS.find((r) => r.code === code)!,
  };
});
const byCode = (code: string) => DATA.find((d) => d.code === code)!;
const LILLE = byCode('59');
const LYON = byCode('69');
const MARSEILLE = byCode('13');
const range = (vals: number[]) => `${Math.min(...vals)} à ${Math.max(...vals)}`;
const PART_ETE = range(DATA.map((d) => d.partEte));
const HIVER_ETE = range(DATA.map((d) => d.hiverSurEte));
const DEC_JUIL = range(DATA.map((d) => d.decSurJuil));
const ECART_SUD_NORD = Math.round(((MARSEILLE.annuel - LILLE.annuel) * 100) / LILLE.annuel);
const VERTICAL_PCT = range(DATA.map((d) => Math.round((d.annuelVertical * 100) / d.annuel)));
const VERTICAL_GAGNE_DEC = DATA.every((d) => d.v[11] > d.m[11]);
const PVGIS_DATE = PVGIS_META.interrogeLe.split('-').reverse().join('/');

// Canicule (ordre de grandeur) : journée moyenne de juillet à Lyon selon PVGIS, et surcroît de perte
// d'un jour de canicule (cellule ~68 °C) par rapport à un jour d'été ordinaire (cellule ~55 °C).
const JOUR_JUILLET_LYON = LYON.m[6] / 31;
const SURPERTE_PERC = 0.05; // 17 % - 12 % (coefficient -0,40 %/°C)
const PERTE_JOUR_CANICULE = Math.round(JOUR_JUILLET_LYON * SURPERTE_PERC * 100) / 100;
const PERTE_20_JOURS_EUR = Math.round(PERTE_JOUR_CANICULE * 20 * AUTOCONSO_STANDARD * KWH_PRICE_EUR * 100) / 100;

export const metadata: Metadata = withCanonicalOg({
  title: 'Production solaire balcon : été, hiver et sous-production',
  description: 'Production mois par mois d\'un kit solaire de balcon (PVGIS, 6 villes), effet de la chaleur et de l\'hiver, et diagnostic s\'il produit moins que prévu.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/production-solaire-ete-vs-hiver',
  },
});

const faqData = [
  {
    question: 'Quel mois produit le plus avec un panneau solaire de balcon ?',
    answer: `Selon PVGIS, juillet est le mois record dans la plupart des villes (${LYON.m[6].toFixed(0)} kWh à Lyon pour un kit de 800 Wc plein sud incliné à 30°), juin le suit de près. Les mois de mai à août réunissent ${PART_ETE} % de la production annuelle selon la ville. La chaleur réduit le rendement des cellules en été, mais la durée des journées compense largement.`,
  },
  {
    question: 'Un panneau solaire de balcon produit-il en hiver ?',
    answer: `Oui, dès qu'il reçoit de la lumière, même diffuse. De novembre à février, il produit ${HIVER_ETE} % de ce qu'il produit de mai à août selon la ville (PVGIS). En décembre, un kit de 800 Wc plein sud donne encore ${Math.round(LILLE.m[11])} kWh à Lille et ${Math.round(MARSEILLE.m[11])} kWh à Marseille. La rentabilité se calcule sur l'année entière.`,
  },
  {
    question: 'Pourquoi un panneau solaire produit-il moins quand il fait très chaud ?',
    answer: 'Au-delà de 25 °C de cellule (conditions de test), un panneau perd environ 0,40 %/°C en technologie PERC et 0,26 à 0,30 %/°C en N-type (TOPCon, HJT, back-contact). Par 38 °C dehors, la cellule atteint 65 à 70 °C : la puissance instantanée baisse de 16 à 18 % sur un panneau PERC. Ne l\'arrosez jamais pour le refroidir (choc thermique, calcaire).',
  },
  {
    question: 'Pourquoi mon kit solaire produit-il moins que prévu ?',
    answer: 'Par ordre de fréquence : une ombre partielle (garde-corps, arbre, immeuble), une orientation ou une inclinaison défavorable, un panneau sale, la saison (en décembre, 3 à 4 fois moins qu\'en juillet), la chaleur ou un micro-onduleur qui coupe en surchauffe. Vérifiez aussi la mesure : le Linky n\'affiche que le surplus injecté, pas ce que vos appareils consomment directement.',
  },
  {
    question: 'Quelle puissance mon panneau doit-il afficher à midi ?',
    answer: 'La puissance crête (Wc) est mesurée en laboratoire (1 000 W/m², cellule à 25 °C). En conditions réelles, un panneau donne 60 à 80 % de sa puissance crête au meilleur de la journée par beau temps : 300 à 360 W à midi pour un 450 Wc est un bon résultat, pas un défaut.',
  },
  {
    question: 'Faut-il changer l\'inclinaison du panneau selon la saison ?',
    answer: 'Si le support le permet, oui : plus à plat en été (soleil haut), plus redressé en hiver (soleil bas). Le gain sur l\'année reste modeste. Fixé à la verticale sur un garde-corps, un panneau plein sud produit moins sur l\'année mais davantage en décembre qu\'un panneau incliné à 30°, selon PVGIS.',
  },
  {
    question: 'PVGIS, c\'est fiable pour estimer sa production ?',
    answer: 'PVGIS est l\'outil de la Commission européenne, fondé sur des données satellitaires pluriannuelles (base SARAH3). Il donne une moyenne pour un horizon dégagé : il ne voit pas l\'ombre de l\'immeuble d\'en face ni du balcon du dessus. Une année réelle s\'écarte de la moyenne selon la météo. Nos calculs d\'économies retiennent une hypothèse plus prudente que PVGIS brut.',
  },
];

const causes = [
  {
    titre: 'Une ombre partielle',
    impact: 'jusqu\'à 30-50 % de perte',
    detail: 'Garde-corps, balcon du dessus, arbre, immeuble voisin, antenne : une ombre sur une petite partie du panneau peut faire chuter la production bien plus que sa surface, car les cellules sont câblées en série. Les cellules demi-coupées (half-cut) et les diodes de dérivation limitent l\'effet sans le supprimer. En été, le soleil plus haut crée des ombres que vous n\'aviez pas en hiver (feuillage, store baissé, angle du balcon supérieur).',
    solution: 'Observez le panneau à 10 h, 12 h et 15 h, en hiver et en été. Quelques dizaines de centimètres de déplacement suffisent parfois.',
    lien: { href: '/guide/orientation-panneau-solaire-balcon#ombre', label: 'Ombre et production : le guide' },
  },
  {
    titre: 'L\'orientation ou l\'inclinaison',
    impact: 'jusqu\'à ~50 % (nord)',
    detail: 'Incliné à 30°, un panneau est ou ouest produit environ 77 à 82 % d\'un panneau sud, un panneau nord environ la moitié (PVGIS). Fixé à la verticale, un panneau sud garde ' + VERTICAL_PCT + ' % de la production d\'un panneau incliné.',
    solution: 'Vérifiez l\'orientation avec la boussole du téléphone (sud = 180°). Comparez votre production à celle de la bonne orientation, pas à celle d\'un panneau plein sud.',
    lien: { href: '/guide/orientation-panneau-solaire-balcon', label: 'Orientation : production ville par ville' },
  },
  {
    titre: 'Un panneau sale',
    impact: '5-20 % de perte',
    detail: 'Poussière urbaine, pollen de printemps, feuilles, fientes : tout ce qui se dépose sur le verre bloque la lumière. Une fiente sur une cellule pèse plus qu\'un voile de poussière, pour la même raison que l\'ombre.',
    solution: 'Eau claire et chiffon doux, tôt le matin, panneau froid. Un nettoyage en fin de printemps suffit souvent.',
    lien: { href: '/blog/entretien-nettoyage-panneau-solaire-balcon', label: 'Entretien et nettoyage' },
  },
  {
    titre: 'La saison',
    impact: `décembre = ${DEC_JUIL} % de juillet`,
    detail: 'Ce n\'est pas une panne : jours courts, soleil bas, ciel souvent couvert. Une mesure faite en décembre ne dit rien de la production annuelle.',
    solution: 'Comparez mois par mois avec le tableau PVGIS ci-dessus (ou la page de votre département), pas avec la moyenne annuelle divisée par douze.',
  },
  {
    titre: 'La chaleur et le micro-onduleur',
    impact: '5-18 % en été, parfois plus',
    detail: 'Une cellule à 65 °C perd environ 16 % de puissance (PERC). Le micro-onduleur, lui, fonctionne en général jusqu\'à 65 °C ambiants : au-delà, sa protection thermique coupe la production quelques minutes ou quelques heures.',
    solution: 'Laissez de l\'air derrière le panneau, placez le boîtier de l\'onduleur à l\'ombre. Des plages à 0 W en plein soleil dans l\'application signalent une coupure thermique.',
  },
  {
    titre: 'Un onduleur bridé ou défaillant',
    impact: '10-100 %',
    detail: 'Certains kits associent un panneau plus puissant que l\'onduleur : la production plafonne à la puissance de l\'onduleur par beau temps. Une chute brutale et durable, elle, signale une panne.',
    solution: 'Comparez la courbe de l\'application à la fiche technique. Production nulle ou très basse par grand soleil : contactez le SAV, l\'onduleur est couvert par la garantie du fabricant (durée variable selon la marque).',
  },
  {
    titre: 'Vous autoconsommez sans le voir',
    impact: '0 % (faux problème)',
    detail: 'Le compteur Linky n\'affiche que ce que vous injectez sur le réseau. Si vos appareils (réfrigérateur, box, veilles) consomment plus que ce que produit le kit, l\'injection reste à 0 W : toute la production est consommée sur place.',
    solution: 'Mesurez la production côté kit (application du fabricant ou prise connectée), pas au Linky.',
    lien: { href: '/blog/talon-consommation-solaire', label: 'Comprendre le talon de consommation' },
  },
];

export default function ProductionSolaireEteHiverPage() {
  return (
    <>
      <SchemaArticle
        title="Production solaire balcon : été, hiver et sous-production"
        description="Production mensuelle PVGIS d'un kit solaire de balcon dans 6 villes, effet de la chaleur et de l'hiver, et diagnostic quand le kit produit moins que prévu."
        url="https://monbalconsolaire.fr/blog/production-solaire-ete-vs-hiver"
        datePublished="2026-07-14"
        dateModified="2026-12-01"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: 'Production été, hiver' }]} />

      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: 'Production été, hiver' }]} />

          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Donn&eacute;es PVGIS</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Production d&apos;un kit solaire de balcon&nbsp;: &eacute;t&eacute;, hiver, et pourquoi il produit moins que pr&eacute;vu
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Combien produit un kit de balcon en juillet, en d&eacute;cembre, pendant une canicule&nbsp;? Voici la production mois par mois calcul&eacute;e par PVGIS pour six villes, ce que la chaleur et l&apos;hiver changent vraiment, et un diagnostic en sept points si votre kit produit moins que ce que vous attendiez.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>14 juillet 2026 &middot; Mis &agrave; jour le 1er d&eacute;cembre 2026</span><span>&middot;</span><span>13 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-amber-pale/30 border-amber/10 mb-10">
            <h2 className="font-bold text-lg mb-3">L&apos;essentiel</h2>
            <ul className="text-sm text-charcoal-light space-y-1 leading-relaxed">
              <li>&#8226; Mai &agrave; ao&ucirc;t r&eacute;unissent <strong>{PART_ETE}&nbsp;%</strong> de la production annuelle selon la ville&nbsp;; juillet est en g&eacute;n&eacute;ral le mois record.</li>
              <li>&#8226; De novembre &agrave; f&eacute;vrier, un kit produit <strong>{HIVER_ETE}&nbsp;%</strong> de sa production de mai &agrave; ao&ucirc;t&nbsp;: peu, mais jamais z&eacute;ro.</li>
              <li>&#8226; Entre Lille et Marseille, l&apos;&eacute;cart annuel atteint <strong>+{ECART_SUD_NORD}&nbsp;%</strong> en faveur du Sud.</li>
              <li>&#8226; La chaleur r&eacute;duit la puissance d&apos;environ <strong>0,40&nbsp;%/&deg;C</strong> (PERC) au-del&agrave; de 25&nbsp;&deg;C de cellule, sans emp&ecirc;cher juillet d&apos;&ecirc;tre le meilleur mois.</li>
              <li>&#8226; Un kit qui &laquo;&nbsp;produit moins que pr&eacute;vu&nbsp;&raquo; souffre le plus souvent d&apos;ombre, d&apos;orientation, de salissure&hellip; ou d&apos;une mesure faite au mauvais endroit.</li>
            </ul>
          </div>

          <div className="space-y-12">

            {/* === TABLEAU MENSUEL === */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Production mois par mois dans six villes</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Production d&apos;un kit de <strong>800&nbsp;Wc</strong> plein sud, inclin&eacute; &agrave; 30&deg;, calcul&eacute;e par PVGIS 5.3 au point de chaque pr&eacute;fecture. PVGIS int&egrave;gre d&eacute;j&agrave; les pertes moyennes dues &agrave; la temp&eacute;rature. Pour un kit de 450&nbsp;Wc, multipliez par 0,56&nbsp;; pour 500&nbsp;Wc, par 0,63.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Mois</th>
                      {DATA.map((d, i) => (
                        <th key={d.code} className={`text-center p-3 ${i === DATA.length - 1 ? 'rounded-tr-xl' : ''}`}>{d.ville}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MOIS.map((mois, mi) => {
                      const isSummer = ETE.includes(mi);
                      return (
                        <tr key={mois} className={`border-b border-border-light ${isSummer ? 'bg-amber-pale/20' : mi % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                          <td className="p-3 font-semibold">
                            {mois}
                            {isSummer && <span className="ml-1 text-xs text-amber-dark font-normal">&#9728;</span>}
                          </td>
                          {DATA.map((d) => (
                            <td key={d.code} className="text-center p-3 font-mono text-sm">{Math.round(d.m[mi])}</td>
                          ))}
                        </tr>
                      );
                    })}
                    <tr className="bg-green-pale/30 font-bold">
                      <td className="p-3">Total annuel</td>
                      {DATA.map((d) => (
                        <td key={d.code} className="text-center p-3 font-mono">{fr(d.annuel)}</td>
                      ))}
                    </tr>
                    <tr className="bg-amber-pale/30 text-xs text-stone">
                      <td className="p-3">Part mai-ao&ucirc;t</td>
                      {DATA.map((d) => (
                        <td key={d.code} className="text-center p-3 font-mono">{d.partEte}&nbsp;%</td>
                      ))}
                    </tr>
                    <tr className="text-xs text-stone">
                      <td className="p-3">Hiver / &eacute;t&eacute;</td>
                      {DATA.map((d) => (
                        <td key={d.code} className="text-center p-3 font-mono">{d.hiverSurEte}&nbsp;%</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">
                kWh par mois, kit 800&nbsp;Wc, plein sud, 30&deg;, pertes syst&egrave;me 14&nbsp;%. Source&nbsp;: PVGIS 5.3 (JRC, Commission europ&eacute;enne), base PVGIS-SARAH3, interrog&eacute; le {PVGIS_DATE}. &laquo;&nbsp;Hiver / &eacute;t&eacute;&nbsp;&raquo; = production de novembre &agrave; f&eacute;vrier rapport&eacute;e &agrave; celle de mai &agrave; ao&ucirc;t. Horizon d&eacute;gag&eacute;&nbsp;: l&apos;ombre des b&acirc;timents n&apos;est pas prise en compte. &#9728; = mai &agrave; ao&ucirc;t.
              </p>
              <p className="text-charcoal-light leading-relaxed mt-4">
                Deux lectures utiles. D&apos;abord, l&apos;&eacute;t&eacute; p&egrave;se moins qu&apos;on ne le croit&nbsp;: moins de la moiti&eacute; de la production annuelle, car mars-avril et septembre-octobre produisent d&eacute;j&agrave; beaucoup. Ensuite, plus on descend vers le sud, plus l&apos;hiver compte&nbsp;: &agrave; Marseille, d&eacute;cembre vaut {MARSEILLE.decSurJuil}&nbsp;% de juillet, contre {LILLE.decSurJuil}&nbsp;% &agrave; Lille. Pour votre ville exacte, la <Link href="/solaire-balcon" className="text-green font-semibold hover:underline">page de votre d&eacute;partement</Link> donne la m&ecirc;me courbe au point de la pr&eacute;fecture.
              </p>
            </section>

            {/* === VERTICAL === */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Panneau vertical sur garde-corps&nbsp;: une courbe plus plate</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Beaucoup de kits de balcon sont fix&eacute;s &agrave; la verticale sur le garde-corps. Sur l&apos;ann&eacute;e, un panneau vertical plein sud produit {VERTICAL_PCT}&nbsp;% de ce que produit le m&ecirc;me panneau inclin&eacute; &agrave; 30&deg;. Mais il capte mieux le soleil bas d&apos;hiver&nbsp;: {VERTICAL_GAGNE_DEC ? 'dans les six villes, il produit davantage en décembre que le panneau incliné' : 'en décembre, il rattrape une bonne partie de son retard'}.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[480px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Ville</th>
                      <th className="text-center p-3">D&eacute;cembre, inclin&eacute; 30&deg;</th>
                      <th className="text-center p-3">D&eacute;cembre, vertical</th>
                      <th className="text-center p-3">Juillet, inclin&eacute; 30&deg;</th>
                      <th className="text-center p-3 rounded-tr-xl">Juillet, vertical</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DATA.map((d, i) => (
                      <tr key={d.code} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold">{d.ville}</td>
                        <td className="text-center p-3 font-mono">{Math.round(d.m[11])} kWh</td>
                        <td className="text-center p-3 font-mono text-green font-semibold">{Math.round(d.v[11])} kWh</td>
                        <td className="text-center p-3 font-mono">{Math.round(d.m[6])} kWh</td>
                        <td className="text-center p-3 font-mono">{Math.round(d.v[6])} kWh</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">Kit 800&nbsp;Wc plein sud. Source&nbsp;: PVGIS 5.3, interrog&eacute; le {PVGIS_DATE}.</p>
              <p className="text-charcoal-light leading-relaxed mt-4">
                C&apos;est la m&ecirc;me logique qui justifie de r&eacute;gler l&apos;inclinaison si votre support le permet&nbsp;: plus &agrave; plat en &eacute;t&eacute; (soleil haut), plus redress&eacute; en hiver (soleil bas, &agrave; peine plus de 20&deg; au-dessus de l&apos;horizon &agrave; midi en d&eacute;cembre &agrave; Lyon). Le gain sur l&apos;ann&eacute;e reste modeste&nbsp;: un support fixe ne vaut pas d&apos;&ecirc;tre remplac&eacute; pour cette seule raison. Les coefficients par orientation sont dans notre <Link href="/guide/orientation-panneau-solaire-balcon" className="text-green font-semibold hover:underline">guide de l&apos;orientation</Link>.
              </p>
            </section>

            {/* === CHALEUR === */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">L&apos;&eacute;t&eacute;&nbsp;: ce que la chaleur co&ucirc;te vraiment</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                La puissance d&apos;un panneau est mesur&eacute;e &agrave; <strong>25&nbsp;&deg;C de cellule</strong> (conditions STC). Au-del&agrave;, la tension des cellules baisse et la puissance avec elle. La perte se calcule simplement&nbsp;: <strong>(temp&eacute;rature de cellule &minus; 25) &times; coefficient de temp&eacute;rature</strong>. Le coefficient s&apos;applique &agrave; la temp&eacute;rature de la cellule, pas &agrave; celle de l&apos;air&nbsp;: sur un garde-corps en plein soleil, la cellule est 20 &agrave; 30&nbsp;&deg;C plus chaude que l&apos;air.
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Temp. ambiante</th>
                      <th className="text-center p-3">Temp. cellule estim&eacute;e</th>
                      <th className="text-center p-3">Perte PERC (&minus;0,40&nbsp;%/&deg;C)</th>
                      <th className="text-center p-3 rounded-tr-xl">Perte N-type (&minus;0,28&nbsp;%/&deg;C)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['25 °C (printemps)', '~48 °C', '~9 %', '~6 %'],
                      ['30 °C (été ordinaire)', '~55 °C', '~12 %', '~8 %'],
                      ['35 °C (forte chaleur)', '~62 °C', '~15 %', '~10 %'],
                      ['38 °C (canicule)', '~68 °C', '~17 %', '~12 %'],
                      ['40 °C (canicule extrême)', '~72 °C', '~19 %', '~13 %'],
                    ].map(([tamb, tcell, perc, ntype], i) => (
                      <tr key={i} className={`border-b border-border-light ${i >= 3 ? 'bg-amber-pale/20' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3">{tamb}</td>
                        <td className="text-center p-3 font-mono">{tcell}</td>
                        <td className="text-center p-3 font-mono">{perc}</td>
                        <td className="text-center p-3 font-mono">{ntype}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone mb-4">Estimation pour un panneau fix&eacute; sur garde-corps avec ventilation arri&egrave;re partielle (temp&eacute;rature de cellule &asymp; ambiante + 20 &agrave; 30&nbsp;&deg;C). Conditions STC et NOCT&nbsp;: norme IEC 61215.</p>

              <h3 className="text-lg font-bold mb-2">Pourquoi juillet reste le meilleur mois</h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Par heure d&apos;ensoleillement, un panneau rend mieux en mai qu&apos;en juillet&nbsp;: ses cellules sont plus fra&icirc;ches. Mais juillet a plus d&apos;heures de soleil, et PVGIS, qui int&egrave;gre la temp&eacute;rature, le place en t&ecirc;te ou &agrave; &eacute;galit&eacute; avec juin dans les six villes du tableau. Une canicule ajoute une perte suppl&eacute;mentaire&nbsp;: &agrave; Lyon, un kit de 800&nbsp;Wc produit en moyenne {fr(Math.round(JOUR_JUILLET_LYON * 10) / 10)}&nbsp;kWh par jour en juillet&nbsp;; un jour de canicule lui retire environ 5 points de plus qu&apos;un jour d&apos;&eacute;t&eacute; ordinaire avec des panneaux PERC, soit ~{fr(PERTE_JOUR_CANICULE)}&nbsp;kWh. Sur 20 jours de canicule, cela repr&eacute;sente ~{fr(PERTE_20_JOURS_EUR)}&nbsp;&euro; d&apos;&eacute;conomies en moins au tarif {KWH_PRICE_LABEL}. Ce n&apos;est pas ce qui fait la rentabilit&eacute; d&apos;un kit.
              </p>

              <h3 className="text-lg font-bold mb-2">PERC ou N-type&nbsp;: quelle technologie supporte le mieux la chaleur</h3>
              <div className="grid md:grid-cols-3 gap-4 my-4">
                {[
                  { t: 'N-type (TOPCon, HJT, back-contact)', c: '−0,26 à −0,30 %/°C', d: 'Sunology PLAY 515 W (−0,26 %/°C), Beem On 500 Wc (−0,30 %/°C). Le meilleur choix dans le Sud.', color: 'border-l-green' },
                  { t: 'PERC monocristallin', c: '−0,35 à −0,40 %/°C', d: 'Encore très courant, notamment dans les kits d’entrée de gamme. Plus sensible aux fortes chaleurs.', color: 'border-l-amber' },
                  { t: 'Polycristallin', c: '−0,45 à −0,50 %/°C', d: 'Devenu rare. Rendement déjà inférieur à froid, encore pénalisé en été : à éviter.', color: 'border-l-amber' },
                ].map((s) => (
                  <div key={s.t} className={`card border-l-4 ${s.color}`}>
                    <div className="font-bold text-sm mb-1">{s.t}</div>
                    <div className="text-xs font-mono text-charcoal mb-2">{s.c}</div>
                    <p className="text-xs text-charcoal-light leading-relaxed">{s.d}</p>
                  </div>
                ))}
              </div>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Le coefficient de temp&eacute;rature figure sur la fiche technique du panneau (en&nbsp;%/&deg;C ou&nbsp;%/K)&nbsp;: plus il est proche de z&eacute;ro, mieux c&apos;est.
              </p>

              <h3 className="text-lg font-bold mb-2">Limiter les pertes en &eacute;t&eacute;</h3>
              <div className="space-y-3">
                {[
                  { t: 'Laisser circuler l’air derrière le panneau', d: 'Au moins 10 cm d’air entre le panneau et toute surface. Un panneau plaqué contre un mur plein ou posé à plat sur une dalle sombre chauffe nettement plus.', ok: true },
                  { t: 'Mettre le micro-onduleur à l’ombre', d: 'La plupart des micro-onduleurs (Hoymiles HMS, APsystems EZ1) fonctionnent jusqu’à 65 °C ambiants. Sur un garde-corps métallique plein sud, le boîtier peut atteindre sa protection thermique l’après-midi : l’application affiche alors 0 W en plein soleil. Fixez-le côté intérieur, à l’ombre du panneau.', ok: true },
                  { t: 'Nettoyer tôt le matin, panneau froid', d: 'Eau claire, de préférence déminéralisée, et chiffon doux. Un nettoyage en mai-juin retire le pollen avant les mois les plus productifs.', ok: true },
                  { t: 'Ne jamais arroser un panneau chaud', d: 'Un panneau à 70 °C aspergé d’eau froide subit un choc thermique (risque de microfissures) et le calcaire laisse un voile sur le verre.', ok: false },
                ].map((item) => (
                  <div key={item.t} className={`card border-l-4 ${item.ok ? 'border-l-green' : 'border-l-amber'}`}>
                    <h4 className="font-bold text-sm mb-1">{item.ok ? '✓' : '✗'} {item.t}</h4>
                    <p className="text-xs text-charcoal-light leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* === HIVER === */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">L&apos;hiver&nbsp;: moins catastrophique qu&apos;on ne le croit</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                En d&eacute;cembre, un kit de 800&nbsp;Wc plein sud inclin&eacute; produit encore {Math.round(LILLE.m[11])}&nbsp;kWh &agrave; Lille et {Math.round(MARSEILLE.m[11])}&nbsp;kWh &agrave; Marseille selon PVGIS. Peu, mais chaque kWh d&apos;hiver tombe &agrave; une p&eacute;riode o&ugrave; votre consommation de base (&eacute;clairage, veilles, appoint) est la plus &eacute;lev&eacute;e&nbsp;: il est presque toujours consomm&eacute; sur place.
              </p>
              <div className="grid md:grid-cols-2 gap-6 my-6">
                <div className="card">
                  <h3 className="font-bold text-sm mb-3 text-green">Ce qui aide en hiver</h3>
                  <ul className="space-y-2 text-xs text-charcoal-light">
                    <li>&#10003; Par ciel couvert, la lumi&egrave;re diffuse donne encore 10 &agrave; 25&nbsp;% de la puissance nominale</li>
                    <li>&#10003; Les cellules froides ont un meilleur rendement (pas de perte thermique)</li>
                    <li>&#10003; Un panneau redress&eacute; (ou vertical) capte mieux le soleil bas</li>
                    <li>&#10003; Le talon de consommation absorbe toute la production</li>
                  </ul>
                </div>
                <div className="card">
                  <h3 className="font-bold text-sm mb-3 text-amber-dark">Ce qui limite en hiver</h3>
                  <ul className="space-y-2 text-xs text-charcoal-light">
                    <li>&#10007; Journ&eacute;es de 8 &agrave; 9&nbsp;h de lumi&egrave;re contre 15 &agrave; 16&nbsp;h en &eacute;t&eacute;</li>
                    <li>&#10007; Soleil bas&nbsp;: ombres port&eacute;es plus longues (immeubles, balcon du dessus)</li>
                    <li>&#10007; Couverture nuageuse plus fr&eacute;quente, surtout au nord et &agrave; l&apos;ouest</li>
                    <li>&#10007; Production concentr&eacute;e entre 11&nbsp;h et 14&nbsp;h</li>
                  </ul>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">Et la neige&nbsp;?</h3>
              <p className="text-charcoal-light leading-relaxed">
                Les panneaux certifi&eacute;s IEC 61215 passent un essai de charge m&eacute;canique (au moins 2&nbsp;400&nbsp;Pa, souvent 5&nbsp;400&nbsp;Pa annonc&eacute;s par les fabricants). Une fine couche fond ou glisse vite, surtout sur un panneau inclin&eacute; ou vertical&nbsp;; une couche &eacute;paisse coupe la production le temps qu&apos;elle reste, sans dommage. Ne grattez pas le verre avec un outil dur.
              </p>
            </section>

            {/* === DIAGNOSTIC === */}
            <section id="moins-que-prevu">
              <h2 className="text-2xl font-extrabold mb-4">Votre kit produit moins que pr&eacute;vu&nbsp;: le diagnostic</h2>
              <div className="card-lg bg-green-pale/30 border-green/10 mb-6">
                <h3 className="font-bold text-base mb-3">Trois questions avant de chercher une panne</h3>
                <ul className="text-sm text-charcoal-light space-y-2 leading-relaxed">
                  <li><strong>Depuis quand&nbsp;?</strong> Depuis l&apos;installation&nbsp;: plut&ocirc;t l&apos;emplacement (ombre, orientation). R&eacute;cemment&nbsp;: salissure, panne&hellip; ou simplement la saison.</li>
                  <li><strong>Par rapport &agrave; quoi&nbsp;?</strong> Comparez au bon mois du tableau ci-dessus, ramen&eacute; &agrave; la puissance de votre kit et &agrave; votre orientation, pas &agrave; une moyenne annuelle.</li>
                  <li><strong>Comment mesurez-vous&nbsp;?</strong> L&apos;application du kit ou une prise connect&eacute;e mesurent la production. Le Linky, lui, ne montre que le surplus inject&eacute;.</li>
                </ul>
              </div>

              <h3 className="text-lg font-bold mb-3">Les sept causes de sous-production</h3>
              <div className="space-y-4">
                {causes.map((c, i) => (
                  <div key={c.titre} className="card border-l-4 border-l-amber">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-bold text-sm">{i + 1}. {c.titre}</h4>
                      <span className="text-xs font-mono text-amber-dark">{c.impact}</span>
                    </div>
                    <p className="text-xs text-charcoal-light leading-relaxed mb-2">{c.detail}</p>
                    <p className="text-xs text-charcoal leading-relaxed"><strong>Que faire&nbsp;:</strong> {c.solution}</p>
                    {c.lien && (
                      <Link href={c.lien.href} className="inline-block mt-2 text-xs text-green font-semibold hover:underline">{c.lien.label} &rarr;</Link>
                    )}
                  </div>
                ))}
              </div>

              <h3 className="text-lg font-bold mt-8 mb-2">Le panneau n&apos;affiche jamais sa puissance cr&ecirc;te&nbsp;: c&apos;est normal</h3>
              <p className="text-charcoal-light leading-relaxed mb-6">
                La puissance cr&ecirc;te (Wc) est mesur&eacute;e sous 1&nbsp;000&nbsp;W/m&sup2; avec une cellule &agrave; 25&nbsp;&deg;C. Sur un balcon, un panneau d&eacute;livre 60 &agrave; 80&nbsp;% de cette valeur au meilleur de la journ&eacute;e par beau temps&nbsp;: 300 &agrave; 360&nbsp;W &agrave; midi pour un 450&nbsp;Wc est un bon r&eacute;sultat.
              </p>

              <h3 className="text-lg font-bold mb-3">Checklist rapide, dans l&apos;ordre</h3>
              <ol className="space-y-2 mb-6">
                {[
                  'Application ou prise connectée : la production à midi par beau temps atteint-elle 60 à 80 % de la puissance crête ?',
                  'Des plages à 0 W en plein soleil ? Vérifiez la position du micro-onduleur (surchauffe).',
                  'Observez le panneau à 10 h, 12 h et 15 h : une ombre, même partielle ?',
                  'Orientation à la boussole (sud = 180°, est = 90°, ouest = 270°) et inclinaison.',
                  'Le verre est-il propre (pas de voile jaune de pollen, pas de fiente) ?',
                  'Production du mois comparée au tableau PVGIS ci-dessus, ramenée à votre puissance.',
                  'Tout est normal mais la production reste basse : contactez le SAV du fabricant.',
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-charcoal-light">
                    <span className="font-mono font-bold text-green">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <h3 className="text-lg font-bold mb-3">Am&eacute;liorer la production, par ordre de co&ucirc;t</h3>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-green">
                  <h4 className="font-bold text-sm mb-1">Nettoyer, d&eacute;placer, r&eacute;gler l&apos;angle <span className="font-mono text-xs text-stone">0 &agrave; 30&nbsp;&euro;</span></h4>
                  <p className="text-xs text-charcoal-light leading-relaxed">Eau claire et chiffon doux, quelques dizaines de centim&egrave;tres pour sortir d&apos;une ombre, une cale ou un support r&eacute;glable. <Link href="/accessoires" className="text-green font-semibold hover:underline">Voir les accessoires</Link>.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h4 className="font-bold text-sm mb-1">Ajouter une batterie <span className="font-mono text-xs text-stone">d&egrave;s {priceLabel('zendure-solarflow-800-pro-2')}</span></h4>
                  <p className="text-xs text-charcoal-light leading-relaxed">Elle ne produit rien de plus&nbsp;: elle stocke le surplus de midi pour le soir. Utile seulement si votre kit injecte beaucoup sur le r&eacute;seau. Exemple&nbsp;: <AffLink item={BUY.solarflow800Pro2} position="mid_article">Zendure SolarFlow 800 Pro 2</AffLink>, {priceLabel('zendure-solarflow-800-pro-2')} sans panneaux, batterie de 1&nbsp;920&nbsp;Wh.</p>
                </div>
                <div className="card border-l-4 border-l-green">
                  <h4 className="font-bold text-sm mb-1">Ajouter un second panneau <span className="font-mono text-xs text-stone">selon le kit</span></h4>
                  <p className="text-xs text-charcoal-light leading-relaxed">Double la production si la place et votre consommation le justifient (rep&egrave;re de 900&nbsp;W par circuit, recommandation et non limite l&eacute;gale). Un second {PRODUCTS['sunology-play'].name} co&ucirc;te {priceLabel('sunology-play')}. <Link href="/comparatif/300w-vs-400w-vs-500w-puissance" className="text-green font-semibold hover:underline">Comparatif des puissances</Link>.</p>
                </div>
              </div>
            </section>

            {/* === RENTABILITÉ PAR VILLE === */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Ce que la ville change &agrave; la rentabilit&eacute;</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Pour les &eacute;conomies, nous retenons une hypoth&egrave;se plus prudente que PVGIS brut (productible recal&eacute; sur 1&nbsp;200&nbsp;kWh/kWc &agrave; Lyon, coefficient de pertes 0,85), appliqu&eacute;e &agrave; notre kit de r&eacute;f&eacute;rence, le {REFERENCE_KIT.name} ({REFERENCE_KIT.powerWc}&nbsp;Wc, {priceLabel('sunology-play')})&nbsp;:
              </p>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Ville</th>
                      <th className="text-center p-3">Production retenue</th>
                      <th className="text-center p-3">&Eacute;conomies 1re ann&eacute;e</th>
                      <th className="text-center p-3">Retour sur investissement</th>
                      <th className="text-center p-3 rounded-tr-xl">&Eacute;conomies sur 25 ans</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...DATA].reverse().map((d, i) => (
                      <tr key={d.code} className={`border-b border-border-light ${d.code === '69' ? 'bg-green-pale/30 font-semibold' : i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3">{d.ville}{d.code === '69' && <span className="ml-2 text-xs badge-green">r&eacute;f&eacute;rence</span>}</td>
                        <td className="text-center p-3 font-mono">{fr(d.rentab.productionKwh)} kWh</td>
                        <td className="text-center p-3 font-mono text-green">{d.rentab.savingsYear1} &euro;</td>
                        <td className="text-center p-3 font-mono">{fr(d.rentab.roiYears)} ans</td>
                        <td className="text-center p-3 font-mono font-bold">~{fr(d.rentab.savings25)} &euro;</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-stone">Tarif {KWH_PRICE_LABEL}, autoconsommation {Math.round(AUTOCONSO_STANDARD * 100)}&nbsp;%, inflation de l&apos;&eacute;lectricit&eacute; {KWH_INFLATION_LABEL}, d&eacute;gradation des panneaux {PANEL_DEGRADATION_LABEL}, plein sud. M&ecirc;me calcul que les pages d&eacute;partementales.</p>
            </section>

            {/* === CTA CALCULATEUR === */}
            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
              <p className="font-bold text-lg mb-2">Calculez la production attendue chez vous</p>
              <p className="text-sm text-charcoal-light mb-4">D&eacute;partement, orientation, surface et pr&eacute;sence &agrave; domicile&nbsp;: comparez ensuite avec ce que mesure votre kit.</p>
              <Link href="/calculateur" className="btn-primary inline-flex mt-2">Calculer mes &eacute;conomies &rarr;</Link>
            </div>

            <div className="my-8">
              <AffiliateCTA
                productName="Sunology PLAY"
                merchantName="Sunology"
                affiliateUrl="https://sunology.eu/products/play-kit-solaire-plug-play"
                label={`Voir le Sunology PLAY (${PRODUCTS['sunology-play'].powerWc} W, back-contact, ${priceLabel('sunology-play')})`}
                variant="inline"
                position="mid_article"
              />
            </div>

            <OuAcheter
              title="Mesurer la production r&eacute;elle de votre kit"
              intro="Pour comparer votre production aux chiffres PVGIS sans d&eacute;pendre de l&rsquo;application du fabricant&nbsp;: une prise connect&eacute;e avec mesure, branch&eacute;e entre le kit et la prise murale, garde l&rsquo;historique jour par jour (versions fran&ccedil;aises, prise type E)."
              rows={[{ item: BUY.tapoP110Amazon }, { item: BUY.shellyPlugManoMano }]}
              position="footer-box"
            />

            {/* === FAQ === */}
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

            {/* === ARTICLES LIÉS === */}
            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles li&eacute;s</h2>
              <div className="space-y-3">
                <Link href="/solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Production par d&eacute;partement et par r&eacute;gion</h3>
                  <p className="text-xs text-charcoal-light mt-1">Production mois par mois de chaque pr&eacute;fecture (PVGIS), panneau inclin&eacute; ou vertical</p>
                </Link>
                <Link href="/guide/orientation-panneau-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Quelle orientation pour un panneau solaire de balcon&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">Sud, est, ouest, nord, vertical et ombre&nbsp;: production PVGIS ville par ville</p>
                </Link>
                <Link href="/blog/entretien-nettoyage-panneau-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Entretien et nettoyage d&apos;un panneau solaire de balcon</h3>
                  <p className="text-xs text-charcoal-light mt-1">Fr&eacute;quence, produits, pluie, gr&ecirc;le, oiseaux&nbsp;: ce qui co&ucirc;te vraiment de la production</p>
                </Link>
                <Link href="/blog/talon-consommation-solaire" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Talon de consommation&nbsp;: comment le calculer</h3>
                  <p className="text-xs text-charcoal-light mt-1">Pourquoi 0&nbsp;W d&apos;injection au Linky est souvent une bonne nouvelle</p>
                </Link>
                <Link href="/blog/micro-onduleur-solaire-fonctionnement" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Micro-onduleur solaire&nbsp;: comment &ccedil;a marche</h3>
                  <p className="text-xs text-charcoal-light mt-1">Plages de fonctionnement, rendement et protections</p>
                </Link>
                <Link href="/blog/degradation-panneau-solaire-25-ans" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">D&eacute;gradation d&apos;un panneau solaire&nbsp;: que reste-t-il apr&egrave;s 25 ans&nbsp;?</h3>
                  <p className="text-xs text-charcoal-light mt-1">&Agrave; ne pas confondre avec la perte de rendement par la chaleur</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>Sources et m&eacute;thodologie&nbsp;:</strong> PVGIS 5.3 (JRC, Commission europ&eacute;enne), base PVGIS-SARAH3, au point de chaque pr&eacute;fecture, interrog&eacute; le {PVGIS_DATE}&nbsp;; coefficients de temp&eacute;rature&nbsp;: norme IEC 61215 et fiches techniques Sunology, Beem, Hoymiles, APsystems&nbsp;; tarif EDF {KWH_PRICE_LABEL} (tarif r&eacute;glement&eacute; Base 6 kVA), inflation {KWH_INFLATION_LABEL}, d&eacute;gradation {PANEL_DEGRADATION_LABEL}, autoconsommation {Math.round(AUTOCONSO_STANDARD * 100)}&nbsp;%, coefficient de pertes 0,85, r&eacute;f&eacute;rence Lyon plein sud. <Link href="/methodologie" className="text-green hover:underline">Voir la m&eacute;thodologie compl&egrave;te</Link>. <strong>Transparence&nbsp;:</strong> cet article contient des liens d&apos;affiliation (Zendure, Amazon)&nbsp;; si vous achetez via ces liens, nous percevons une commission sans surco&ucirc;t pour vous. Cela n&apos;influence pas nos analyses.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
