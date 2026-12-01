import { SchemaArticle } from '@/components/SchemaMarkup';

// Schéma Article de la page (Ahrefs : « Article page missing Article schema », 01/12/2026).
// Dates : création et dernière modification de page.tsx dans git.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaArticle
        title={'Comment ça marche : le solaire de balcon expliqué simplement'}
        description={'Branchez, produisez, économisez : le fonctionnement d\'un kit solaire plug-and-play expliqué en 3 étapes, sans jargon.'}
        url="https://monbalconsolaire.fr/comment-ca-marche"
        datePublished="2026-04-15"
        dateModified="2026-11-23"
      />
      {children}
    </>
  );
}
