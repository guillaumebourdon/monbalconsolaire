import Link from 'next/link';
import type { Metadata } from 'next';
import { SchemaArticle, SchemaFAQ, SchemaBreadcrumb } from '@/components/SchemaMarkup';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { NewsletterBanner } from '@/components/ui/NewsletterBanner';
import { AffiliateCTA } from '@/components/ui/AffiliateCTA';
import { withCanonicalOg } from '@/lib/metadata';

export const metadata: Metadata = withCanonicalOg({
  title: 'Lampes solaires balcon : 9 modèles sélectionnés (2026)',
  description: 'Lampes solaires pour balcon : appliques, projecteurs, lanternes, lampes de table. 9 modèles Amazon vérifiés en décembre 2026 et critères de choix.',
  // Hors du cœur du site (kit solaire de balcon) : noindex depuis le 12/11/2026, page conservée
  // pour les lecteurs et les liens affiliés existants (voir diagnostic indexation du 12/11).
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog/lampes-solaires-balcon-2026',
  },
});

const faqData = [
  {
    question: 'Les lampes solaires fonctionnent-elles vraiment sur un balcon ?',
    answer: 'Oui, à condition que le panneau solaire reçoive au moins 4-5 heures de soleil direct par jour. Sur un balcon sud, sud-est ou sud-ouest, même petit, elles se rechargent sans problème. Sur un balcon nord ou très ombragé, l\'autonomie sera réduite de moitié, surtout en hiver.',
  },
  {
    question: 'Combien de temps une lampe solaire éclaire-t-elle après une journée ensoleillée ?',
    answer: 'Cela dépend de la capacité de la batterie et des LED. Les modèles d\'entrée de gamme (600-1200 mAh) offrent 4-6 heures, suffisantes pour une soirée complète. Les modèles haut de gamme (2000-4000 mAh) tiennent 8-12 heures, voire toute la nuit en mode faible.',
  },
  {
    question: 'Sont-elles étanches à la pluie ?',
    answer: 'Les modèles certifiés IP44 résistent aux projections d\'eau (pluie oblique). IP65 protège contre les jets d\'eau directs. IP67 permet même une immersion temporaire. Pour un balcon exposé, visez IP44 minimum. Méfiez-vous des lampes non certifiées, souvent vendues sous 15 €.',
  },
  {
    question: 'Quelle différence entre lampe solaire et guirlande solaire ?',
    answer: 'La lampe solaire est autonome et lumineuse (applique, projecteur, lanterne). La guirlande solaire est décorative, avec des LED faibles mais nombreuses, idéale pour l\'ambiance. Pour éclairer un coin repas, prenez une applique ou un projecteur. Pour décorer, une guirlande 10-20 m.',
  },
  {
    question: 'Y a-t-il des lampes solaires avec détecteur de mouvement ?',
    answer: 'Oui, beaucoup de modèles en proposent, surtout les projecteurs. Le détecteur de mouvement (PIR) allume la lampe à pleine puissance pendant 15-30 secondes quand quelqu\'un passe. Idéal pour la sécurité et l\'économie d\'énergie : la lampe reste en mode faible ou éteinte le reste du temps.',
  },
  {
    question: 'Combien coûte une bonne lampe solaire en 2026 ?',
    answer: 'Dans notre sélection vérifiée le 3 décembre 2026 sur Amazon.fr : environ 7 € pour une petite lanterne déco, 17 à 20 € pour un projecteur à détecteur, 20 à 34 € pour une lampe de table solaire, environ 42 € pour un lot de 6 appliques et environ 50 € pour une guirlande guinguette. Le prix compte moins que trois chiffres à trouver sur la fiche : capacité de batterie, indice IP et lumens.',
  },
];

const amz = (asin: string) => `https://www.amazon.fr/dp/${asin}?tag=monbalconsola-21`;

// Sélection refaite le 03/12/2026 : uniquement des fiches Amazon.fr vérifiées (ASIN, stock, prix, note).
// Les chiffres (mAh, lumens, autonomie) sont ceux des fiches vendeurs, pas des mesures.
const lampes = [
  {
    num: 1,
    lien: amz('B09TP1GD93'),
    nom: 'OUILA projecteur solaire 185 LED avec détecteur',
    marque: 'OUILA',
    categorie: 'Projecteur à détecteur',
    prix: 'environ 17 €',
    autonomie: '8-12 h annoncées',
    luminosite: 'Non précisée',
    ip: 'IP65',
    note: '4,4/5 (10 000+ avis)',
    verdict: 'Batterie de 1 200 mAh, détecteur à 120°, trois modes. Le volume d\'avis le plus élevé de la sélection. Lumière blanc froid : plutôt pour une entrée ou un recoin que pour un coin repas.',
  },
  {
    num: 2,
    lien: amz('B0C6FGWWL8'),
    nom: 'Projecteur solaire 204 LED à panneau séparé',
    marque: 'Pxwaxpy',
    categorie: 'Projecteur à détecteur',
    prix: 'environ 20 €',
    autonomie: '6-12 h annoncées',
    luminosite: '2 000 lm annoncés (titre vendeur)',
    ip: 'IP65',
    note: '4,3/5 (5 000+ avis)',
    verdict: 'Le panneau est relié par un câble d\'environ 5 m : il peut aller chercher le soleil au bord du balcon pendant que la lampe reste sous l\'avancée. Batterie de 2 200 mAh. Le chiffre de 2 000 lumens vient du vendeur, sans mesure publiée.',
  },
  {
    num: 3,
    lien: amz('B0G4PBZ12N'),
    nom: 'T-SUN applique murale haut et bas avec détecteur',
    marque: 'T-SUN',
    categorie: 'Applique murale',
    prix: 'environ 27 €',
    autonomie: 'Non précisée',
    luminosite: 'Non précisée',
    ip: 'IP65',
    note: '4,6/5 (90+ avis)',
    verdict: 'Éclairage vers le haut et vers le bas, orientable sur 120°, batterie de 1 500 mAh, mode économie (10 % en veille, 100 % au passage). Se visse au mur : à réserver aux balcons où le perçage est autorisé.',
  },
  {
    num: 4,
    lien: amz('B0CGV9LBZT'),
    nom: 'Lot de 6 appliques solaires haut et bas, blanc chaud',
    marque: 'IIRARA',
    categorie: 'Applique murale (lot)',
    prix: 'environ 42 € les 6',
    autonomie: '10-12 h annoncées',
    luminosite: '100 lm (3 000 K)',
    ip: 'Non précisé sur la fiche',
    note: '4,4/5 (650+ avis)',
    verdict: 'Petites appliques de 180 g avec batterie de 1 500 mAh, pour baliser un garde-corps ou un mur de terrasse. Lumière chaude d\'ambiance, pas de quoi lire. Vérifiez l\'indice IP auprès du vendeur avant un balcon très exposé.',
  },
  {
    num: 5,
    lien: amz('B0H3L5BP6B'),
    nom: 'Macchiatto lanternes effet flamme (lot de 2)',
    marque: 'Macchiatto',
    categorie: 'Lanterne à poser ou suspendre',
    prix: 'environ 24 € les 2',
    autonomie: '8-10 h annoncées',
    luminosite: 'Non précisée',
    ip: 'IP65',
    note: '4,3/5 (110+ avis)',
    verdict: 'Recharge au soleil ou en USB-C (câble fourni) : la bonne option pour un balcon peu ensoleillé, puisqu\'on peut les recharger à l\'intérieur. Mode flamme vacillante ou lumière fixe.',
  },
  {
    num: 6,
    lien: amz('B0BQSC6GWB'),
    nom: 'Lanterne solaire en verre craquelé SphereGlass',
    marque: 'M Ledme',
    categorie: 'Lanterne déco',
    prix: 'environ 7 €',
    autonomie: 'Environ 3 h annoncées',
    luminosite: 'Non précisée',
    ip: 'IP54',
    note: '4,4/5 (310+ avis)',
    verdict: 'Petit objet d\'ambiance en verre, à suspendre ou poser. L\'autonomie annoncée est courte : c\'est une veilleuse de début de soirée, pas un éclairage.',
  },
  {
    num: 7,
    lien: amz('B0F2J9H714'),
    nom: 'EGLO Simeri, lampe de table solaire',
    marque: 'EGLO',
    categorie: 'Lampe de table',
    prix: 'environ 20 €',
    autonomie: 'Non précisée',
    luminosite: '250 lm (3 W)',
    ip: 'IP44',
    note: '4,0/5 (90+ avis)',
    verdict: 'Panneau intégré à l\'abat-jour, recharge USB-C en secours, variateur tactile et trois températures de couleur (3 000, 4 000 et 6 000 K). Avec 250 lumens, c\'est la seule de la sélection qui éclaire vraiment une petite table. La fiche liée est la version verte.',
  },
  {
    num: 8,
    lien: amz('B0C1NZS83X'),
    nom: 'Lampe de table solaire LED blanc chaud et couleurs',
    marque: 'Sans marque identifiée',
    categorie: 'Lampe de table',
    prix: 'environ 34 €',
    autonomie: 'Non précisée',
    luminosite: 'Non précisée',
    ip: 'IP65',
    note: '4,6/5 (240+ avis)',
    verdict: 'Recharge solaire ou USB, capteur crépusculaire, télécommande, 4 niveaux de luminosité et 8 couleurs. Plus décorative que l\'EGLO, garantie de 24 mois annoncée par le vendeur.',
  },
  {
    num: 9,
    lien: amz('B07Y1SV72F'),
    nom: 'Lepro guirlande guinguette solaire 25 ampoules',
    marque: 'Lepro',
    categorie: 'Guirlande guinguette',
    prix: 'environ 50 €',
    autonomie: 'Variable selon la saison',
    luminosite: 'Non précisée',
    ip: 'Panneau IP65, ampoules IP44',
    note: '4,2/5 (4 300+ avis)',
    verdict: 'Panneau de 3 W et recharge USB de secours. Le détail des guirlandes, avec leur autonomie réelle en hiver, est dans notre sélection dédiée aux guirlandes solaires.',
  },
];

const profils = [
  {
    titre: 'Budget serré, effet déco rapide',
    reco: 'Lot de 6 appliques IIRARA (environ 42 €) ou 2 lanternes Macchiatto (environ 24 €)',
    total: 'Budget : 25 à 45 €',
    explication: 'Des points de lumière chaude répartis sur le balcon. Les lanternes se rechargent aussi en USB-C, utile si le soleil manque.',
  },
  {
    titre: 'Coin repas (éclairage fonctionnel)',
    reco: 'EGLO Simeri (environ 20 €)',
    total: 'Budget : environ 20 €',
    explication: 'Pour manger ou lire, il faut une source qui éclaire vraiment la table. Avec 250 lumens annoncés, c\'est la plus utile de la sélection pour cet usage.',
  },
  {
    titre: 'Ambiance et couleurs',
    reco: 'Lampe de table solaire RGB (environ 34 €) + guirlande Lepro (environ 50 €)',
    total: 'Budget : environ 85 €',
    explication: 'Une lampe d\'ambiance pilotée à la télécommande et une guirlande guinguette pour habiller le garde-corps.',
  },
  {
    titre: 'Sécurité avant tout',
    reco: 'Projecteur OUILA (environ 17 €) ou projecteur à panneau séparé Pxwaxpy (environ 20 €)',
    total: 'Budget : 17 à 20 €',
    explication: 'Allumage au passage, utile pour un balcon de rez-de-chaussée ou une entrée. Orientez-les vers le bas pour ne pas éblouir les voisins.',
  },
];

const criteres = [
  { critere: 'Indice de protection (IP)', detail: 'IP44 minimum pour un balcon exposé (pluie). IP65 recommandé en zone venteuse ou orageuse. IP67 pour immersion temporaire (rarement nécessaire).' },
  { critere: 'Capacité de batterie (mAh)', detail: '800-1500 mAh pour un usage décoratif (guirlandes). 2000-4000 mAh pour un éclairage fonctionnel. Plus la capacité est élevée, plus l\'autonomie l\'est.' },
  { critere: 'Luminosité (lumens)', detail: '30-80 lumens pour l\'ambiance. 150-300 lumens pour lire ou manger. 500+ lumens pour éclairer tout le balcon ou dissuader.' },
  { critere: 'Température de couleur', detail: 'Blanc chaud (2700-3000 K) pour une ambiance cosy. Blanc neutre (4000 K) pour éclairer fonctionnellement. Blanc froid (6000 K+) à éviter sur un balcon résidentiel (trop clinique).' },
  { critere: 'Durée de vie des LED', detail: '25 000 à 50 000 heures pour les LED de qualité, soit 8 à 15 ans d\'usage quotidien. Évitez les lampes sans mention de durée de vie : souvent des LED bas de gamme qui grillent en 1-2 ans.' },
  { critere: 'Mode d\'allumage', detail: 'Capteur crépusculaire (allumage automatique au coucher du soleil) : pratique. Détecteur PIR (mouvement) : économique. Télécommande : gadget utile pour moduler les modes.' },
];

export default function LampesSolairesPage() {
  return (
    <>
      <SchemaArticle
        title="Lampes solaires extérieures pour balcon : 9 modèles sélectionnés"
        description="Comparatif des meilleures lampes solaires pour balcon en 2026."
        url="https://monbalconsolaire.fr/blog/lampes-solaires-balcon-2026"
        datePublished="2026-04-22"
        dateModified="2026-12-03"
      />
      <SchemaFAQ questions={faqData} />
      <SchemaBreadcrumb items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Lampes solaires extérieures' }]} />
      <article className="section-padding">
        <div className="container-brand max-w-3xl">
          <Breadcrumbs items={[{ label: 'Accessoires', href: '/accessoires' }, { label: 'Lampes solaires extérieures' }]} />
          <div className="mb-10">
            <div className="badge-amber mb-4 inline-block">Sélection 2026</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
              Lampes solaires extérieures pour balcon : 9 modèles sélectionnés (2026)
            </h1>
            <p className="text-lg text-charcoal-light leading-relaxed">
              Guirlande, applique, projecteur, lanterne : le choix des lampes solaires est vaste mais la qualité très inégale. Voici 9 modèles disponibles sur Amazon.fr, choisis sur leur fiche technique et le volume d&apos;avis, du projecteur à 17 € à la lampe de table. Vous cherchez uniquement une guirlande ? Voir notre sélection dédiée de <Link href="/blog/guirlande-solaire-balcon" className="text-green hover:underline">guirlande solaire pour balcon</Link>, avec leur autonomie réelle en hiver.
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-stone">
              <span>22 avril 2026 &middot; Mis &agrave; jour le 3 d&eacute;cembre 2026</span>
              <span>&middot;</span>
              <span>10 min de lecture</span>
            </div>
          </div>

          <div className="card-lg bg-green-pale/30 border-green/10 mb-10">
            <h2 className="font-bold text-lg mb-3">En résumé</h2>
            <p className="text-charcoal-light text-sm leading-relaxed">
              Pour une <strong>ambiance</strong>, des lanternes ou appliques à lumière chaude (environ 25 à 45 €). Pour <strong>éclairer une table</strong>, une lampe de table qui annonce ses lumens, comme l&apos;EGLO Simeri (250 lm, environ 20 €). Pour la <strong>sécurité</strong>, un projecteur à détecteur (17 à 20 €). Évitez les lampes sans indice IP affiché, et lisez les autonomies annoncées comme des valeurs d&apos;été.
            </p>
          </div>

          <AffiliateCTA
            productName="EGLO Simeri lampe de table solaire"
            merchantName="Amazon"
            affiliateUrl={amz('B0F2J9H714')}
            label="Voir la lampe de table solaire EGLO Simeri sur Amazon"
            variant="secondary"
            position="after-top-pick"
          />

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Pourquoi des lampes solaires sur un balcon ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Un balcon sans éclairage, c&apos;est un balcon inutilisable dès 20h en hiver. Deux solutions classiques s&apos;offrent à vous : tirer une rallonge depuis l&apos;intérieur (souvent peu pratique, parfois dangereux), ou opter pour des lampes solaires (zéro câble, zéro consommation, installation immédiate).
              </p>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Les avantages des lampes solaires sont évidents (à condition que votre balcon reçoive suffisamment de soleil -- si vous avez un doute, notre article sur <Link href="/guide/orientation-panneau-solaire-balcon#ombre" className="text-green font-semibold hover:underline">l&apos;impact de l&apos;ombre sur la production solaire</Link> vous aidera à évaluer votre situation) :
              </p>
              <ul className="text-charcoal-light leading-relaxed space-y-2 mb-4 pl-5">
                <li>&bull; <strong>Pas d&apos;installation électrique</strong> : pas de tranchée, pas d&apos;électricien, pas d&apos;autorisation</li>
                <li>&bull; <strong>Zéro consommation électrique</strong> : gratuit après l&apos;achat</li>
                <li>&bull; <strong>Démontables en 5 minutes</strong> : parfait en location</li>
                <li>&bull; <strong>Résistantes aux intempéries</strong> (avec bonne certification IP)</li>
              </ul>
              <p className="text-charcoal-light leading-relaxed">
                Mais attention : toutes les lampes solaires ne se valent pas. Beaucoup de fiches ne donnent ni la capacité de la batterie, ni les lumens, ni l&apos;indice IP : ce sont les trois chiffres à chercher avant d&apos;acheter. Pour le reste de l&apos;équipement du balcon, voir la rubrique <Link href="/accessoires" className="text-green font-semibold hover:underline">accessoires</Link>, dont l&apos;<Link href="/blog/arrosage-automatique-solaire-balcon" className="text-green font-semibold hover:underline">arrosage automatique solaire</Link> et la <Link href="/blog/fontaine-solaire-balcon" className="text-green font-semibold hover:underline">fontaine solaire de balcon</Link>.
              </p>
            </section>

            {/* Tableau comparatif */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Tableau comparatif rapide</h2>
              <div className="overflow-x-auto -mx-5 md:mx-0 my-6">
                <table className="w-full text-sm border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-green text-white">
                      <th className="text-left p-3 rounded-tl-xl">Modèle</th>
                      <th className="text-center p-3">Catégorie</th>
                      <th className="text-center p-3">Luminosité</th>
                      <th className="text-center p-3">Autonomie</th>
                      <th className="text-center p-3">Prix</th>
                      <th className="text-center p-3 rounded-tr-xl">Avis Amazon</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lampes.map((l, i) => (
                      <tr key={i} className={`border-b border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'}`}>
                        <td className="p-3 font-semibold text-xs">
                          {l.nom}
                          <br />
                          <a href={l.lien} target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">Voir sur Amazon</a>
                        </td>
                        <td className="text-center p-3 text-xs">{l.categorie}</td>
                        <td className="text-center p-3 font-mono text-xs">{l.luminosite}</td>
                        <td className="text-center p-3 font-mono text-xs">{l.autonomie}</td>
                        <td className="text-center p-3 font-mono text-xs">{l.prix}</td>
                        <td className="text-center p-3">
                          <span className="text-xs font-bold text-green">{l.note}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Les 10 lampes en détail */}
            <section>
              <h2 className="text-2xl font-extrabold mb-6">Les 10 lampes solaires sélectionnées</h2>
              <div className="space-y-5">
                {lampes.map((l) => (
                  <div key={l.num} className="card-lg border-l-4 border-l-amber">
                    <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="w-8 h-8 rounded-lg bg-amber text-white flex items-center justify-center font-bold text-sm">{l.num}</span>
                          <h3 className="font-bold text-base">{l.nom}</h3>
                        </div>
                        <p className="text-xs text-stone uppercase tracking-wider font-semibold">
                          {l.marque} &middot; {l.categorie}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-green text-lg">{l.prix}</div>
                        <div className="text-xs text-stone font-medium uppercase tracking-wider mt-0.5">
                          Avis Amazon : {l.note}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                      <div className="bg-cream/60 rounded-lg p-2 text-center">
                        <div className="text-xs text-stone uppercase tracking-wider">Luminosité</div>
                        <div className="font-mono font-semibold text-charcoal mt-1">{l.luminosite}</div>
                      </div>
                      <div className="bg-cream/60 rounded-lg p-2 text-center">
                        <div className="text-xs text-stone uppercase tracking-wider">Autonomie</div>
                        <div className="font-mono font-semibold text-charcoal mt-1">{l.autonomie}</div>
                      </div>
                      <div className="bg-cream/60 rounded-lg p-2 text-center">
                        <div className="text-xs text-stone uppercase tracking-wider">Étanchéité</div>
                        <div className="font-mono font-semibold text-charcoal mt-1">{l.ip}</div>
                      </div>
                    </div>

                    <div className="bg-green-pale/30 rounded-lg p-3">
                      <p className="text-xs font-semibold text-green mb-1">💡 Notre verdict</p>
                      <p className="text-xs text-charcoal-light leading-relaxed">{l.verdict}</p>
                    </div>
                    <div className="mt-3 text-sm">
                      <a href={l.lien} target="_blank" rel="sponsored noopener" className="text-green font-semibold hover:underline">Voir les offres sur Amazon &rarr;</a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Profils */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Quel setup selon votre profil ?</h2>
              <p className="text-charcoal-light leading-relaxed mb-4">
                Plutôt que d&apos;acheter une seule lampe &laquo; générique &raquo;, combinez selon votre usage principal. Voici 4 configurations types :
              </p>
              <div className="space-y-3">
                {profils.map((p, i) => (
                  <div key={i} className="card border-l-4 border-l-green">
                    <h3 className="font-bold text-sm mb-1">{p.titre}</h3>
                    <p className="text-xs text-amber-dark font-semibold mb-1">→ {p.reco}</p>
                    <p className="text-xs text-stone italic mb-2">{p.total}</p>
                    <p className="text-xs text-charcoal-light leading-relaxed">{p.explication}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Critères de choix */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 6 critères à vérifier avant d&apos;acheter</h2>
              <div className="space-y-3">
                {criteres.map((c, i) => (
                  <div key={i} className="card">
                    <h3 className="font-bold text-sm mb-1">{i + 1}. {c.critere}</h3>
                    <p className="text-xs text-charcoal-light leading-relaxed">{c.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Erreurs à éviter */}
            <section>
              <h2 className="text-2xl font-extrabold mb-4">Les 3 erreurs à éviter</h2>
              <div className="space-y-3">
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">❌ Acheter des lampes sans indice IP affiché</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">
                    Une lampe non certifiée IP44 en extérieur grille dès la première pluie oblique. Exigez IP44 minimum, toujours indiqué clairement sur la fiche produit.
                  </p>
                </div>
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">❌ Choisir du blanc froid pour l&apos;ambiance</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">
                    Le blanc froid (6000K+) donne un aspect &laquo; hôpital &raquo; très désagréable pour un balcon. Privilégiez le blanc chaud (2700-3000K) ou neutre (4000K) pour une ambiance agréable.
                  </p>
                </div>
                <div className="card border-l-4 border-l-amber bg-amber-pale/10">
                  <h3 className="font-bold text-sm mb-1 text-amber-dark">❌ Croire que &quot;plus de lumens = mieux&quot;</h3>
                  <p className="text-xs text-charcoal-light leading-relaxed">
                    Un projecteur 1000 lumens sur un balcon de 4 m², c&apos;est éblouissant pour vous et dérangeant pour les voisins. Calibrez : 80-200 lumens pour l&apos;ambiance, 300-500 lumens pour l&apos;éclairage fonctionnel.
                  </p>
                </div>
              </div>
            </section>

            <div className="card-lg bg-gradient-to-br from-green-pale via-white to-amber-pale/30 border-green/10 text-center">
              <p className="font-semibold text-lg mb-2">Au-delà des lampes, pensez au kit solaire</p>
              <p className="text-sm text-charcoal-light mb-4">
                Une lampe solaire produit quelques wattheures par jour. Un kit solaire plug-and-play de balcon, lui, réduit la facture d&apos;électricité : le calculateur estime ce qu&apos;il produirait chez vous.
              </p>
              <Link href="/calculateur" className="btn-primary inline-flex">
                Calculer mon potentiel →
              </Link>
            </div>

            <AffiliateCTA
              productName="OUILA projecteur solaire 185 LED"
              merchantName="Amazon"
              affiliateUrl={amz('B09TP1GD93')}
              label="Voir le projecteur solaire OUILA sur Amazon"
              variant="box"
              position="footer-box"
            />

            <section className="mb-10">
              <h2 className="text-2xl font-extrabold mb-4">Articles liés</h2>
              <div className="space-y-3">
                <Link href="/accessoires" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Accessoires pour le balcon solaire</h3>
                  <p className="text-xs text-charcoal-light mt-1">Les équipements pour optimiser votre installation solaire</p>
                </Link>
                <Link href="/blog/mini-kits-solaires-amazon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Mini kits solaires Amazon &lt; 300 €</h3>
                  <p className="text-xs text-charcoal-light mt-1">Nos 5 sélections pour tester le solaire à petit budget</p>
                </Link>
                <Link href="/blog/batteries-portables-solaires-comparatif" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Batteries portables solaires : comparatif 2026</h3>
                  <p className="text-xs text-charcoal-light mt-1">EcoFlow, Bluetti, Jackery : 6 modèles pour backup et nomade</p>
                </Link>
                <Link href="/blog/guirlande-solaire-balcon" className="card block hover:shadow-brand-lg transition-all group border-l-4 border-l-green">
                  <h3 className="font-bold text-sm group-hover:text-green transition-colors">Guirlande solaire de balcon : 8 modèles pour l&apos;hiver</h3>
                  <p className="text-xs text-charcoal-light mt-1">Guinguette, Noël, recharge USB : ce que devient l&apos;autonomie en décembre</p>
                </Link>
              </div>
            </section>

            <NewsletterBanner />

            <section>
              <h2 className="text-2xl font-extrabold mb-6">Questions fréquentes</h2>
              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <details key={i} className="card group" open={i === 0}>
                    <summary className="font-semibold text-sm cursor-pointer list-none flex items-center justify-between">
                      {faq.question}
                      <span className="text-stone group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="text-sm text-charcoal-light mt-3 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10 pt-8 border-t border-border-light">
              <p className="text-xs text-stone leading-relaxed">
                <strong>Note :</strong> sélection refaite le 3 décembre 2026 : chaque modèle a une fiche Amazon.fr vérifiée ce jour-là (disponibilité, prix, note et nombre d&apos;avis). Les prix varient selon les promotions. Capacités, lumens et autonomies sont ceux annoncés par les vendeurs. Modèles analysés sur fiches techniques et avis clients, non testés physiquement. Liens Amazon affiliés : nous touchons une commission sans surcoût pour vous.{' '}
                <Link href="/a-propos" className="text-green hover:underline">En savoir plus sur notre méthode</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
