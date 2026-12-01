import { SchemaArticle } from '@/components/SchemaMarkup';
import Link from 'next/link';
import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';

export const metadata: Metadata = withCanonicalOg({
  title: 'Comparatifs kits solaires balcon 2026 : Sunology, Beem…',
  description: 'Comparatifs indépendants des kits solaires plug-and-play pour balcon en 2026. Prix, puissance, rentabilité : trouvez le kit adapté à votre situation.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/comparatif',
  },
});

const articles = [
  { slug: 'kit-solaire-leroy-merlin-ikea-vs-specialiste', title: 'Kit solaire Leroy Merlin ou IKEA : que choisir en 2026 ?', excerpt: 'IKEA ne vend pas de kit solaire balcon en France. Leroy Merlin, oui : une marketplace à comparer aux marques spécialisées. Prix, ROI, SAV.', badge: 'Nouveau', date: '27 novembre 2026', readTime: '9 min' },
  { slug: 'kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go', title: 'Kit solaire pas cher 2026 : Beem vs Sunethic vs Sunology GO', excerpt: 'Beem Kit 300W (199 €, rupture), Sunethic F500 (690 €) et Sunology GO (349 €) comparés : prix au watt, ROI, et lequel acheter vraiment aujourd\'hui.', badge: 'Nouveau', date: '20 novembre 2026', readTime: '9 min' },
  { slug: 'apsystems-ez1-vs-hoymiles-hms-800w', title: 'APsystems EZ1-M vs Hoymiles HMS-800W-2T : le duel', excerpt: 'Les deux micro-onduleurs les plus vendus pour un kit DIY balcon s\'affrontent : prix, rendement, WiFi/Bluetooth, garantie. Lequel choisir ?', badge: 'Micro-onduleurs', date: '13 novembre 2026', readTime: '9 min' },
  { slug: 'application-suivi-production-solaire', title: 'Applis de suivi solaire : Beem vs Sunology vs EcoFlow vs Zendure vs Shelly', excerpt: 'Suivi de production ou pilotage de batterie ? Comparatif des 5 apps les plus utilisées pour un kit solaire de balcon, avec leurs points faibles réels.', badge: 'Applications', date: '30 octobre 2026', readTime: '9 min' },
  { slug: 'meilleur-micro-onduleur-2026', title: 'Meilleur micro-onduleur solaire 2026 : Hoymiles, APsystems, Enphase, Deye', excerpt: 'Comparatif des 5 micro-onduleurs les plus vendus pour un kit DIY : prix, MPPT, monitoring, garantie. Lequel choisir selon votre budget et vos panneaux.', badge: 'Micro-onduleurs', date: '16 octobre 2026', readTime: '11 min' },
  { slug: 'kit-solaire-balcon-vs-toiture', title: 'Kit solaire balcon vs toiture : quelle différence de rentabilité ?', excerpt: 'Plug-and-play contre installation en toiture : puissance, prix, rentabilité, démarches. Quand choisir quoi.', badge: 'DIY vs toiture', date: '14 août 2026', readTime: '10 min' },
  { slug: 'sunology-play2-vs-beem-on-500w', title: 'Sunology PLAY (ex-PLAY 2) vs Beem On 500 Wc : le match 2026', excerpt: 'PLAY 515 W (ex-PLAY 2, 599 €) contre Beem On 500 Wc (429 €, en précommande) : comparatif sur 12 critères. Prix, ROI, installation, garantie. Quel kit choisir ?', badge: 'Match 2026', date: '28 juillet 2026', readTime: '10 min' },
  { slug: 'meilleur-kit-solaire-2026', title: 'Meilleur kit solaire plug and play 2026 : comparatif complet', excerpt: 'Sunology PLAY, Beem On, Beem Kit, Sunethic F500, Sunology GO : tableau comparatif détaillé, points forts/faibles, verdict par profil. Mis à jour octobre 2026.', badge: 'Article phare', date: '30 mars 2026', readTime: '12 min' },
  { slug: 'sunology-vs-beem', title: 'Sunology vs Beem : quel kit solaire choisir en 2026 ?', excerpt: 'Les deux leaders français du solaire plug-and-play s\'affrontent. Comparaison point par point : prix, puissance, installation, app.', badge: 'Match direct', date: '30 mars 2026', readTime: '10 min' },
  { slug: 'kit-solaire-petit-budget', title: 'Meilleur kit solaire petit budget : moins de 400€', excerpt: 'Sunology GO, Beem On 500 Wc, kits Amazon (Beem Kit en rupture) : quelles sont les meilleures options pour débuter dans le solaire sans se ruiner ?', badge: 'Petit budget', date: '30 mars 2026', readTime: '8 min' },
  { slug: 'kit-solaire-batterie-2026', title: 'Kit solaire avec batterie 2026 : comparatif stockage', excerpt: 'Sunology PLAY MAX, Zendure, Jackery, Bluetti, EcoFlow STREAM : faut-il une batterie ? Comparatif et calcul honnête.', badge: 'Stockage', date: '30 mars 2026', readTime: '10 min' },
  { slug: '300w-vs-400w-vs-500w-puissance', title: '300W vs 400W vs 500W : quelle puissance choisir ?', excerpt: 'Comparatif des 3 puissances les plus vendues : prix au Wc, production réelle, profil adapté à chaque gamme.', badge: 'Puissance', date: '18 avril 2026', readTime: '8 min' },
  { slug: 'zendure-vs-sunology-vs-beem', title: 'Zendure vs Sunology vs Beem : le match 2026', excerpt: 'Stockage à prix cassé vs simplicité absolue vs flexibilité : comparatif complet des 3 approches du solaire de balcon.', badge: 'Match 2026', date: '9 mai 2026', readTime: '12 min' },
  { slug: 'meilleur-kit-solaire-terrasse-2026', title: 'Meilleur kit solaire pour terrasse 2026', excerpt: 'Plus d\'espace, pose au sol, multi-panneaux : les meilleurs setups solaires pour terrasse selon votre budget.', badge: 'Terrasse', date: '13 mai 2026', readTime: '10 min' },
  { slug: 'meilleure-batterie-solaire-balcon-2026', title: 'Meilleure batterie solaire balcon 2026 : comparatif', excerpt: 'Zendure SolarFlow 800 Pro 2 (599 €), Jackery SolarVault 3 Pro (719 €), Bluetti Balco 260 (729 €), EcoFlow STREAM Ultra (659 €) : prix/kWh, autonomie, verdict.', badge: 'Nouveau', date: '10 juillet 2026', readTime: '10 min' },
];

const comingSoon: { title: string; desc: string }[] = [];

export default function ComparatifIndexPage() {
  return (
    <section className="section-padding">
      <SchemaArticle
        title={'Comparatifs kits solaires balcon 2026 : Sunology, Beem…'}
        description={'Comparatifs indépendants des kits solaires plug-and-play pour balcon en 2026. Prix, puissance, rentabilité : trouvez le kit adapté à votre situation.'}
        url="https://monbalconsolaire.fr/comparatif"
        datePublished="2026-03-30"
        dateModified="2026-11-27"
      />
      <div className="container-brand max-w-4xl">
        <div className="badge-green mb-4 inline-block">Comparatifs</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Comparatifs de kits solaires</h1>
        <p className="text-charcoal-light text-lg mb-10 max-w-2xl">Des comparatifs indépendants, sourcés et transparents pour vous aider à choisir le kit solaire adapté à votre balcon.</p>
        <div className="space-y-6 mb-12">
          {articles.map((a) => (
            <Link key={a.slug} href={`/comparatif/${a.slug}`} className="card-lg block hover:shadow-brand-lg transition-shadow duration-300 group">
              <div className="badge-green mb-3">{a.badge}</div>
              <h2 className="font-bold text-xl group-hover:text-green transition-colors mb-2">{a.title}</h2>
              <p className="text-sm text-charcoal-light mb-3">{a.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-stone"><span>{a.date}</span><span>&middot;</span><span>{a.readTime} de lecture</span></div>
              <span className="text-green font-semibold text-sm mt-4 inline-block">Lire le comparatif &rarr;</span>
            </Link>
          ))}
        </div>
        {comingSoon.length > 0 && (<><h2 className="font-bold text-xl mb-4 text-charcoal">Prochains comparatifs</h2>
        <div className="space-y-4">
          {comingSoon.map((c, i) => (
            <div key={i} className="card bg-cream/50"><h3 className="font-semibold text-sm">{c.title}</h3><p className="text-xs text-stone mt-1">{c.desc}</p><span className="text-xs text-amber-dark font-medium mt-2 inline-block">À venir prochainement</span></div>
          ))}
        </div></>)}
      </div>
    </section>
  );
}
