import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';
import { SchemaArticle } from '@/components/SchemaMarkup';

export const metadata: Metadata = withCanonicalOg({
  title: 'Tout savoir sur le solaire de balcon : guides et analyses',
  description: 'Guides pratiques, analyses chiffr\u00e9es, r\u00e9glementation. Toutes les r\u00e9ponses avant d\u2019investir dans un kit solaire plug-and-play pour balcon.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/tout-savoir',
  },
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaArticle
        title={'Tout savoir sur le solaire de balcon : guides et analyses'}
        description={'Guides pratiques, analyses chiffr\u00e9es, r\u00e9glementation. Toutes les r\u00e9ponses avant d\u2019investir dans un kit solaire plug-and-play pour balcon.'}
        url="https://monbalconsolaire.fr/tout-savoir"
        datePublished="2026-04-15"
        dateModified="2026-11-23"
      />
      {children}
    </>
  );
}
