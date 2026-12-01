import type { Metadata } from 'next';
import { withCanonicalOg } from '@/lib/metadata';

export const metadata: Metadata = withCanonicalOg({
  title: 'Mentions légales',
  description: 'Mentions légales de MonBalconSolaire, site indépendant édité par Beeleven SASU (Paris) : éditeur, hébergement, affiliation, propriété intellectuelle et contact.',
  alternates: {
    canonical: 'https://monbalconsolaire.fr/mentions-legales',
  },
});

export default function MentionsLegalesPage() {
  return (
    <section className="section-padding">
      <div className="container-brand max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight mb-8">Mentions légales</h1>

        <div className="space-y-8 text-charcoal-light leading-relaxed">
          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Éditeur du site</h2>
            <p>Le site MonBalconSolaire (monbalconsolaire.fr) est édité par :</p>
            <div className="card mt-3">
              <p><strong>Raison sociale :</strong> Beeleven SASU</p>
              <p><strong>Forme juridique :</strong> Soci&eacute;t&eacute; par actions simplifi&eacute;e (associ&eacute; unique)</p>
              <p><strong>Si&egrave;ge social :</strong> 7 rue Curial, 75019 Paris</p>
              <p><strong>RCS :</strong> Paris 102 307 345</p>
              <p><strong>Capital social :</strong> 1 000 &euro;</p>
              <p><strong>N&deg; TVA intracommunautaire :</strong> FR75 102 307 345</p>
              <p><strong>Directeur de la publication :</strong> Guillaume Bourdon</p>
              <p><strong>Contact :</strong> contact@monbalconsolaire.fr</p>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Hébergement</h2>
            <p>Le site est hébergé par :</p>
            <div className="card mt-3">
              <p><strong>Vercel Inc.</strong></p>
              <p>440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</p>
              <p>Site web : vercel.com</p>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Propriété intellectuelle</h2>
            <p>
              L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, mise en page) est la propriété exclusive de Beeleven SASU, sauf mention contraire explicite. Toute reproduction, représentation, modification ou exploitation de tout ou partie du site sans autorisation écrite préalable est interdite.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Liens d&apos;affiliation</h2>
            <p>
              MonBalconSolaire est financ&eacute; par l&apos;affiliation. Les programmes utilis&eacute;s &agrave; ce jour, avec des liens de suivi r&eacute;ellement pr&eacute;sents sur le site, sont&nbsp;:
            </p>
            <ul className="list-none space-y-2 mt-3 pl-0">
              <li className="flex items-start gap-2"><span className="text-green font-bold mt-0.5">&rarr;</span><span><strong>Amazon Partenaires</strong> (Amazon.fr)&nbsp;: en tant que Partenaire Amazon, nous r&eacute;alisons un b&eacute;n&eacute;fice sur les achats remplissant les conditions requises.</span></li>
              <li className="flex items-start gap-2"><span className="text-green font-bold mt-0.5">&rarr;</span><span><strong>Awin</strong>, pour les marques Zendure, EcoFlow, ALLPOWERS et Bluetti, et pour le site ManoMano.</span></li>
            </ul>
            <p className="mt-3">
              Les liens vers les autres marques (Sunology, Beem, Sunethic, Jackery, DualSun&hellip;) sont des liens simples, sans r&eacute;mun&eacute;ration &agrave; ce jour. Si un nouveau programme est ajout&eacute;, cette liste est mise &agrave; jour.
            </p>
            <p className="mt-2">
              Une commission peut nous &ecirc;tre vers&eacute;e si vous achetez apr&egrave;s avoir cliqu&eacute; sur un lien affili&eacute;. Elle ne change pas le prix que vous payez. Les notes et classements ne d&eacute;pendent pas de la commission&nbsp;: les kits sont analys&eacute;s sur leur documentation, leurs prix et les retours publics d&apos;utilisateurs, sans test physique.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Données personnelles</h2>
            <p>
              Pour en savoir plus sur la collecte et le traitement de vos données personnelles, veuillez consulter notre <a href="/politique-confidentialite" className="text-green hover:underline">politique de confidentialité</a>.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Limitation de responsabilité</h2>
            <p>
              Les informations fournies sur ce site le sont à titre indicatif. MonBalconSolaire s'efforce de fournir des données exactes et à jour, mais ne peut garantir l'exhaustivité ou l'exactitude de toutes les informations publiées. Les estimations du calculateur de rentabilité sont basées sur des données moyennes et peuvent varier selon les conditions réelles d'installation (ombrage, inclinaison, météo locale).
            </p>
            <p className="mt-2">
              MonBalconSolaire ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation des informations ou outils proposés sur le site. L'utilisateur est seul responsable de ses décisions d'achat.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-xl text-charcoal mb-3">Droit applicable</h2>
            <p>
              Le présent site est soumis au droit français. En cas de litige, les tribunaux de Paris seront seuls compétents.
            </p>
          </div>

          <p className="text-sm text-stone pt-4">Dernière mise à jour : 20 novembre 2026</p>
        </div>
      </div>
    </section>
  );
}
