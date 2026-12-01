import { SchemaArticle } from '@/components/SchemaMarkup';
import Link from 'next/link';
import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';

export const metadata: Metadata = withCanonicalOg({
  title: 'Guides solaire de balcon : installation et réglementation',
  description: 'Guides pas à pas pour un kit solaire de balcon : réglementation 2026, locataires, copropriété, déclaration Enedis, orientation.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/guide',
  },
});

const articles = [
  {
    slug: 'achat-groupe-kit-solaire',
    title: 'Achat groupé de kits solaires : comment ça marche',
    excerpt: 'Qui organise, les étapes, ce qui est inclus, les prix constatés et la rentabilité, avec l’exemple de Kerwatt dans les Côtes-d’Armor.',
    badge: 'Nouveau',
    date: '27 octobre 2026',
    readTime: '7 min',
  },
  {
    slug: 'demenager-kit-solaire-balcon',
    title: 'Déménager avec son kit solaire balcon : CACSI, résiliation',
    excerpt: 'Démontage, transport, résiliation du contrat d’électricité et nouvelle déclaration CACSI à chaque changement d’adresse.',
    badge: 'Déménagement',
    date: '6 octobre 2026',
    readTime: '9 min',
  },
  {
    slug: 'checklist-avant-achat-kit-solaire',
    title: 'Premier kit solaire : la checklist complète avant d\'acheter',
    excerpt: '15 points à vérifier avant de commander : orientation, prise électrique, Linky, bail, copropriété, budget ROI, CACSI Enedis, assurance, certification CE.',
    badge: 'Checklist',
    date: '7 août 2026',
    readTime: '12 min',
  },
  {
    slug: 'erreurs-production-solaire-ete',
    title: 'Kit solaire balcon en été : 5 erreurs qui tuent votre production',
    excerpt: "Ventilation panneau, ombre saisonnière, surchauffe onduleur, nettoyage, mauvais angle : les 5 erreurs qui coûtent jusqu'à 35 % de production en juillet-août.",
    badge: 'Été 2026',
    date: '21 juillet 2026',
    readTime: '10 min',
  },
  {
    slug: 'batterie-solaire-balcon-guide',
    title: 'Batterie solaire balcon : comment choisir la bonne capacité',
    excerpt: 'Seuils 700 Wh, 2 kWh, 5 kWh, rentabilité réelle et comparatif des solutions disponibles. Le guide pour ne pas se tromper.',
    badge: 'Été 2026',
    date: '3 juillet 2026',
    readTime: '12 min',
  },
  {
    slug: 'panneau-solaire-assurance-balcon',
    title: 'Panneau solaire balcon : que couvre votre assurance ?',
    excerpt: 'Gr\u00eale, vol, chute, responsabilit\u00e9 civile. Ce qu\u2019il faut d\u00e9clarer et ce qui est garanti.',
    badge: 'Assurance',
    date: '3 juin 2026',
    readTime: '8 min',
  },
  {
    slug: 'optimiser-autoconsommation-solaire',
    title: 'Autoconsommation solaire : comment \u00e7a marche et comment l\u2019optimiser',
    excerpt: 'Le principe (talon, surplus, CACSI), puis 8 astuces class\u00e9es par impact pour passer de 40 % \u00e0 85 % d\u2019autoconsommation.',
    badge: 'Optimisation',
    date: '25 mai 2026',
    readTime: '14 min',
  },
  {
    slug: 'declaration-cacsi-enedis-panneau-solaire',
    title: 'D\u00e9claration CACSI Enedis : le guide pas \u00e0 pas',
    excerpt: 'La proc\u00e9dure compl\u00e8te pour d\u00e9clarer votre kit \u00e0 Enedis. Avec mod\u00e8les de lettres pr\u00eats \u00e0 copier.',
    badge: 'D\u00e9marches Enedis',
    date: '23 avril 2026',
    readTime: '12 min',
  },
  {
    slug: 'panneau-solaire-copropriete',
    title: 'Panneau solaire en copropri\u00e9t\u00e9 : balcon, vote AG et mod\u00e8le',
    excerpt: 'Sol, garde-corps ou toiture : quand l\'AG doit voter (art. 24 k, 25 b), mod\u00e8le de r\u00e9solution, recours en cas de refus.',
    badge: 'Copropri\u00e9t\u00e9',
    date: '17 avril 2026',
    readTime: '8 min',
  },
  {
    slug: 'reglementation-panneau-solaire-balcon-2026',
    title: 'Panneau solaire balcon 2026 : faut-il le d\u00e9clarer ?',
    excerpt: 'Norme NF C 15-100, CACSI Enedis, copropri\u00e9t\u00e9, rep\u00e8re 900 W : tout ce que dit la loi.',
    badge: 'Mis \u00e0 jour',
    date: '14 avril 2026',
    readTime: '9 min',
  },
  {
    slug: 'orientation-panneau-solaire-balcon',
    title: 'Quelle orientation pour un panneau solaire de balcon ?',
    excerpt: 'Sud, sud-est, ouest, nord : l\'impact r\u00e9el de l\'orientation sur votre production.',
    badge: 'Orientation',
    date: '29 mars 2026',
    readTime: '8 min',
  },
  {
    slug: 'installer-kit-solaire-balcon',
    title: 'Installer un kit solaire balcon : \u00e9tapes, fixation, prise',
    excerpt: 'Check-list, 8 \u00e9tapes, fixation selon le garde-corps, branchement s\u00e9curis\u00e9, d\u00e9claration Enedis et erreurs \u00e0 \u00e9viter.',
    badge: 'Installation',
    date: '28 mars 2026',
    readTime: '8 min',
  },
  {
    slug: 'panneau-solaire-balcon-locataire',
    title: 'Panneau solaire balcon locataire : droits, r\u00e8gles et astuces',
    excerpt: 'Vos droits en tant que locataire, r\u00e9glementation copropri\u00e9t\u00e9, kits adapt\u00e9s.',
    badge: 'Locataires',
    date: '20 mars 2026',
    readTime: '8 min',
  },
  {
    slug: 'panneau-solaire-balcon-debutant',
    title: 'Panneau solaire balcon : le guide complet pour d\u00e9butants',
    excerpt: 'Fonctionnement, prix, rentabilit\u00e9 par ville, r\u00e9glementation, erreurs \u00e0 \u00e9viter.',
    badge: 'Guide essentiel',
    date: '18 mars 2026',
    readTime: '15 min',
  },
];

export default function GuideIndexPage() {
  return (
    <section className="section-padding">
      <SchemaArticle
        title={'Guides solaire de balcon : installation et réglementation'}
        description={'Guides pas à pas pour un kit solaire de balcon : réglementation 2026, locataires, copropriété, déclaration Enedis, orientation.'}
        url="https://monbalconsolaire.fr/guide"
        datePublished="2026-03-30"
        dateModified="2026-11-23"
      />
      <div className="container-brand max-w-4xl">
        <div className="badge-green mb-4 inline-block">Guides pratiques</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Guides du solaire de balcon</h1>
        <p className="text-charcoal-light text-lg mb-10 max-w-2xl">Tout ce qu&apos;il faut savoir pour installer un kit solaire sur votre balcon : réglementation, installation, droits des locataires, optimisation.</p>

        <div className="space-y-6 mb-12">
          {articles.map((a) => (
            <Link key={a.slug} href={`/guide/${a.slug}`} className="card-lg block hover:shadow-brand-lg transition-shadow duration-300 group">
              <div className="badge-green mb-3">{a.badge}</div>
              <h2 className="font-bold text-xl group-hover:text-green transition-colors mb-2">{a.title}</h2>
              <p className="text-sm text-charcoal-light mb-3">{a.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-stone">
                <span>{a.date}</span><span>&middot;</span><span>{a.readTime} de lecture</span>
              </div>
              <span className="text-green font-semibold text-sm mt-4 inline-block">Lire le guide &rarr;</span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
