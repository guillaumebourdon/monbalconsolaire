import { SchemaArticle } from '@/components/SchemaMarkup';

// Schéma Article de la page (Ahrefs : « Article page missing Article schema », 01/12/2026).
// Dates : création et dernière modification de page.tsx dans git.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaArticle
        title={'Méthodologie de calcul du ROI solaire : sources, hypothèses'}
        description={'Comment nous calculons le ROI d\'un kit solaire balcon : PVGIS, tarif réglementé, inflation 3,3 %/an, dégradation 0,5 %/an. Hypothèses publiques.'}
        url="https://monbalconsolaire.fr/methodologie"
        datePublished="2026-05-15"
        dateModified="2026-11-20"
      />
      {children}
    </>
  );
}
