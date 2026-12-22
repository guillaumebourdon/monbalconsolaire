# Calendrier éditorial v5 — MonBalconSolaire (octobre → décembre 2026)

> ## ⚠️ REMPLACÉ LE 01/12/2026 — lire d'abord CLAUDE.md, section « Stratégie éditoriale depuis le 01/12/2026 »
> Audit trafic du 01/12 (`AUDIT-TRAFIC-2026-12-01.md`) : le rythme de 3 contenus par semaine n'a rien rapporté. **La routine tourne désormais le mardi seulement, 1 contenu au maximum**, dans 3 formats : avis d'un produit sorti dans les 30 derniers jours, duel « X vs Y » non couvert, contenu de saison publié avant le pic — sinon mise à jour factuelle (prix/dispo). **Depuis le 22/12/2026 (demande de Guillaume) : 1 contenu utile chaque mardi, à prendre dans la section « Pipeline prioritaire (22/12/2026, données Search Console) » plus bas.** **Toutes les entrées datées ci-dessous à partir du 03/12 sont annulées.** Ne plus publier d'articles accessoires ni de blog généraliste ; ne plus faire de « MISE À JOUR SEO » de routine ; ne plus prolonger ce calendrier. Le Pipeline reste une liste d'idées, à filtrer avec ces règles.

> **Mardi 15/12 — routine : rien publié cette semaine.** Priorité 1 (nouveau produit) : Hoymiles HiBattery HB-1920-AC-SV (batterie de balcon) et Anker SOLIX Solarbank 3/4 Pro évalués (suite à la veille du 01/12) — écartés : la HiBattery a été dévoilée au salon Energaïa **2025** (il y a plus d'un an, déjà vendue chez des revendeurs FR comme 123elec/La Centrale Eco), donc hors fenêtre des 30 jours ; la gamme Anker SOLIX (Solarbank 3 E2700 Pro, 4 Pro) cible des installations de plusieurs kWh (jusqu'à 30 kWh, usage maison/jardin), pas clairement un kit plug-and-play balcon vendu en France, et une fiche Leroy Merlin la donne « plus disponible ». Priorité 2 (saison) : rien avant pic identifié dans les formats autorisés (idées cadeaux de Noël = article accessoires/blog généraliste, explicitement interdit à cette routine). Priorité 3 (duel X vs Y) : le seul candidat Pipeline encore non coché (Sunology GO vs Beem On 500W) est déjà largement couvert par `comparatif/sunology-vs-beem` (FAQ dédiée au GO, `dateModified` 01/12/2026) — pas un angle clairement non couvert. Priorité 4 (mise à jour factuelle) : `zendure.fr`, `sunology.eu`, `beemenergy.fr`, `sunethic.fr`, `dualsun.com`, `solarcoop.fr`, `leroymerlin.fr`, `amazon.fr` toujours inaccessibles depuis cet environnement (confirmé par `curl` et par `node scripts/check-affiliate-links.mjs`, 90 liens vérifiés, 0 cassé, même blocage réseau que la quasi-totalité des entrées depuis le 02/10) ; recherche web complémentaire sur Beem On 500W, la procédure de sauvegarde Beem Energy et le stock du Zendure SolarFlow 800 Plus : aucune information datée et fiable contredisant les valeurs déjà vérifiées dans `src/data/products.ts` (dernières vérifications des 01-02/12/2026, déjà rafraîchies par la routine du 08/12 pour les codes promo). Rien à publier cette semaine : aucun des 4 critères ne s'applique avec une source fiable et datée.

> **Mardi 22/12 — routine : rien publié cette semaine.** L'entrée datée « Bilan 2026 du solaire de balcon en France » prévue ce jour dans le calendrier est annulée (blog généraliste, explicitement interdit depuis le 01/12 ; toutes les entrées datées à partir du 03/12 sont annulées, voir l'avertissement en tête de fichier). Priorité 1 (nouveau produit, 6 recherches web sur Beem, Sunology, Zendure, Anker SOLIX, EcoFlow, Hoymiles, Bluetti, Jackery, APsystems, Sunethic, IKEA, Leroy Merlin) : aucun kit/batterie/micro-onduleur de balcon annoncé ou mis en vente en France dans les 30 derniers jours (22/11-22/12) avec une date source fiable — Anker SOLIX Solarbank 4 Pro (12/05/2026) et Bluetti Balco (12/05/2026) sont des lancements du printemps, largement hors fenêtre et déjà couverts/écartés lors de précédentes veilles. Priorité 2 (saison) : Noël est dans 3 jours, trop tard pour publier « avant le pic » ; les soldes d'hiver (début janvier) relèvent de la page codes-promo existante (mise à jour factuelle), pas d'un nouveau contenu, et un article dédié « soldes » serait un blog généraliste interdit. Priorité 3 (duel X vs Y) : tous les duels de marques en vente (Zendure/Sunology/Beem, Sunology vs Beem, APsystems EZ1 vs Hoymiles HMS-800W, Beem vs Sunethic vs Sunology GO) sont déjà couverts par les comparatifs existants ; aucun angle non couvert identifié. Priorité 4 (mise à jour factuelle) : sites officiels (zendure.fr, sunology.eu, beemenergy.fr, sunethic.fr, dualsun.com, solarcoop.fr, leroymerlin.fr, amazon.fr, ankersolix.com, bluetti.com, hoymiles.com) toujours inaccessibles depuis cet environnement (curl confirmé, même blocage réseau que depuis le 02/10) ; recherche web complémentaire : plusieurs revendeurs tiers (monkitsolaire.fr, Hello Watt, nov. 2026) évoquent un DualSun PREASY « renommé Flash & Go » à ~740 € pour un panneau bifacial 455 Wc (vs 420 Wc, 870-900 € sur devis actuellement sur la fiche `avis/dualsun-preasy`) — mais aucune source officielle DualSun ne confirme ce renommage (absent de dualsun.com dans les résultats de recherche, « FLASH » désigne par ailleurs une gamme de panneaux de toiture DualSun distincte, risque de confusion du revendeur) : **information non assez fiable pour être publiée** (règle « ne jamais inventer un prix/une spec »), signalée ici pour vérification manuelle par Guillaume directement sur dualsun.com/shop.dualsun.com. Rien à publier cette semaine : aucun des 4 critères ne s'applique avec une source fiable et datée.

> **Mardi 22/12 (deuxième passage, même jour) — nouvelle consigne appliquée : enrichi `comparatif/meilleur-kit-solaire-2026`.** Entre le passage du matin (ci-dessus, « rien publié ») et celui-ci, Guillaume a mis en place `docs/consigne-routine-publication.md` et le nouveau « Pipeline prioritaire » ci-dessous (données Search Console du 22/12) : relus en entier et appliqués pour la première fois. Niveau 1 (nouveau produit, 3 recherches web) : toujours aucun kit/batterie/micro-onduleur de balcon lancé en France dans les 30 derniers jours — cohérent avec le passage du matin. Niveau 2 (Pipeline prioritaire) : les 8 sujets ont tous une fenêtre dans le futur (29/12 au plus tôt pour le sujet 1, soldes) ; aucun n'est ouvert aujourd'hui et aucun n'est sans date — rien à prendre à ce niveau (ce n'est pas un blocage, juste le séquencement prévu par Guillaume). Niveau 3 : sans objet. Niveau 4 (duel X vs Y, ancien Pipeline) : Sunology GO vs Beem On 500W reste couvert par `comparatif/sunology-vs-beem` ; le duel Sunethic F500 vs Sunology PLAY (sujet 4 du nouveau Pipeline) n'a pas été anticipé, pour respecter sa fenêtre du 19/01. Niveau 5 (enrichissement, pages de secours position 5-15) : `comparatif/meilleur-kit-solaire-2026` a un fait changé par les relevés du jour, reportés dans `products.ts` (étape 1) : le Zendure SolarFlow 800 Pro 2 est désormais épuisé sur toutes ses variantes (fiche zendure.fr renvoyant vers le 2400 Pro, constaté le 22/12/2026) et le Sunology PLAY MAX est passé de 1 179 € à 699 € (sunology.eu, même jour) — sources : relevés datés dans la section Pipeline ci-dessous (sites marchands inaccessibles depuis cet environnement, `curl` confirmé). La page recommandait le 800 Pro 2 comme « en stock » avec un lien d'achat actif : section stockage réécrite (statut des trois batteries Zendure, nouveau prix repère du 2400 Pro ~400 €/kWh contre 312 €/kWh pour le 800 Pro 2 quand il était disponible, nouveau prix du PLAY MAX), lien d'achat remplacé par le SolarFlow 2400 Pro (nouvelle entrée `BUY.solarflow2400Pro` dans `src/lib/affiliate.ts`), `buyFor()` corrigé pour ne plus recommander le 800 Pro 2 en rupture — corrige du même coup le CTA tableau de 5 autres pages (`zendure-vs-sunology-vs-beem`, `beem-battery`, `ikea-solstrale-balcon`, `jackery-solarvault-3-pro`, `bluetti-balco-260`). Date visible, `dateModified` et `lastModified` sitemap passés au 22/12/2026. Build (0 erreur) + `validate-articles.mjs` (0 erreur, avertissements pré-existants sans lien) + `check-affiliate-links.mjs` (90 liens, 0 cassé ; sites marchands non joignables comme d'habitude depuis cet environnement) OK. **Non corrigé aujourd'hui, à signaler à Guillaume :** la page n°1 du site (`comparatif/zendure-vs-sunology-vs-beem`) et l'avis dédié (`avis/zendure-solarflow-800-pro-2`) recommandent toujours en texte et en CTA principal le 800 Pro 2 comme disponible — correction complète + nouvel avis du SolarFlow 2400 Pro déjà prévus par le sujet 2 du Pipeline prioritaire (fenêtre 05/01/2027) ; à avancer plus tôt si la perte de conversion sur la page n°1 inquiète avant cette date.

> Créé le 27 septembre 2026 (le v4 s'arrêtait au 28/08 : la routine n'avait plus rien à publier)
> Rythme (**3 contenus par semaine depuis le 03/11/2026**, validé par Guillaume le 30/10) : **mardi = NOUVEL AVIS produit** · **jeudi = MISE À JOUR** (mise à jour SEO, codes promo, ou article de saison quand c'est indiqué) · **vendredi = NOUVEAU COMPARATIF** (« X vs Y » ou « meilleur … 2026 »). Avant : mardi = mise à jour SEO, jeudi = mise à jour, vendredi = seul nouvel article (7 nouveaux contenus en octobre, dont 1 avis).
> Pourquoi (point du 30/10) : la page n°1 du site est un comparatif « X vs Y » (Zendure vs Sunology vs Beem, 22 des 58 clics Google d'octobre), suivie des avis produit ; les articles de blog généraux ramènent peu. Détail : ~/Desktop/missions-30-10/5-publications-mbs.md.
> Priorité de la période : **regagner des positions sur les pages qui rapportent (avis, comparatifs, guides)** + saisonnalité Q4 (Black Friday, Noël).
> Pourquoi : bilan du 12/10 — position moyenne Google passée de ~9 (juillet) à ~16 ; les avis Beem 300W / Sunology PLAY / Beem 460W ont perdu 60-80 % de leurs impressions ; les articles accessoires publiés depuis août ne reçoivent presque aucune impression.
> **Articles accessoires Amazon : RÉACTIVÉS le 12/10/2026** (compte Club Partenaires créé, tracking ID vérifié `monbalconsola-21`). Ils restent secondaires : au maximum 1 vendredi sur 2, en piochant dans la section Accessoires du Pipeline. Les mardis restent des MISE À JOUR SEO.
> Déjà publiés le 27/09 : support-fixation-panneau-solaire-balcon, wattmetre-prise-mesurer-consommation, guirlande-solaire-balcon

## Règles propres aux articles ACCESSOIRES (Amazon)

1. Chaque produit recommandé = un lien Amazon **vérifié** :
   - trouver l'ASIN via WebSearch (domaine amazon.fr),
   - valider : `curl -s -A 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36' -H 'Accept-Language: fr-FR' https://www.amazon.fr/dp/ASIN | grep -o '<title>[^<]*'` (le titre doit correspondre, « Page introuvable » = invalide),
   - format : `https://www.amazon.fr/dp/ASIN?tag=monbalconsola-21`, sinon lien de recherche tagué `https://www.amazon.fr/s?k=REQUETE&tag=monbalconsola-21`.
2. 5 à 8 produits par sélection, cartes avec points forts / limites + lien « Voir sur Amazon » (`target="_blank" rel="sponsored noopener"`), 2-3 AffiliateCTA max.
3. Prix : fourchettes sourcées « prix constaté {mois} 2026 », jamais inventés. Produits « sélectionnés / analysés », jamais « testés ».
4. Ajouter l'article au hub `src/app/accessoires/page.tsx` (tableau ARTICLES) en plus des index habituels.
5. Avant le push : `node scripts/check-affiliate-links.mjs` doit afficher 0 cassé.

---

## Semaine 40 — 29 sept. - 2 oct.

### Mardi 29/09 — NOUVEL ARTICLE — BLOG (accessoire) — [x] publié
**Prise extérieure étanche et rallonge pour kit solaire balcon (IP44, IP66)** — slug `prise-exterieure-etanche-kit-solaire`
Mots-clés : prise extérieure étanche, rallonge extérieure, prise IP44 balcon. Sécurité (30 mA, section câble, pas de multiprise), sélection Amazon (prises en saillie, blocs étanches, rallonges H07RN-F). Lien vers guide installer-kit-solaire-balcon et réglementation.

### Jeudi 01/10 — MISE À JOUR
**Rafraîchir : codes-promo** — vérifier toutes les offres (sites officiels), mettre à jour `VERIFIED`, dates `endsAt`, textes « En bref », FAQ. Ajouter les opérations d'octobre.

### Vendredi 02/10 — NOUVEL ARTICLE — BLOG — [x] remplacé (sujet déjà couvert)
**Kit solaire balcon en hiver : combien il produit vraiment (et faut-il acheter en octobre ?)** — slug `kit-solaire-balcon-hiver`
Production mensuelle oct-mars via PVGIS/pricing.ts, vertical vs incliné, neige/ombre basse, prix hors saison. Liens : bilan-6-mois, production-solaire-ete-vs-hiver.
**02/10 — étape 5 (vérification doublon) :** sujet déjà largement couvert par `blog/panneau-solaire-hiver-production` et `blog/production-solaire-ete-vs-hiver` (même angle production hivernale). Remplacé par le premier élément Pipeline sans dépendance Amazon (voir ci-dessous) — validation réseau des ASIN impossible dans cet environnement (egress proxy bloqué, cf. commit). Le sujet hiver/achat-octobre reste disponible pour un prochain créneau s'il est retravaillé sous un angle réellement distinct (ex. vertical vs incliné, prix hors-saison).

## Semaine 41 — 6-9 oct.

### Mardi 06/10 — NOUVEL ARTICLE — BLOG (accessoire) — [x] remplacé (validation Amazon impossible)
**Shelly Pro 3EM, Shelly EM, compteur d'énergie : piloter sa batterie et viser zéro injection** — slug `compteur-energie-shelly-kit-solaire`
Compatibilités Zendure / EcoFlow / Anker / Sunology, installation au tableau (électricien), sélection Amazon.
**06/10 — étape 5/validation :** sujet non dupliqué (vérifié), mais egress réseau vers amazon.fr toujours bloqué dans cet environnement (gateway proxy 403 sur CONNECT, même blocage que le 02/10) — impossible de valider les ASIN avec le curl exigé par la méthodologie. Remplacé par le premier élément non-Amazon du Pipeline (voir ci-dessous) pour ne pas publier de liens affiliés non vérifiés. Le sujet Shelly reste disponible pour un prochain créneau accessoire si la validation réseau redevient possible, ou à publier manuellement par Guillaume après vérification des ASIN (candidats identifiés : Shelly Pro 3EM-3CT63 B0DJF6VQHK, Shelly 3EM B07ZHLP7R8, Shelly EM Gen3 + Clamp 50A B0DKFY2ZNV — non validés par curl).

### Jeudi 08/10 — MISE À JOUR
**Rafraîchir : avis Beem (kit-300w, on-500w, on-460w)** — prix actuels, disponibilité, situation de l'entreprise (procédure de sauvegarde), liens marchands (script check-affiliate-links).

### Vendredi 09/10 — NOUVEL ARTICLE — AVIS — [x] publié
**Sunology GO : avis** — slug `sunology-go` (successeur du CITY). ProductHero, SchemaProduct, fiche technique vérifiée sur sunology.eu, ROI via pricing.ts, comparatif vs PLAY / Beem Kit.

## Semaine 42 — 13-16 oct.

### Mardi 13/10 — MISE À JOUR SEO (remplace l'article accessoire)
**Rafraîchir : guide/reglementation-panneau-solaire-balcon-2026** — 230 impressions/mois en position ~7 mais taux de clic 1,7 % → réécrire title + description (plus concrets : « faut-il déclarer », « 2026 »), vérifier l'actualité Enedis/Consuel/NF C 15-100, ajouter les questions réelles en FAQ, date « mis à jour ».

### Jeudi 15/10 — MISE À JOUR
**Rafraîchir : comparatif meilleur-kit-solaire-2026** — prix, nouveaux produits (Sunology GO, PLAY 500 W), cohérence ROI avec pricing.ts, signal fraîcheur « mis à jour octobre 2026 ».

### Vendredi 16/10 — NOUVEL ARTICLE — COMPARATIF — [x] publié
**Meilleur micro-onduleur 2026 : Hoymiles vs APsystems vs Enphase vs Deye** — slug `meilleur-micro-onduleur-2026`
S'appuyer sur blog/micro-onduleur-solaire-fonctionnement (ne pas dupliquer : angle achat), liens Amazon vérifiés.
**16/10 — note affiliation :** egress réseau vers amazon.fr et les revendeurs (Wattuneed, 123Elec…) bloqué dans cet environnement (même blocage que le 02/10 et le 06/10) — impossible de valider un nouvel ASIN par curl. L'article réutilise donc uniquement le lien Amazon Hoymiles HMS-800W-2T (`B0CJGL65DS`) déjà vérifié et publié dans avis/hoymiles-hms-800w ; aucun nouvel ASIN non vérifié n'a été ajouté. APsystems/Enphase/Deye sont couverts sans lien affilié (prix sourcés par recherche web, non Amazon).

## Semaine 43 — 20-23 oct.

### Mardi 20/10 — MISE À JOUR SEO (remplace l'article accessoire)
**Rafraîchir : blog/micro-onduleur-solaire-fonctionnement** — ~200 impressions mais position ~52 : la page ne répond pas à l'intention. Recentrer sur les questions concrètes (rôle, choix, puissance, compatibilité), lier le comparatif meilleur-micro-onduleur-2026 publié le 16/10.

### Jeudi 22/10 — MISE À JOUR
**Cohérence prix Beem Kit 300W** — (les mentions du 460W ont été corrigées le 12/10.) Le Beem Kit 300W est passé à 199 € et est en rupture chez Beem (vérifié le 12/10) : corriger les « 299 € » / ROI 5,5 ans encore présents (page d'accueil, comparatif/meilleur-kit-solaire-2026 si pas fait le 15/10, blog/panneau-solaire-est-ouest, avis/ikea-solstrale-balcon, src/app/solaire-balcon/[slug]/page.tsx, comparatifs petit budget…) et signaler la rupture. Grep `299` + `300W`. ROI via pricing.ts.

### Vendredi 23/10 — NOUVEL ARTICLE — BLOG — [x] publié
**Dégradation d'un panneau solaire : que reste-t-il après 10, 20, 25 ans ?** — slug `degradation-panneau-solaire-25-ans`
Garanties de performance, taux annuels (TOPCon, back-contact, PERC), impact sur ROI (pricing.ts).
**23/10 :** taux sourcés (revue NREL Jordan &amp; Kurtz + fiches constructeurs 2026), garanties réelles des kits déjà analysés sur le site (Sunology PLAY, DualSun PREASY, Beem Kit 300W), impact ROI calculé via pricing.ts (−4 à −7 % sur 25 ans selon la technologie). 3 backlinks ajoutés (sunology-play-2, canicule, produit-moins-que-prevu).

## Semaine 44 — 27-30 oct.

### Mardi 27/10 — MISE À JOUR SEO (remplace l'article accessoire) — [x] publié
**Rafraîchir : guide/panneau-solaire-copropriete** — position passée de ~8,6 (juillet) à ~33 : rafraîchir (règles AG, loi Climat, modèle de demande au syndic), FAQ, sources datées.
**27/10 :** title/description réécrits (plus incitatifs, mot-clé « balcon » et intention « autorisation AG » en premier) ; vérification web des 3 points juridiques (loi APER 2023-175 art. 44/24 II k toujours en vigueur sans réforme 2025-2026, art. R421-17 C. urb. inchangé) ; précision apportée sur la fin de la prime à l'autoconsommation (arrêté : DCR validées par Enedis à partir du **5 juin 2026**, et non « juin 2026 » comme écrit avant, remplacée par un tarif de rachat du surplus à 1,1 c&euro;/kWh HT indexé 2 %/an) ; tableau « quel kit choisir » mis à jour (Sunology CITY arrêté retiré, lien ajouté vers l'avis Sunology GO publié le 09/10) ; date visible et `dateModified` passés au 27/10/2026, `lastModified` sitemap mis à jour.

### Jeudi 29/10 — MISE À JOUR
**Rafraîchir : avis Sunology (PLAY, PLAYMax, CITY arrêté)** — prix, versions, liens.

### Vendredi 30/10 — NOUVEL ARTICLE — COMPARATIF — [x] publié
**Applis de suivi solaire : Beem vs Sunology vs EcoFlow vs Zendure vs Shelly** — slug `application-suivi-production-solaire`
**30/10 :** sujet vérifié non dupliqué (distinct de `blog/prises-connectees-suivi-solaire`, qui couvre les prises tierces, pas les apps des fabricants). Fonctionnalités sourcées par recherche web (fiches officielles + forum Zendure + avis clients) et recoupées avec les pages déjà publiées sur le site (avis Zendure SolarFlow, Beem On 500W, Sunology PLAY, EcoFlow PowerStream). Pas de nouveau lien Amazon : 2 AffiliateCTA réutilisant des liens déjà vérifiés et publiés (Sunology, Beem). 3 backlinks ajoutés (avis/zendure-solarflow, avis/ecoflow-powerstream, blog/prises-connectees-suivi-solaire).

## Semaine 45 — 3-6 nov. (début du rythme 3 contenus / semaine)

### Mardi 03/11 — NOUVEL ARTICLE — AVIS — [x] publié
**EcoFlow STREAM Ultra : avis** — slug `ecoflow-stream-ultra` (successeur du PowerStream). Fiche vérifiée fr.ecoflow.com, ROI via pricing.ts. Couvrir aussi le STREAM Ultra Pro (déjà lié depuis le site). Affiliation : candidature EcoFlow FR envoyée sur Awin le 30/10 ; tant qu'elle n'est pas acceptée (voir `src/lib/affiliate.ts`), lien direct fr.ecoflow.com. Ajouter dans avis/ecoflow-powerstream un encadré « plus vendu en France → voir le STREAM Ultra » et un lien depuis comparatif/meilleure-batterie-solaire-balcon-2026.
**03/11 :** `fr.ecoflow.com` (comme `www.amazon.fr`) inaccessible depuis cet environnement — gateway proxy 403 sur CONNECT, même blocage réseau que les entrées du 02/10, 06/10 et 16/10. Fiche technique et prix sourcés sur les boutiques EcoFlow zone euro (Allemagne, Belgique, Autriche via MediaMarkt) et comparatifs indépendants (Test-Achats, GIGA.de), avec encadré de transparence dans l'article et flag « à reconfirmer sur fr.ecoflow.com ». ROI (816 kWh/an, 8,8 ans, 5 704 € sur 25 ans pour un setup STREAM Ultra + 2 panneaux 400W) calculé via `pricing.ts`. STREAM Ultra X (grand frère, 3,84 kWh) couvert en section courte. Pas de nom de produit officiel « STREAM Ultra Pro » trouvé en recherche (seule une batterie d'extension « AC Pro » existe) : le lien déjà présent sur le site (`fr.ecoflow.com/products/stream-ultra-pro`) a été réutilisé sans modification, et l'article reste prudent sur cette appellation. 3 backlinks ajoutés (avis/ecoflow-powerstream, comparatif/meilleure-batterie-solaire-balcon-2026, comparatif/kit-solaire-batterie-2026).

### Jeudi 05/11 — MISE À JOUR
**Rafraîchir : codes-promo** (offres de novembre, annonces Black Friday).

### Jeudi 05/11 (ajout) — NOUVEL ARTICLE — AVIS — [x] publié à la main
**ALLPOWERS BS2500 PRO : avis** — slug `allpowers-bs2500-pro` (demandé par Guillaume le 05/11, avis prudent : aucun test indépendant). Lien Awin `allpowersUrl()` (ALLPOWERS FR, ID 98667). Backlink depuis avis/ecoflow-stream-ultra.

### Vendredi 06/11 — ANNULÉ (décision de Guillaume le 05/11) — NE RIEN PUBLIER CE JOUR
Remplacé par un avis ALLPOWERS publié à la main le 05/11. Ne pas prendre d'élément du pipeline à la place. Le comparatif batteries ci-dessous est reporté (date à fixer par Guillaume).

**[REPORTÉ] Batterie solaire balcon : Zendure SolarFlow vs Sunology VAULT vs Beem Battery vs EcoFlow STREAM** — slug `batterie-zendure-vs-sunology-vs-beem-vs-ecoflow`
Même format que comparatif/zendure-vs-sunology-vs-beem (notre page n°1) : tableau capacité / puissance / prix / €/kWh / compatibilité kits, verdict par profil, ROI avec batterie via pricing.ts (95 % d'autoconsommation). Ne pas dupliquer comparatif/meilleure-batterie-solaire-balcon-2026 (angle : les 4 marques des kits plug-and-play, pas les stations Bluetti/Jackery) ; lier les deux. Zendure : `zendureUrl()`.

## Semaine 46 — 10-13 nov.

### Mardi 10/11 — NOUVEL ARTICLE — AVIS — [x] publié
**Sunology VAULT : avis** — slug `sunology-vault` (batterie seule, compatibilité PLAY / GO, prix vérifié sur sunology.eu). Citée sur 25 pages du site sans avis dédié : ajouter le lien vers l'avis depuis les pages qui la citent le plus (avis PLAY, PLAYMax, comparatif batteries du 06/11).
**10/11 :** prix (499 €), capacité (700 Wh), poids (3,7 kg), chimie (lithium-ion), garantie (10 ans/2 500 cycles) confirmés par plusieurs pages déjà publiées sur le site (avis/sunology-play-max, comparatif/kit-solaire-batterie-2026), vérifiées en interne le 05/11/2026. sunology.eu inaccessible depuis cet environnement (même blocage réseau que les entrées précédentes) : impossible de revalider l'URL produit et les specs secondaires (dimensions, temps de charge) par curl ce jour — non affichées dans l'article pour éviter d'avancer un chiffre non confirmé en première source. Compatibilité avec le PLAY et le GO non documentée par Sunology (déjà noté dans l'avis PLAY MAX) : traitée honnêtement comme incertaine, ROI calculé via pricing.ts à titre indicatif en supposant la compatibilité. 3 backlinks ajoutés (avis/sunology-play-max, avis/sunology-go, comparatif/kit-solaire-batterie-2026).

### Jeudi 12/11 — MISE À JOUR SEO — [x] publié
**Rafraîchir : comparatif/zendure-vs-sunology-vs-beem + avis/zendure-solarflow** — le comparatif est notre page n°1 : le garder irréprochable (prix, gammes 2026, Sunology GO, Beem On 500W/Duo, liens vers les avis du 03/11 et du 10/11). L'avis Zendure SolarFlow est en position ~24 : prix, versions (800 Pro), title. Liens Zendure : `zendureUrl()`.
**12/11 :** `zendure.fr`, `sunology.eu` et `beemenergy.fr` inaccessibles depuis cet environnement (même blocage réseau que les entrées précédentes) : recherche web complémentaire, aucune variation de prix datée trouvée ; valeurs du 05/11/2026 (`src/data/products.ts`) conservées. Comparatif : liens ajoutés vers les avis EcoFlow STREAM Ultra (03/11) et Sunology VAULT (10/11, compatibilité PLAY MAX uniquement, non confirmée pour PLAY/GO), mention de la Sunology GO (270 Wc, 349 €) ajoutée dans la section « trois philosophies », 2 cartes ajoutées aux Articles liés. Avis Zendure SolarFlow : title/description réécrits (« prix, ROI, 800 Pro » — le FAQ détaillant déjà 800/800 Plus/800 Pro était déjà visible par défaut), date de vérification du prix corrigée sous le ProductHero (restée à 30/07/2026 par erreur, remise à jour). `dateModified` et `lastModified` sitemap des deux pages passés au 12/11/2026. Build + `validate-articles.mjs` + `check-affiliate-links.mjs` (0 cassé) OK.

### Vendredi 13/11 — NOUVEL ARTICLE — COMPARATIF — [x] publié
**Micro-onduleur : APsystems EZ1-M vs Hoymiles HMS-800W** — slug `apsystems-ez1-vs-hoymiles-hms-800w`
APsystems EZ1-M est cité sur 20 pages sans avis dédié ; s'appuyer sur avis/hoymiles-hms-800w et comparatif/meilleur-micro-onduleur-2026 sans les dupliquer (angle : duel des deux modèles les plus vendus pour les kits balcon, rendement, application, garantie, prix). Lier blog/micro-onduleur-solaire-fonctionnement (en position ~57 : ce lien l'aide).
**13/11 :** sujet vérifié non dupliqué (aucune page `apsystems-ez1-m` ni comparatif duel dédié). `wattuneed.com`, `lacentrale-eco.com`, `123elec.com`, `solartraders.com` et `global.apsystems.com` inaccessibles depuis cet environnement (même blocage réseau que les entrées précédentes) : specs et prix recoupés par recherche web (fiche technique EMEA APsystems EZ1-M/EZ1-H, revendeurs La Centrale Eco et 123Elec). Prix Hoymiles réutilisé depuis `src/data/products.ts` (169,40 € Wattuneed, vérifié le 05/11/2026, aucune variation trouvée). Prix APsystems EZ1-M (~189 €) ajouté à `src/data/products.ts` (nouvelle entrée). Aucune fiche Amazon.fr trouvée pour l'EZ1-M : pas de nouveau lien affilié non vérifié ajouté, 2 AffiliateCTA réutilisant le lien Amazon déjà vérifié pour le Hoymiles. ROI recalculé via `pricing.ts` (2,9 ans pour ~410 € avec Hoymiles, 3,0 ans pour ~430 € avec APsystems EZ1-M, 816 kWh/an, 139 € an 1). 4 backlinks ajoutés (avis/hoymiles-hms-800w, comparatif/meilleur-micro-onduleur-2026, blog/micro-onduleur-solaire-fonctionnement, blog/multi-panneaux-serie-parallele).

## Semaine 47 — 17-20 nov.

### Mardi 17/11 — NOUVEL ARTICLE — AVIS — [x] publié
**Beem Battery : avis** — slug `beem-battery` (prix et compatibilité vérifiés sur beemenergy.fr ; situation de l'entreprise : procédure de sauvegarde). Affiliation : candidature Beem Energy envoyée sur Awin le 30/10 ; lien direct tant qu'elle n'est pas acceptée.
**17/11 :** `beemenergy.fr` inaccessible depuis cet environnement (même blocage réseau que les entrées précédentes) : prix et capacités recoupés par recherche web (Mac4Ever, Neozone, Tom's Guide, Journal du Geek) — 6,6/10/13,4 kWh à partir de 5 390/7 390/9 390 €, vente sur devis, pose par électricien (couplage AC, pas plug-and-play). Correction importante : la capacité (2,2 kWh) et le prix au kWh (2 500 €/kWh) affichés jusqu'ici sur `comparatif/kit-solaire-batterie-2026` étaient une estimation non vérifiée et erronée — corrigés dans ce commit (6,6 kWh / 817 €/kWh) avec lien vers le nouvel avis. Situation Beem Energy mise à jour : procédure de sauvegarde ouverte le 26/11/2025 (tribunal de Nantes), période d'observation prolongée de 6 mois à compter du 20/05/2026 (échéance ~20/11/2026), dossier transféré au tribunal de commerce de Saint-Nazaire (arrêt CA Rennes du 29/05/2026), nouveau financement sécurisé auprès des investisseurs historiques (Alter Equity, 360 Capital, BNP Paribas Développement, Cathay Innovation) ; aucun plan de sauvegarde ni liquidation publiquement annoncé à ce jour. ROI calculé via `pricing.ts` (Beem On 500 Wc + Beem Battery 6,6 kWh : jamais rentable sur 25 ans, un seul panneau ne remplit pas une batterie de cette taille). Nouvelle entrée `beem-battery` dans `src/data/products.ts`. 4 backlinks ajoutés (avis/beem-on-500w, avis/beem-on-460w, avis/beem-kit-300w, comparatif/kit-solaire-batterie-2026), avec correction du prix/capacité dans les cards "con" des deux avis Beem On.

### Jeudi 19/11 — NOUVEL ARTICLE — BLOG (saison) — [x] publié le 18/11 (à la main, à la demande de Guillaume) — NE PAS REPUBLIER LE 19/11
**Black Friday 2026 : kits solaires et accessoires, les vraies bonnes affaires** — slug `black-friday-kit-solaire-2026`
Prix de référence des 3 derniers mois (sources), liens marchands + Amazon vérifiés, `revalidate` comme codes-promo. Ajouter aussi une section « Black Friday 2026 » avec `endsAt` dans codes-promo. **Zendure : code officiel AF5E24 (-8 % en plus des remises du site, 02/11/2026 → 04/01/2027, hors SolarFlow 2400 AC+ et 2400 Pro), déjà sur codes-promo depuis le 03/11 ; lien Awin vers https://zendure.fr/pages/black-friday via zendureUrl().**
**18/11 :** publié en avance (`/blog/black-friday-kit-solaire-2026`, `revalidate` 6 h). Le jeudi 19/11, la routine ne publie rien de plus sur ce créneau. Prix du jour relevés sur les fiches Shopify (`/products/<handle>.js`) de zendure.fr, fr.ecoflow.com, iallpowers.fr, sunology.eu, beemenergy.fr, sunethic.fr et sur amazon.fr (accès direct OK depuis cet environnement le 18/11, contrairement aux entrées précédentes ; ManoMano bloque en 403 : liens sans prix). Code **AF5E24 testé au panier zendure.fr** (`/cart/update.js`) : applicable sur 800 Plus (539 → 495,88), pack 800 Plus + 2×500 W (719 → 661,48), 800 Pro 2 (599 → 551,08), 1600 AC+ + AB2000L (959 → 882,28), AB2000L (519 → 477,48), AB3000L (659 → 606,28) ; refusé sur 2400 AC+. Prix de référence 3 mois : Wayback Machine (zendure.fr 02/09, iallpowers.fr 08/10 et 09/10), Tom's Guide du 26/10, camelcamelcamel (Tapo P110, Brennenstuhl), nos relevés du 05/11. Vraies baisses : 800 Pro 2 (779 → 551,08 avec code), pack 800 Pro 2 + 2×500 W (1 139 → 882,28), Sunology PLAY/GO avec BLACKSUN (4/11 → 4/12, dates de la page officielle), ALLPOWERS S2000 Pro (664 → 599). Prix inchangés malgré prix barrés : 2400 AC+ (839 depuis le 02/09), STREAM Ultra (659 comme le 05/11 ; Black Friday EcoFlow du 10 au 30/11), BS2500 PRO (999 comme le 05/11), Sunethic F500 (690 ; Black Friday Sunethic 9-30/11), Beem On (429). Mise en avant : bannière fine sur tout le site + encadré sous le hero de l'accueil, masqués automatiquement après le 01/12 (`src/lib/black-friday.ts`, `BF_PROMO_ENDS_AT`), section « Black Friday 2026 » avec `endsAt` dans codes-promo, encadré-lien dans 8 pages fortes (commit « maillage seul »). Nouveau produit `zendure-solarflow-800-pro-2` dans `products.ts`, liens `BUY` ajoutés (800 Pro 2, 1600 AC+, 2400 AC+, S2000 Pro, DELTA 3 Plus). Non vérifiable : historique DELTA 3 Plus (799 €, barré 999 €) et Shelly Plug PM Gen3 (32,35 €) → cités sans verdict.

### Vendredi 20/11 — NOUVEL ARTICLE — COMPARATIF — [x] publié
**Kit solaire pas cher : Beem Kit 300W vs Sunethic F500 vs Sunology GO** — slug `kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go`
Les 3 avis existent et ont des impressions (Beem 300W, Sunethic F500) : cette page fait le lien et capte « kit solaire balcon pas cher / le moins cher ». Prix du jour (Black Friday), ROI via pricing.ts, signaler la rupture éventuelle du Beem Kit 300W.
**20/11 :** sujet vérifié non dupliqué (distinct de `comparatif/kit-solaire-petit-budget`, qui couvre un classement plus large sans duel direct ni Sunethic). `beemenergy.fr`, `sunethic.fr` et `sunology.eu` inaccessibles depuis cet environnement (même blocage réseau que les entrées précédentes) : recherche web complémentaire (Dealabs, Tom's Guide, Neozone, HelloWatt, Selectra), aucune offre Black Friday 2026 datée et confirmée trouvée sur ces trois produits précis — valeurs déjà vérifiées conservées (Beem Kit 300W 199 €/rupture le 05/11, Sunethic F500 690 € le 18/11, Sunology GO 349 € le 05/11, `src/data/products.ts`). ROI recalculé via `pricing.ts` (Beem Kit 3,7 ans si en stock, Sunology GO 6,9 ans, Sunethic F500 7,3 ans — cohérent avec les avis déjà publiés). 3 backlinks ajoutés (avis/beem-kit-300w, avis/sunethic-f500, avis/sunology-go).

## Semaine 48 — 24-27 nov.

### Mardi 24/11 — NOUVEL ARTICLE — AVIS — [x] publié
**Zendure SolarFlow 800 Pro 2 : avis** — slug `zendure-solarflow-800-pro-2` (fiche zendure.fr : `/products/zendure-solarflow-800-pro2`). Liens : `BUY.solarflow800Pro2` / `zendureUrl()`. Produit déjà dans `src/data/products.ts` (`zendure-solarflow-800-pro-2`).
**Changement du 23/11 (décision de Guillaume) :** sujet initial « 800 Pro » abandonné : le SolarFlow 800 Pro est épuisé sur toutes ses versions (zendure.fr `/products/solarflow-800-pro.js` → available false le 23/11), et le 800 Plus aussi (depuis le 20/11). Le 800 Pro 2 est en stock. Relevé du 23/11 sur la fiche officielle : 599 € seul (batterie 1 920 Wh, prix barré 979 €), pack 2 × 500 W (1 300 Wc) 959 €, pack 2 × 450 W 899 €, avec batterie AB2000L (3 840 Wh) 1 118 €, version + Smart Meter 3CT-S 728 € ; code AF5E24 : 551,08 € au panier le 18/11 ; prix du 02/09 : 779 €. Revérifier tous les prix le 24/11 avant publication, ne citer aucune caractéristique non trouvée sur la fiche officielle. ROI avec `src/lib/pricing.ts`. Positionner l'avis comme l'alternative en stock au 800 Plus épuisé ; lien croisé avec avis/zendure-solarflow (bandeau « épuisé, voir le 800 Pro 2 »). Photo : flux Awin Zendure FR (comme les avis du 20/11).
**24/11 :** `zendure.fr` inaccessible depuis cet environnement (même blocage réseau que la quasi-totalité des entrées précédentes depuis le 02/10, confirmé par `curl` et `WebFetch` sur zendure.fr, zendure.com et plusieurs revendeurs ce jour) : impossible de revalider les prix le jour même comme demandé. Conservé les valeurs du 23/11/2026 déjà dans `products.ts` (599 € seul, barré 979 €, packs 959 €/899 €, AB2000L 1 118 €, 3CT-S 728 €, code AF5E24 551,08 €), avec note de transparence dans l'article et le footer méthodologie. Specs secondaires (4 MPPT à 660 W max chacun, Voc < 55 V, sortie de secours EPS 1000 W dédiée, dimensions ~393×236×276 mm, poids ~22,6 kg selon Zendure) recoupées par recherche web (documentation d'assistance Zendure via support.zendure.com, fiches revendeurs Suisse/Allemagne — shop.post.ch, digitec.ch, balkonstrom.com — et Notebookcheck pour la génération précédente), aucune ne vient d'une page officielle zendure.fr directement consultée. Pas de photo : flux Awin Zendure FR non accessible depuis cet environnement (même blocage réseau) ; `ProductHero` publié sans image, comme pour `avis/beem-battery`. ROI calculé via `pricing.ts` (pack 2×500 W à 959 € : 4,7 ans, ~6 872 € sur 25 ans ; pack 2×450 W à 899 € : 4,9 ans). 3 backlinks ajoutés (`avis/zendure-solarflow`, `comparatif/zendure-vs-sunology-vs-beem`, `comparatif/kit-solaire-batterie-2026`).

### Jeudi 26/11 — MISE À JOUR (toujours prévue) — [x] fait
**Rafraîchir : black-friday-kit-solaire-2026 + codes-promo** (offres réelles du jour).
**Note du 18/11 pour cette mise à jour :** l'article est en ligne depuis le 18/11. Le 26/11 : relever à nouveau chaque prix du tableau `DEALS` (mêmes fiches `/products/<handle>.js`), retester AF5E24 au panier (`/cart/add.js` puis `/cart/update.js` avec `{"discount":"AF5E24"}`, attendre entre deux essais : 429 sinon), garder les prix de référence 3 mois (ne pas les remplacer par les prix Black Friday), vérifier si EcoFlow/ALLPOWERS/Sunethic baissent pour la Black Week (23-30/11), puis mettre à jour `dateModified`, la date « Mis à jour le » visible et le `lastModified` du sitemap (26/11). La bannière et l'encadré de l'accueil disparaissent seuls après le 01/12 : rien à retirer à la main ; les offres datées passent seules en « Terminée ».
**26/11 :** `zendure.fr`, `fr.ecoflow.com`, `iallpowers.fr`, `sunology.eu`, `sunethic.fr` et `beemenergy.fr` toujours inaccessibles depuis cet environnement (même blocage réseau que la quasi-totalité des entrées depuis le 02/10, confirmé par `curl` ce jour) : impossible de relever les prix `DEALS` ou de retester le code AF5E24 au panier comme demandé. Recherche web complémentaire (Dealabs, Tom's Guide, journaldugeek, mac4ever) : aucune information datée et fiable contredisant les prix et codes du 18/11 déjà en ligne (un deal Dealabs à 459,08 € pour le SolarFlow 800 Pro 2 avec le code VHGTF6 a été écarté : prix de base 499 € sur le site allemand de Zendure, non comparable à la base 599 € de zendure.fr). Valeurs du 18/11/2026 conservées sur les deux pages, avec note de transparence datée du 26/11 ; `dateModified`, date visible et `lastModified` sitemap passés au 26/11/2026. Build + `validate-articles.mjs` (0 erreur, 2 avertissements pré-existants sans lien avec cette mise à jour) + `check-affiliate-links.mjs` (0 cassé) OK.

### Vendredi 27/11 — NOUVEL ARTICLE — COMPARATIF — [x] publié
**Kit solaire Leroy Merlin, IKEA ou marque spécialisée : lequel choisir ?** — slug `kit-solaire-leroy-merlin-ikea-vs-specialiste`
Requête « kit solaire Leroy Merlin » forte ; s'appuyer sur avis/ikea-solstrale-balcon ; comparer avec Sunology / Beem (prix, garantie, SAV, application, puissance réelle). Prix relevés sur les sites des enseignes le jour même.
**27/11 :** IKEA confirmé non vendu en France (déjà établi dans avis/ikea-solstrale-balcon, vérifié le 23/11). `leroymerlin.fr` inaccessible depuis cet environnement (même blocage réseau que la quasi-totalité des entrées du calendrier depuis le 2 octobre, confirmé par `curl` ce jour) : prix et specs des kits Leroy Merlin (Katezer 420W bifacial, « Beem Serenity » 420W, Sunethic 410W) recoupés par recherche web (test Que Choisir, fiches tierces) — angle recentré sur le fait que Leroy Merlin est une marketplace (pas un fabricant), avec des prix qui varient d'une fiche à l'autre pour un même produit (399 € vs 549 € pour le kit Beem 420W selon le vendeur). ROI calculé via `pricing.ts` (kit Leroy Merlin 420W à 399 € : 5,2 ans). Comparé aux marques spécialisées déjà analysées sur le site (Beem On 500 Wc, Sunology PLAY, Sunethic F500, Zendure SolarFlow 800 Pro 2), prix lus dans `src/data/products.ts`. 3 backlinks ajoutés (avis/beem-on-500w, comparatif/meilleur-kit-solaire-2026, avis/ikea-solstrale-balcon).

## Semaine 49 — 1-4 déc.

### Mardi 01/12 — NOUVEL ARTICLE — AVIS — [x] publié
**Beem On Duo 1000 W : avis** — slug `beem-on-duo-1000w` (vérifier disponibilité et prix sur beemenergy.fr).
**01/12 :** sujet vérifié non dupliqué (aucune page ni entrée `products.ts` existante pour ce produit). `beemenergy.fr` inaccessible depuis cet environnement (même blocage réseau que la quasi-totalité des entrées du calendrier depuis le 2 octobre, confirmé par `curl` et `WebFetch` ce jour) : prix (858 €, soit exactement 2 × 429 € du Beem On 500W solo, aucune remise de volume) et statut « Précommande - Expédition à partir de décembre 2026 » recoupés par recherche web (fiche officielle indexée `kit-solaire-plug-and-play-beem-on-duo-1000w-sans-rallonge`, comparatif Sunethic qui cite le même prix). Specs secondaires (dimensions, poids, micro-onduleurs) reprises de l'avis déjà publié `beem-on-500w` (même matériel, doublé). Point réglementation ajouté : les 2 micro-onduleurs (550 W chacun, 1 100 W cumulés) dépassent le repère de 900 W par circuit si branchés ensemble — recommandation de 2 circuits distincts, ajoutée au tableau du guide réglementation. Situation Beem Energy (procédure de sauvegarde) : texte du 17/11 repris, en notant que l'échéance alors annoncée (~20/11/2026) est passée sans qu'aucune annonce publique plus récente n'ait été trouvée. ROI calculé via `pricing.ts` (858 €, 1 000 Wc : 4,7 ans, identique au solo, ~6 148 € sur 25 ans). 3 backlinks ajoutés (avis/beem-on-500w, comparatif/300w-vs-400w-vs-500w-puissance, guide/reglementation-panneau-solaire-balcon-2026).

### Jeudi 03/12 — NOUVEL ARTICLE — BLOG (saison) + codes-promo
**Idées cadeaux solaires pour Noël (de 20 à 600 €)** — slug `idees-cadeaux-solaire-noel` — sélection Amazon + kits, par budget. Dans le même passage : codes-promo (fin Black Friday, offres de décembre).

### Vendredi 04/12 — NOUVEL ARTICLE — COMPARATIF
**Solarcoop vs kits de marque** — SEULEMENT si les prix et liens d'affiliation Solarcoop ont été reçus par écrit (tâche Todoist Solarcoop) et relus par Solarcoop ; sinon publier à la place **Panneau solaire pliable ou rigide : quel format pour un balcon ?** (slug `panneau-solaire-pliable-vs-rigide`, liens Amazon vérifiés pour les pliables).

## Semaine 50 — 8-11 déc.

### Mardi 08/12 — NOUVEL ARTICLE — AVIS
**Anker SOLIX Solarbank 3 : avis** — slug `anker-solix-solarbank-3` — seulement s'il est vendu en France (vérifier anker.com/fr) ; sinon premier avis non coché du Pipeline.

### Jeudi 10/12 — MISE À JOUR SEO
**Rafraîchir : ROTATION SEO** — prendre la page avis/comparatif/guide dont `dateModified` est la plus ancienne et appliquer la méthode ci-dessous. Dans le même passage : prix et disponibilité de tous les avis (`node scripts/check-affiliate-links.mjs`).

### Vendredi 11/12 — NOUVEL ARTICLE — COMPARATIF
**Panneau solaire pliable ou rigide : quel format pour un balcon ?** — slug `panneau-solaire-pliable-vs-rigide` (si déjà publié le 04/12 : **Kit solaire balcon vs kit solaire camping-car / van**, slug `kit-solaire-balcon-vs-camping-car`).

## Semaine 51 — 15-18 déc.

### Mardi 15/12 — NOUVEL ARTICLE — AVIS
**Premier avis non coché du Pipeline.**

### Jeudi 17/12 — MISE À JOUR
**Rafraîchir : aides et subventions 2027** (blog/aides-subventions-panneau-solaire-balcon-2026) — préparer la version 2027.

### Vendredi 18/12 — NOUVEL ARTICLE — COMPARATIF
**Kit solaire balcon vs kit solaire camping-car / van** — slug `kit-solaire-balcon-vs-camping-car` (si déjà publié : premier comparatif non coché du Pipeline).

## Semaine 52 — 22-25 déc.

### Mardi 22/12 — NOUVEL ARTICLE — BLOG
**Bilan 2026 du solaire de balcon en France : prix, produits, réglementation** — slug `bilan-2026-solaire-balcon`

### Jeudi 24/12 — MISE À JOUR
**Rafraîchir : tarif EDF** — vérifier si la CRE annonce une évolution au 1er février 2027 (ne modifier `pricing.ts` qu'à la date officielle).

### Vendredi 25/12 — pas de publication

## Semaine 53 — 29-31 déc.

### Mardi 29/12 — NOUVEL ARTICLE — AVIS
**Premier avis non coché du Pipeline.**

### Jeudi 31/12 — MISE À JOUR
**Rafraîchir : codes-promo** (soldes d'hiver janvier).

---

## Règles propres aux AVIS (mardis) et COMPARATIFS (vendredis)

1. Prix vérifiés sur le site officiel le jour même, specs sourcées (2-3 recherches web), jamais inventés. « Analysé », jamais « testé ». Aucun vécu inventé.
2. ROI et économies uniquement via `src/lib/pricing.ts` (`npx tsx`).
3. Vérifier qu'aucune page existante ne couvre déjà le même angle (sinon : mettre à jour la page existante et prendre le sujet suivant).
4. Liens affiliés : **Zendure = `zendureUrl()`** (`src/lib/affiliate.ts`, Awin, actif). Beem, EcoFlow, Bluetti : candidatures Awin envoyées le 30/10 ; dès qu'un annonceur est ajouté dans `AWIN_MERCHANTS`, utiliser son helper ; sinon lien direct vers le site de la marque. Amazon : règles ci-dessus.
5. Comparatif : tableau avec le produit gagnant par profil, verdict par profil (budget, stockage, simplicité), liens vers chaque avis existant (maillage), et lien depuis chaque avis cité vers le comparatif.
6. Index, sitemap, search-index, hub `quel-kit-choisir` ; `node scripts/check-affiliate-links.mjs` à 0 cassé avant push.


## Méthode « MISE À JOUR SEO » (jeudis indiqués « MISE À JOUR SEO »)

Objectif : faire remonter une page existante, pas la réécrire de zéro.
1. Lire la page entière. Vérifier prix, disponibilité, URLs marchandes (curl → 200), specs (2-3 recherches web).
2. **Title** (≤ 60 car., mot-clé principal en premier, concret et incitatif) et **description** (≤ 155 car.) : les réécrire si la page a un taux de clic faible.
3. Couvrir les intentions réelles : questions « avis », « prix », « où acheter », « avis négatifs », « vs » → section ou FAQ dédiée.
4. Recalculer tout chiffre ROI via `src/lib/pricing.ts` (`npx tsx`).
5. Date visible « Mis à jour le JJ mois AAAA », `dateModified` du SchemaArticle, `lastModified` du sitemap.
6. 3-5 liens internes pertinents (vers les avis/comparatifs qui convertissent).
7. Build + scripts de validation, commit `fix: màj SEO {JJ/MM} - {page}`, push.

## Pipeline prioritaire (22/12/2026, données Search Console)

> **À lire en premier par la routine du mardi : 1 contenu utile chaque mardi**, nouvel article OU vrai enrichissement d'une page proche de la 1re page Google. Prendre le premier sujet non coché dont la fenêtre est ouverte ; s'il tombe (doublon, fait non vérifiable), prendre le suivant. Cocher `[x]` avec la date dans le même commit. L'ancien Pipeline plus bas n'est plus qu'une réserve d'idées, filtrée par CLAUDE.md.
> Chiffres : API Search Console, 22/09 au 21/12/2026 (90 jours), sous la forme « impressions / position moyenne ». « 28 j » = 24/11 au 21/12. Ce ne sont PAS des volumes de recherche mensuels (aucun outil de mots-clés). Les requêtes très longues en forme de question viennent sans doute en partie d'outils de suivi automatiques : elles indiquent un sujet, pas un trafic garanti.
> « Relevé 22/12 » = fiche officielle ouverte ce jour-là (prix et stock lus dans les données de la boutique). Les sites marchands sont souvent inaccessibles depuis l'environnement de la routine : si c'est le cas, ces relevés sont utilisables **avec leur date** (« relevé le 22 décembre 2026 »), sans rien extrapoler.
> Ne pas ré-enrichir avant février sans fait nouveau : `/codes-promo` (parrainage Sunology 434 / 19,4), `avis/sunethic-f500` (sunethic avis 380 / 10,7), `avis/beem-on-500w` (« beem on 500w leroy merlin » 147 / 6,7), `/avis/beem`. Ces intentions ont été traitées le 01/12, il faut laisser à Google le temps de les relire.

**Relevés du 22/12/2026** (reportés dans `src/data/products.ts` le 22/12/2026, lors du premier passage sous cette consigne — enrichissement de `comparatif/meilleur-kit-solaire-2026`) :
- Zendure SolarFlow 800 Pro 2 : **épuisé, toutes variantes** (« Modèle épuisé », la fiche renvoie vers le 2400 Pro) alors que le site le donne en stock, y compris dans `comparatif/zendure-vs-sunology-vs-beem`. Le 800 Plus est épuisé aussi. Source : https://zendure.fr/products/zendure-solarflow-800-pro2
- Zendure SolarFlow 2400 Pro : en stock, 959 € seul ; 1 139 € avec 2 × 450 W ; 1 199 € avec 2 × 515 W. Source : https://zendure.fr/products/zendure-solarflow-2400-pro
- Sunology PLAY Max (460 W, batterie 700 Wh) : **699 €**, contre 1 179 € dans `products.ts` (relevé du 05/11). Source : https://sunology.eu/products/playmax-station-solaire-batterie
- Inchangés : Sunology PLAY 599 €, Sunology GO 349 €, Beem On 500 W 429 € (toujours en précommande, expédition à partir de janvier 2027), Sunethic F500 690 € ; Beem Kit 300W toujours indisponible.

- [ ] **1. Soldes d'hiver 2027 : quels kits solaires baissent vraiment ?** — NOUVEAU, `blog/soldes-hiver-kit-solaire-2027` — fenêtre : **29/12** (les soldes ouvrent le mercredi 06/01 à 8 h)
  - Requête visée : « soldes kit solaire », « soldes panneau solaire 2027 ».
  - Preuve : aucune impression sur « soldes » à ce jour (pas de page). Précédent mesuré du même format : `blog/black-friday-kit-solaire-2026`, 787 impressions, 27 clics, position 6,8 ; groupe « black friday » 212 / 8,6.
  - Angle : tableau des prix de référence relevés AVANT les soldes, pour juger les remises ; dates ; ce qui est épuisé ; rentabilité au prix courant. Ne pas annoncer une remise non publiée ; dire que les prix soldés seront ajoutés après le 06/01. Mettre à jour la même page le mardi suivant si des offres sont vérifiables, sans en créer une autre.
  - Source ouverte : https://entreprendre.service-public.gouv.fr/actualites/A17952 (6 janvier 8 h au 2 février 2027 inclus, dates différentes dans certains départements) + fiches officielles ci-dessus.
  - Doublon : aucun ; lier `/codes-promo` et l'article Black Friday, ne pas recopier leurs offres.
- [ ] **2. Zendure SolarFlow 2400 Pro : avis, prix et différence avec le 800 Pro 2 épuisé** — NOUVEAU, `avis/zendure-solarflow-2400-pro` — fenêtre : 05/01
  - Requête visée : « zendure solarflow 2400 pro avis », « zendure avis ».
  - Preuve : groupe « zendure avis » 170 / 31,3, qui progresse (28 j : 96 / 25,3) ; groupe « 800 plus / pro » 40 / 10,5. Pas encore d'impression sur « 2400 pro » (aucun avis dédié). Enjeu direct : la page n° 1 du site, `comparatif/zendure-vs-sunology-vs-beem` (1 247 impressions, 59 clics, 5,4), recommande un modèle épuisé.
  - Angle : pour qui passer à 2,4 kWh a du sens sur un balcon et pour qui c'est trop ; sortie réglée sur 800 W par défaut selon Zendure ; ROI via `pricing.ts`. Dans le même commit, signaler l'épuisement et proposer l'alternative dans `avis/zendure-solarflow-800-pro-2`, le comparatif n° 1 et `/avis/zendure`.
  - Source ouverte : fiches Zendure ci-dessus. Vérifier les règles françaises de raccordement avant de parler d'une puissance supérieure à 800 W.
- [ ] **3. Sunology PLAY Max à 699 € : ce que la baisse de prix change** — ENRICHIR `avis/sunology-play-max` — fenêtre : 12/01
  - Requête visée : « sunology play max avis » (23 / 14,6), « sunology play max » (30 / 25,5).
  - Preuve : page 317 impressions, 4 clics, position 20,1 (28 j : 155 / 18,1).
  - Angle : refaire tous les calculs de rentabilité au nouveau prix (`products.ts` puis `pricing.ts`), comparer avec le PLAY à 599 € (100 € d'écart pour 700 Wh), revoir le verdict si le calcul le change. Vérifier si 699 € est un prix durable ou une promotion : le dire si on ne sait pas.
  - Source ouverte : fiche officielle PLAY Max ci-dessus (460 W bifacial, onduleur 450 W, batterie 700 Wh incluse).
- [ ] **4. Sunethic ou Sunology : F500 contre PLAY, lequel choisir ?** — NOUVEAU, `comparatif/sunethic-f500-vs-sunology-play` — fenêtre : 19/01
  - Requête visée : « sunethic ou sunology ».
  - Preuve : 26 / 6,1 (28 j : 22 / 3,6), 0 clic : Google affiche faute de mieux le comparatif petit budget, qui oppose le F500 au GO, pas au PLAY.
  - Angle : 690 € contre 599 €, 500 Wc contre 515 Wc, panneau Voltec Solar et micro-onduleur 960 VA contre station assemblée à Rennes, garanties, tableau par profil. Format « X vs Y », le plus rentable du site.
  - Sources ouvertes : https://www.sunethic.fr/product/station-solaire-sunethic-f500/ et https://sunology.eu/products/play-kit-solaire-plug-play
  - Doublon : `comparatif/kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go` (GO, petit budget) ; faire un lien, ne pas répéter.
- [ ] **5. Kit solaire balcon 800 W : lesquels choisir, et que vaut l'étiquette « 800 W » ?** — NOUVEAU, `comparatif/kit-solaire-balcon-800w` — fenêtre : 26/01
  - Requête visée : « kit solaire balcon 800w avis ».
  - Preuve : 41 / 11,5, répartie sur cinq pages dont aucune n'est dédiée (la page « arnaque » monte à 6,5). Groupe « 800 W » sur 28 j : 24 / 10,3.
  - Angle : puissance des panneaux contre sortie de l'onduleur, puis configurations réellement en vente (deux stations de 500 W, pack 2 panneaux + batterie bridée à 800 W), prix total et production calculée. Pas de plafond légal de puissance ; 900 W par circuit = recommandation.
  - Sources ouvertes : fiches Beem On 500 W (https://beemenergy.fr/products/kit-solaire-plug-and-play-beem-on-solo-500w-sans-rallonge), Sunology PLAY et Zendure 2400 Pro.
  - Doublon : `comparatif/300w-vs-400w-vs-500w-puissance` s'arrête à 500 W (une section « au-delà ») ; `comparatif/meilleur-kit-solaire-2026` ne traite pas la puissance.
- [ ] **6. Tarif réglementé au 1er février 2027 : ce que ça change pour un kit de balcon** — ENRICHIR `blog/combien-rapporte-panneau-solaire-balcon` — fenêtre : **02/02 seulement** (le lendemain du changement)
  - Requête visée : « prix kWh février 2027 », « panneau solaire balcon rentable ».
  - Preuve : sujet de saison, presque rien en Search Console (groupe tarif 5 / 19,4). Recherche web du 22/12 : la CRE et la presse spécialisée annoncent déjà ce mouvement. C'est surtout un devoir d'exactitude : tous les calculs du site dépendent de ce tarif.
  - Angle : nouveau prix du kWh, effet en euros par an pour un kit de 500 W. Changer `src/lib/pricing.ts` **uniquement** si le tarif officiel est publié et lu ; sinon ne rien annoncer et prendre le sujet 7.
  - Source ouverte : communiqué CRE https://www.cre.fr/fileadmin/Documents/Communiques_de_presse/2026/260716_CP_TRVE_Aout_2026.pdf (hausse de 2,5 % TTC proposée au 01/08/2026 ; reliquat du mécanisme de capacité et rattrapages 2026 renvoyés au mouvement de février 2027). Le niveau de février n'était pas publié au 22/12.
  - Doublon : `blog/prix-electricite-2026-solaire` est redirigé vers cette page. Ne pas recréer d'article sur le prix de l'électricité.
- [ ] **7. Kit solaire avec batterie : la sélection 2027** — ENRICHIR `comparatif/kit-solaire-batterie-2026` (garder l'URL) — fenêtre : 09/02
  - Requête visée : « kit solaire plug and play avec batterie », « kit solaire batterie ».
  - Preuve : page 210 impressions, 1 clic, position 6,9 (28 j : 147 / 6,6) ; groupe « batterie » 168 / 15,1 sur 75 requêtes.
  - Angle : retirer les modèles épuisés (800 Plus, 800 Pro 2), intégrer le 2400 Pro et le PLAY Max à 699 €, donner en tête la réponse « avec ou sans batterie » en euros.
  - Sources ouvertes : fiches Zendure et Sunology ci-dessus.
- [ ] **8. Réglementation panneau solaire de balcon : la déclaration Enedis à jour avant le printemps** — ENRICHIR `guide/reglementation-panneau-solaire-balcon-2026` (garder l'URL) — fenêtre : 16/02
  - Requête visée : « réglementation panneau solaire » (26 / 7,1), « reglementation panneaux solaires » (21 / 5,3), « loi panneau solaire ».
  - Preuve : page 565 impressions, 11 clics, position 7,5 ; groupe « réglementation » 93 / 7,9 sans un seul clic.
  - Angle : réponse en trois lignes en tête (déclarer, où, avec quelle attestation), tableau « votre cas, votre démarche ». Préciser le cas des kits avec batterie.
  - Source ouverte : https://www.enedis.fr/autoconsommer-la-totalite-de-lenergie-produite-par-vos-panneaux (déclaration obligatoire même sans injection, quelle que soit la puissance ; Consuel exigé en cas d'ajout de batterie, dispense possible pour un équipement plug & play déjà assemblé et conforme NF EN 50549-1-4).
  - Doublon : `guide/declaration-cacsi-enedis-panneau-solaire` détaille la procédure ; ici, seulement la règle et le lien.

**Si les 8 sujets sont faits ou bloqués** : enrichir la page dont la position moyenne est entre 5 et 15 et dont un fait a changé (prix, stock, règle, produit sorti), parmi `comparatif/meilleur-kit-solaire-2026` (687 / 6,6) — **fait le 22/12/2026** (stock Zendure 800 Pro 2, prix Sunology PLAY MAX, voir note en tête de fichier) —, `comparatif/meilleur-micro-onduleur-2026` (560 / 8,2), `avis/sunology-go` (354 / 8,5), `avis/sunology-play-2` (805 / 9,1), `avis/beem-on-500w` (1 040 / 9,3). Un enrichissement = au moins une section nouvelle ou refaite avec un fait sourcé, jamais une date changée seule.

## Pipeline (si un créneau est libre ou si le calendrier est épuisé)

La routine prend le **premier élément non coché**, le publie, puis le coche `[x]` dans ce fichier (même commit).
Quand il reste moins de 2 semaines de calendrier daté, la routine ajoute les 2 semaines suivantes en piochant ici, **en gardant le rythme : mardi = avis, jeudi = mise à jour, vendredi = comparatif**. Accessoires Amazon et blog : seulement sur un jeudi, au maximum 1 sur 2.

### Accessoires (Amazon) — un jeudi sur 2 maximum, à la place de la mise à jour
- [ ] Câbles et connecteurs MC4 : rallonger, raccorder, sertir (`cable-mc4-rallonge-panneau-solaire`)
- [ ] Brosse et kit de nettoyage panneau solaire (`brosse-nettoyage-panneau-solaire`)
- [ ] Station électrique portable pour les coupures d'hiver (`station-electrique-coupure-courant`)
- [ ] Projecteur solaire à détecteur (`projecteur-solaire-detecteur`)
- [ ] Chargeur et power bank solaire (`chargeur-solaire-telephone`)
- [ ] Parafoudre pour kit solaire (`parafoudre-kit-solaire-balcon`)
- [ ] Système autonome 12 V LiFePO4 + MPPT (`systeme-solaire-autonome-12v-balcon`)
- [ ] Caméra de surveillance solaire (`camera-solaire-exterieur`)
- [ ] Mini panneau solaire USB et 12 V (`mini-panneau-solaire-usb-12v`)
- [ ] Support inclinable pour panneau au sol (`support-inclinable-panneau-solaire`)
- [ ] Arrosage automatique solaire pour balcon (printemps)
- [ ] Ventilateur solaire / brumisateur balcon (été)
- [ ] Filet et pics anti-pigeons : sélection (compléter proteger-panneau-solaire-oiseaux-intemperies)
- [ ] Onduleur 12 V → 230 V pour petit système autonome
- [ ] Multimètre et pince ampèremétrique pour vérifier son installation
- [ ] Housse et protection grêle pour panneau solaire
- [ ] Thermomètre / station météo solaire connectée

### Avis (mardis)
- [ ] Anker SOLIX Solarbank 3 (si disponible en France) — daté 08/12
- [ ] Zendure SolarFlow 800 Pro — daté 24/11
- [ ] Beem Battery — daté 17/11
- [ ] APsystems EZ1-M (cité sur 20 pages)
- [ ] Sunology PLAY 500 W (si la page sunology-play ne le couvre pas déjà)

### Comparatifs (vendredis)
- [ ] Comparatif batteries plug-and-play 2027 (mise à jour annuelle du comparatif du 06/11)
- [ ] Kit avec batterie ou sans batterie : lequel est rentable ? (angle ROI pricing.ts, ne pas dupliquer comparatif/kit-solaire-batterie-2026)
- [ ] Sunology GO vs Beem On 500W

### Blog / guides
- [x] Kit solaire balcon et véhicule électrique : peut-on recharger ? — publié 02/10 (`blog/panneau-solaire-balcon-voiture-electrique`)
- [ ] Panneau solaire balcon et assurance habitation : les clauses à vérifier (déjà couvert par `guide/panneau-solaire-assurance-balcon` — à retravailler sous un angle distinct ou retirer)
- [x] Déménager avec son kit solaire : démarches (CACSI, résiliation) — publié 06/10 (`guide/demenager-kit-solaire-balcon`)

### Déjà publiés (v4)
- [x] Hoymiles HMS-800W (avis)
- [x] Panneau solaire et canicule
- [x] Lire sa facture EDF avec un kit solaire
- [x] Location meublée / Airbnb
- [x] Protéger son panneau des oiseaux et intempéries
- [x] Multi-panneaux série vs parallèle

---

## Rotation des mises à jour (jeudis sans consigne)

1. codes-promo (1er jeudi du mois, obligatoire)
2. avis : prix + disponibilité + `node scripts/check-affiliate-links.mjs`
3. comparatifs : cohérence avec `src/lib/pricing.ts`
4. hub accessoires : liens Amazon
