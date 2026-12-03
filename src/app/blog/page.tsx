import Link from 'next/link';
import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';
import { SchemaCollectionPage } from '@/components/SchemaMarkup';

export const metadata: Metadata = withCanonicalOg({
  title: 'Blog solaire de balcon : analyses, données et conseils',
  description: 'Rentabilité réelle, production hivernale, prix de l\'électricité, autoconsommation : nos analyses chiffrées et indépendantes du solaire de balcon.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/blog',
  },
});

const articles = [
  { slug: 'arrosage-automatique-solaire-balcon', title: 'Arrosage automatique solaire pour balcon\u00a0: 6 kits analys\u00e9s', excerpt: 'Arroser ses jardini\u00e8res sans robinet ni prise\u00a0: r\u00e9servoir, hauteur de pompage, anti-siphon, hiver. Gardena AquaBloom, RainPoint, Beday, KINEVI.', badge: 'Nouveau', date: '3 d\u00e9cembre 2026', readTime: '9 min' },
  { slug: 'fontaine-solaire-balcon', title: 'Fontaine solaire pour balcon\u00a0: 5 mod\u00e8les analys\u00e9s', excerpt: 'Pompe avec ou sans batterie, poids de l\u2019eau, \u00e9claboussures, hiver\u00a0: de la pompe \u00e0 20\u00a0\u20ac \u00e0 la cascade pr\u00eate \u00e0 poser.', badge: 'Nouveau', date: '3 d\u00e9cembre 2026', readTime: '8 min' },
  { slug: 'black-friday-kit-solaire-2026', title: 'Black Friday 2026\u00a0: kits solaires et batteries, les vraies bonnes affaires', excerpt: 'Prix du jour de 15 kits, batteries, stations et accessoires compar\u00e9s \u00e0 leur prix des 3 derniers mois (sources dat\u00e9es). Vraies baisses, prix barr\u00e9s \u00e0 d\u00e9crypter et rentabilit\u00e9 via pricing.ts.', badge: 'Black Friday', date: '18 novembre 2026', readTime: '10 min' },
  { slug: 'degradation-panneau-solaire-25-ans', title: 'D\u00e9gradation d\u2019un panneau solaire\u00a0: que reste-t-il apr\u00e8s 10, 20, 25 ans\u00a0?', excerpt: 'Taux de d\u00e9gradation par technologie (PERC, TOPCon, back-contact), garanties constructeur \u00e0 25-30 ans et impact chiffr\u00e9 sur la rentabilit\u00e9 via pricing.ts.', badge: 'Durabilit\u00e9', date: '23 octobre 2026', readTime: '9 min' },
  { slug: 'panneau-solaire-balcon-voiture-electrique', title: 'Kit solaire balcon et voiture \u00e9lectrique\u00a0: peut-on recharger\u00a0?', excerpt: 'Un kit de 300 \u00e0 1\u00a0600\u00a0W ne peut pas alimenter une wallbox (7,4\u00a0kW minimum). Ce qu\u2019il change vraiment sur la facture, avec les chiffres via pricing.ts.', badge: 'Octobre 2026', date: '2 octobre 2026', readTime: '8 min' },
  { slug: 'prise-exterieure-etanche-kit-solaire', title: 'Prise ext\u00e9rieure \u00e9tanche et rallonge pour kit solaire balcon (IP44, IP66)', excerpt: 'IP44, IP66, disjoncteur diff\u00e9rentiel 30\u00a0mA, c\u00e2ble H07RN-F\u00a0: les r\u00e8gles de s\u00e9curit\u00e9 et 5 produits Amazon analys\u00e9s pour brancher son kit dehors.', badge: 'S\u00e9curit\u00e9 \u00e9lectrique', date: '29 septembre 2026', readTime: '10 min' },
  { slug: 'guirlande-solaire-balcon', title: 'Guirlande solaire balcon\u00a0: 8 mod\u00e8les qui tiennent l\u2019hiver (s\u00e9lection 2026)', excerpt: 'Guinguette, fil de cuivre, No\u00ebl\u00a0: ce que devient l\u2019autonomie d\u2019une guirlande solaire en d\u00e9cembre (PVGIS), les crit\u00e8res qui comptent (USB, mAh, IP65) et 8 mod\u00e8les s\u00e9lectionn\u00e9s.', badge: 'S\u00e9lection 2026', date: '27 septembre 2026', readTime: '11 min' },
  { slug: 'support-fixation-panneau-solaire-balcon', title: 'Support et fixation panneau solaire balcon\u00a0: quel syst\u00e8me choisir (s\u00e9lection 2026)', excerpt: 'Crochets de garde-corps, support inclinable ou pose au sol\u00a0: 6 supports Amazon analys\u00e9s selon votre garde-corps, l\u2019impact r\u00e9el de l\u2019inclinaison (-30\u00a0% en vertical) et la s\u00e9curit\u00e9 au vent.', badge: 'S\u00e9lection 2026', date: '27 septembre 2026', readTime: '12 min' },
  { slug: 'wattmetre-prise-mesurer-consommation', title: 'Wattm\u00e8tre prise\u00a0: mesurer son talon avant d\u2019acheter un kit solaire', excerpt: 'Le chiffre \u00e0 conna\u00eetre avant de choisir la puissance d\u2019un kit\u00a0: votre talon de jour. M\u00e9thode sur 24\u00a0h, pi\u00e8ges de pr\u00e9cision sous 5\u00a0W, s\u00e9lection de wattm\u00e8tres et alternative Linky.', badge: 'Avant d\u2019acheter', date: '27 septembre 2026', readTime: '9 min' },
  { slug: 'multi-panneaux-serie-parallele', title: 'Multi-panneaux solaires balcon\u00a0: s\u00e9rie ou parall\u00e8le\u00a0? C\u00e2blage et disjoncteur', excerpt: 'S\u00e9rie interdit, parall\u00e8le DC ou AC, micro-onduleur double-MPPT, c\u00e2bles MC4, disjoncteur 16A\u00a0: le guide pratique du c\u00e2blage multi-panneaux pour balcon.', badge: 'C\u00e2blage & technique', date: '25 septembre 2026', readTime: '10 min' },
  { slug: 'panneau-solaire-location-meublee-airbnb', title: 'Kit solaire balcon en location meubl\u00e9e et Airbnb\u00a0: ce que la loi autorise', excerpt: 'Locataire, propri\u00e9taire-h\u00f4te Airbnb, sous-location\u00a0: autorisations r\u00e9elles, CACSI, ROI chiffr\u00e9 et avantage fiscal LMNP.', badge: 'C\u00e2blage & technique', date: '22 septembre 2026', readTime: '9 min' },
  { slug: 'facture-edf-kit-solaire', title: 'Comment lire sa facture EDF avec un kit solaire balcon', excerpt: 'EDF ne mentionne pas votre kit sur la facture \u2014 voici ce qui change vraiment, comment mesurer vos \u00e9conomies r\u00e9elles et ce que lit (ou non) votre Linky.', badge: 'Guide pratique', date: '25 ao\u00fbt 2026', readTime: '8 min' },
  { slug: 'linky-panneau-solaire-injection', title: 'Linky et panneau solaire\u00a0: injection, index, surplus (2026)', excerpt: 'Que voit vraiment le Linky\u00a0? Index injection vs soutirage, mythe du compteur \u00e0 l\u2019envers, surplus gratuit EDF\u00a0: tout expliqu\u00e9 clairement.', badge: 'R\u00e9glementation', date: '24 juillet 2026', readTime: '9 min' },
  { slug: 'production-solaire-ete-vs-hiver', title: 'Panneau solaire balcon\u00a0: production \u00e9t\u00e9 vs hiver (donn\u00e9es r\u00e9elles)', excerpt: 'Courbes mensuelles PVGIS pour 5 villes. Le paradoxe chaleur estivale\u00a0: pourquoi mai/juin est souvent plus efficace que juillet.', badge: 'Donn\u00e9es r\u00e9elles', date: '14 juillet 2026', readTime: '9 min' },
  { slug: 'combien-panneaux-solaires-balcon', title: 'Combien de panneaux solaires sur un balcon ? R\u00e8gles et limites', excerpt: 'Pas de plafond l\u00e9gal en France : place, poids, circuit (rep\u00e8re 900 W), talon de consommation et d\u00e9marches fixent le vrai nombre de panneaux.', badge: 'R\u00e9glementation', date: '26 juin 2026', readTime: '9 min' },
  { slug: 'micro-onduleur-solaire-fonctionnement', title: 'Micro-onduleur solaire : r\u00f4le, choix, puissance (2026)', excerpt: 'R\u00f4le, puissance et compatibilit\u00e9 avec vos panneaux, hors r\u00e9seau, normes et pannes. 7 mod\u00e8les (Hoymiles, APsystems, Enphase, Deye, EcoFlow).', badge: 'Guide technique', date: '6 juin 2026', readTime: '14 min' },
  { slug: 'entretien-nettoyage-panneau-solaire-balcon', title: 'Entretien et nettoyage d\u2019un panneau solaire de balcon', excerpt: 'Fr\u00e9quence, produits, erreurs \u00e0 \u00e9viter, impact sur la production. Guide pratique avec checklist saisonni\u00e8re.', badge: 'Guide pratique', date: '4 juin 2026', readTime: '9 min' },
  { slug: 'bilan-6-mois-kit-solaire', title: 'Bilan sur 6 mois : ce que produit vraiment un kit solaire balcon', excerpt: 'Production mois par mois simulée (PVGIS, Lyon sud), économies selon la saison de départ et retours d’utilisateurs publiés.', badge: 'Simulation', date: '27 mai 2026', readTime: '9 min' },
  { slug: 'prises-connectees-suivi-solaire', title: 'Meilleures prises connect\u00e9es pour suivi solaire 2026', excerpt: 'Tapo P110, Shelly Plug PM Gen3, Meross : comparatif des prises pour mesurer la production de votre kit solaire.', badge: 'S\u00e9lection 2026', date: '20 mai 2026', readTime: '8 min' },
  { slug: 'talon-consommation-solaire', title: 'Talon de consommation : comment le calculer et l\'effacer avec le solaire', excerpt: 'Le bruit de fond \u00e9lectrique de votre foyer co\u00fbte 300-900 \u20ac/an. Voici comment le mesurer et le couvrir avec un kit solaire.', badge: 'Comprendre', date: '10 mai 2026', readTime: '10 min' },
  { slug: 'lampes-solaires-balcon-2026', title: 'Lampes solaires balcon : 9 mod\u00e8les s\u00e9lectionn\u00e9s (2026)', excerpt: 'Appliques, projecteurs, lanternes, lampes de table : 9 mod\u00e8les Amazon v\u00e9rifi\u00e9s en d\u00e9cembre 2026.', badge: 'S\u00e9lection 2026', date: '22 avril 2026', readTime: '10 min' },
  { slug: 'batteries-portables-solaires-comparatif', title: 'Batteries portables solaires 2026 : EcoFlow, Bluetti, Jackery compar\u00e9s', excerpt: '6 mod\u00e8les compar\u00e9s en d\u00e9tail : capacit\u00e9, puissance, usages r\u00e9els.', badge: 'Comparatif 2026', date: '21 avril 2026', readTime: '10 min' },
  { slug: 'mini-kits-solaires-amazon', title: 'Mini kits solaires Amazon < 300 euros : notre s\u00e9lection 2026', excerpt: 'Analyse honn\u00eate des mini kits disponibles sur Amazon : pi\u00e8ges \u00e0 \u00e9viter et 5 mod\u00e8les qui valent le coup.', badge: 'S\u00e9lection Amazon', date: '20 avril 2026', readTime: '9 min' },
  { slug: 'kit-solaire-plug-and-play-arnaque', title: 'Kit solaire plug-and-play : arnaque ou bon investissement ?', excerpt: 'Analyse honn\u00eate du march\u00e9 en 2026 : vraies arnaques, id\u00e9es re\u00e7ues, ROI r\u00e9el.', badge: 'Analyse', date: '19 avril 2026', readTime: '10 min' },
  { slug: 'combien-rapporte-panneau-solaire-balcon', title: 'Combien rapporte un panneau solaire de balcon ? Calcul r\u00e9el', excerpt: 'Chiffres r\u00e9els de production et d\'\u00e9conomies pour 7 villes fran\u00e7aises.', badge: 'Analyse chiffr\u00e9e', date: '21 mars 2026', readTime: '10 min' },
];

export default function BlogIndexPage() {
  return (
    <section className="section-padding">
      <SchemaCollectionPage name="Blog solaire de balcon" url="https://monbalconsolaire.fr/blog" dateModified="2026-12-01" />
      <div className="container-brand max-w-4xl">
        <div className="badge-amber mb-4 inline-block">Blog</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Blog MonBalconSolaire</h1>
        <p className="text-charcoal-light text-lg mb-10 max-w-2xl">Analyses, donnees et conseils sur le solaire de balcon en France.</p>
        <div className="space-y-6">
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="card-lg block hover:shadow-brand-lg transition-shadow duration-300 group">
              <div className="badge-amber mb-3">{a.badge}</div>
              <h2 className="font-bold text-xl group-hover:text-green transition-colors mb-2">{a.title}</h2>
              <p className="text-sm text-charcoal-light mb-3">{a.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-stone"><span>{a.date}</span><span>&middot;</span><span>{a.readTime} de lecture</span></div>
              <span className="text-green font-semibold text-sm mt-4 inline-block">Lire l&apos;article &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
