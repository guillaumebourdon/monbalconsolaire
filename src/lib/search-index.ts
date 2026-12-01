/**
 * Index de recherche client-side.
 * Chaque entrée contient titre, description, tags et URL.
 * La recherche est fuzzy : normalise les accents, cherche dans tous les champs.
 */

export interface SearchResult {
  title: string;
  description: string;
  url: string;
  category: string;
  badge: string;
}

export const SEARCH_INDEX: SearchResult[] = [
  // ─── Pages principales ───
  { title: 'Calculateur de rentabilit\u00e9 solaire', description: 'Calculez vos \u00e9conomies en 30 secondes selon votre d\u00e9partement et orientation', url: '/calculateur', category: 'Outil', badge: 'Calculateur' },
  { title: 'Codes promo solaire balcon 2026', description: 'Tous les bons plans et codes promo actifs pour les kits solaires', url: '/codes-promo', category: 'Bons plans', badge: 'Promos' },
  { title: 'M\u00e9thodologie de calcul ROI', description: 'Nos sources, hypoth\u00e8ses et formules de calcul. Tout est public.', url: '/methodologie', category: 'Transparence', badge: 'M\u00e9thodo' },
  { title: 'Carte de la rentabilit\u00e9 d\u2019un kit solaire de balcon par d\u00e9partement', description: 'Carte de France interactive : production, \u00e9conomies et ann\u00e9es de ROI d\u2019un kit 500 Wc dans les 96 d\u00e9partements. Donn\u00e9es CC BY.', url: '/etude/rentabilite-kit-solaire-balcon-departement', category: 'Outil', badge: '\u00c9tude' },
  { title: 'Solaire par d\u00e9partement', description: 'Production et rentabilit\u00e9 pour chacun des 96 d\u00e9partements fran\u00e7ais', url: '/solaire-balcon', category: 'Outil', badge: 'D\u00e9partements' },

  // ─── Avis produits ───
  { title: 'Beem On Duo 1000W : avis, prix, ROI', description: '858 € pour 2 stations Beem On 500 Wc. Même ratio €/Wc que le solo, deux prises à prévoir.', url: '/avis/beem-on-duo-1000w', category: 'Avis', badge: '8/10' },
  { title: 'Beem Battery : avis de la batterie domestique Beem', description: '6,6 à 13,4 kWh, pose par électricien (pas plug-and-play). Jamais rentable avec un kit de balcon.', url: '/avis/beem-battery', category: 'Avis', badge: '6/10' },
  { title: 'Sunology VAULT : avis de la batterie 700 Wh à 499 €', description: 'Batterie nomade, IP65, intégrée de série au PLAY MAX. Compatibilité PLAY/GO non confirmée.', url: '/avis/sunology-vault', category: 'Avis', badge: '6/10' },
  { title: 'Sunology GO : avis du kit compact à 349 €', description: '270 W, sol ou garde-corps sans perçage. Remplace le CITY chez Sunology.', url: '/avis/sunology-go', category: 'Avis', badge: '7/10' },
  { title: 'Sunology PLAY (ex-PLAY 2) : avis et analyse complète', description: 'Version 515 W, 599 € (vérifié le 05/11/2026). Différences avec le PLAY 2 450/460 W.', url: '/avis/sunology-play-2', category: 'Avis', badge: '8.5/10' },
  { title: 'Beem On 460W : avis (retiré du catalogue)', description: 'Retiré du catalogue Beem en novembre 2026, remplacé par le Beem On 500 Wc.', url: '/avis/beem-on-460w', category: 'Avis', badge: '8/10' },
  { title: 'Beem Kit 300W : avis petit budget', description: '199 €, 4 panneaux modulaires, en rupture au 05/11/2026. Avis négatifs Beem Energy.', url: '/avis/beem-kit-300w', category: 'Avis', badge: '7.5/10' },
  { title: 'Sunethic F500 : avis Made in France', description: 'Avis Sunethic : panneau Voltec assembl\u00e9 en France, 500 Wc, 690 \u20ac. Marque, SAV, garanties.', url: '/avis/sunethic-f500', category: 'Avis', badge: '7.5/10' },
  { title: 'Sunology CITY (arr\u00eat\u00e9) : avis balcons \u00e9troits', description: 'Kit garde-corps plus vendu par Sunology depuis 2026. Analyse et alternatives.', url: '/avis/sunology-city', category: 'Avis', badge: 'Arr\u00eat\u00e9' },
  { title: 'Sunology PLAY MAX (PLAYMax) : kit + batterie', description: 'Station 460 W + batterie 700 Wh. 1 179 €, 1 079 € en promotion jusqu’au 4 décembre 2026.', url: '/avis/sunology-play-max', category: 'Avis', badge: '7/10' },
  { title: 'EcoFlow PowerStream (arr\u00eat\u00e9) : syst\u00e8me modulaire', description: 'Micro-onduleur hybride plus vendu par EcoFlow France depuis 2026, remplac\u00e9 par la gamme STREAM. Analyse et alternatives.', url: '/avis/ecoflow-powerstream', category: 'Avis', badge: 'Arr\u00eat\u00e9' },
  { title: 'ALLPOWERS BS2500 PRO : batterie de balcon 2,6 kWh', description: 'Batterie 2,6 kWh, onduleur 800 W, secours 2 400 W. Fiche, rentabilité et réserves.', url: '/avis/allpowers-bs2500-pro', category: 'Avis', badge: '6/10' },
  { title: 'EcoFlow STREAM Ultra : successeur du PowerStream', description: 'Batterie 1,92 kWh + micro-onduleur 800 W intégrés. 659 € seul (promo constatée le 05/11/2026).', url: '/avis/ecoflow-stream-ultra', category: 'Avis', badge: '7.5/10' },
  { title: 'Zendure SolarFlow 800 Plus : batterie + onduleur', description: 'Batterie 1,92 kWh + onduleur 800 W. Épuisé chez Zendure au 23/11/2026 (539 € seul, 719 € avec 2 × 500 W le 05/11/2026).', url: '/avis/zendure-solarflow', category: 'Avis', badge: '8.5/10' },
  { title: 'Zendure SolarFlow 800 Pro 2 : avis, prix, ROI', description: 'Successeur du 800 Plus : batterie 1,92 kWh, onduleur 800 W, sortie de secours 1000 W, 4 MPPT. 599 € seul (23/11/2026).', url: '/avis/zendure-solarflow-800-pro-2', category: 'Avis', badge: '8/10' },
  { title: 'Kit solaire balcon IKEA (STREAM) : disponible en France ?', description: 'STREAM Komplettset vendu en Allemagne via Svea Solar (369,90 €). Pas disponible en France au 05/11/2026.', url: '/avis/ikea-solstrale-balcon', category: 'Avis', badge: 'Analyse' },
  { title: 'DualSun PREASY : le challenger Made in France', description: 'Panneau pliable 420 Wc, design aspect bois. Vendu sur devis uniquement.', url: '/avis/dualsun-preasy', category: 'Avis', badge: '6.5/10' },
  { title: 'Beem On 500 Wc : le meilleur prix au watt', description: '429 € pour 500 Wc bifacial TOPCon. Précommande chez Beem, expédition à partir de décembre 2026.', url: '/avis/beem-on-500w', category: 'Avis', badge: '8.5/10' },
  { title: 'Bluetti Balco 260 : tout-en-un onduleur + batterie', description: 'Onduleur SiC + batterie LFP 2,56 kWh + 4 MPPT. 729 € sans panneaux (promo constatée le 20/11/2026).', url: '/avis/bluetti-balco-260', category: 'Avis', badge: '7/10' },
  { title: 'Jackery SolarVault 3 Pro : stockage 2,5 kWh LFP', description: 'Batterie LFP 2,52 kWh + 4 MPPT. 719 € seul, 839 € avec 2 × 450 W (promo constatée le 20/11/2026).', url: '/avis/jackery-solarvault-3-pro', category: 'Avis', badge: '8/10' },
  { title: 'Zendure SolarFlow Mix : le tout-en-un résidentiel', description: '3 modèles, stockage LFP extensible, 4 kW bidirectionnel. À partir de 1 999 €.', url: '/avis/zendure-solarflow-mix', category: 'Avis', badge: '8/10' },
  { title: 'Hoymiles HMS-800W-2T : micro-onduleur DIY de référence', description: '2 MPPT, WiFi intégré, rendement 96,7 %. Environ 170 € (Wattuneed, 05/11/2026).', url: '/avis/hoymiles-hms-800w', category: 'Avis', badge: '8.5/10' },

  // ─── Comparatifs ───
  { title: 'Kit solaire Leroy Merlin ou IKEA : que choisir ?', description: 'IKEA ne vend pas de kit solaire balcon en France. Leroy Merlin, une marketplace \u00e0 comparer aux marques sp\u00e9cialis\u00e9es. Prix, ROI, SAV.', url: '/comparatif/kit-solaire-leroy-merlin-ikea-vs-specialiste', category: 'Comparatif', badge: 'Nouveau' },
  { title: 'Kit solaire pas cher 2026 : Beem vs Sunethic vs Sunology GO', description: 'Beem Kit 300W (rupture), Sunethic F500 et Sunology GO compar\u00e9s : prix au watt, ROI, lequel acheter vraiment aujourd\u2019hui.', url: '/comparatif/kit-solaire-pas-cher-beem-vs-sunethic-vs-sunology-go', category: 'Comparatif', badge: 'Nouveau' },
  { title: 'APsystems EZ1-M vs Hoymiles HMS-800W-2T', description: 'Les deux micro-onduleurs les plus vendus pour un kit DIY balcon compar\u00e9s : prix, rendement, WiFi/Bluetooth, garantie.', url: '/comparatif/apsystems-ez1-vs-hoymiles-hms-800w', category: 'Comparatif', badge: 'Nouveau' },
  { title: 'Applis de suivi solaire : Beem vs Sunology vs EcoFlow vs Zendure vs Shelly', description: 'Quelle app pour suivre sa production ou piloter sa batterie en HP/HC. Comparatif et points faibles r\u00e9els.', url: '/comparatif/application-suivi-production-solaire', category: 'Comparatif', badge: 'Applications' },
  { title: 'Meilleur micro-onduleur solaire 2026', description: 'Hoymiles, APsystems, Enphase, Deye compar\u00e9s : prix, MPPT, garantie. Lequel choisir pour un kit DIY.', url: '/comparatif/meilleur-micro-onduleur-2026', category: 'Comparatif', badge: 'Nouveau' },
  { title: 'Kit solaire balcon vs toiture : rentabilité comparée', description: 'Plug-and-play balcon vs installation en toiture : prix, rentabilité, démarches. Tableau complet, chiffres honnêtes.', url: '/comparatif/kit-solaire-balcon-vs-toiture', category: 'Comparatif', badge: 'DIY vs toiture' },
  { title: 'Sunology PLAY (ex-PLAY 2) vs Beem On 500 Wc : match 2026', description: 'PLAY 515 W (599 €) vs Beem On 500 Wc (429 €, en précommande) : 170 € d’écart. Quel kit choisir ?', url: '/comparatif/sunology-play2-vs-beem-on-500w', category: 'Comparatif', badge: 'Match 2026' },
  { title: 'Meilleur kit solaire 2026 : comparatif complet', description: 'Sunology, Beem, Sunethic, Sunology GO compar\u00e9s. Tableau, points forts/faibles, verdict.', url: '/comparatif/meilleur-kit-solaire-2026', category: 'Comparatif', badge: 'Article phare' },
  { title: 'Sunology vs Beem : quel kit choisir ?', description: 'Les deux leaders fran\u00e7ais compar\u00e9s point par point.', url: '/comparatif/sunology-vs-beem', category: 'Comparatif', badge: 'Match' },
  { title: 'Kit solaire petit budget : moins de 400 \u20ac', description: 'Les meilleures options pour d\u00e9buter sans se ruiner.', url: '/comparatif/kit-solaire-petit-budget', category: 'Comparatif', badge: 'Budget' },
  { title: 'Kit solaire avec batterie 2026', description: 'Sunology PLAY MAX, Zendure, EcoFlow : faut-il du stockage ?', url: '/comparatif/kit-solaire-batterie-2026', category: 'Comparatif', badge: 'Stockage' },
  { title: '300W vs 400W vs 500W : quelle puissance ?', description: 'Comparatif des 3 puissances les plus vendues.', url: '/comparatif/300w-vs-400w-vs-500w-puissance', category: 'Comparatif', badge: 'Puissance' },
  { title: 'Zendure vs Sunology vs Beem : le match 2026', description: 'Stockage vs simplicit\u00e9 vs flexibilit\u00e9 : comparatif complet.', url: '/comparatif/zendure-vs-sunology-vs-beem', category: 'Comparatif', badge: 'Match 2026' },
  { title: 'Meilleur kit solaire terrasse 2026', description: 'Pose au sol, multi-panneaux, 3 setups par budget.', url: '/comparatif/meilleur-kit-solaire-terrasse-2026', category: 'Comparatif', badge: 'Terrasse' },
  { title: 'Meilleure batterie solaire balcon 2026 : comparatif', description: 'Batteries de balcon : prix/kWh, autonomie, verdict par profil. Zendure SolarFlow 800 Pro 2, Jackery SolarVault 3 Pro, Bluetti Balco 260, EcoFlow STREAM Ultra.', url: '/comparatif/meilleure-batterie-solaire-balcon-2026', category: 'Comparatif', badge: 'Nouveau' },

  // ─── Guides ───
  { title: 'Déménager avec son kit solaire balcon', description: 'CACSI, résiliation du contrat d’électricité, démontage et transport : les démarches à refaire à chaque nouvelle adresse.', url: '/guide/demenager-kit-solaire-balcon', category: 'Guide', badge: 'Nouveau' },
  { title: 'Checklist kit solaire balcon : 15 points avant d\'acheter', description: '15 points à vérifier : orientation, Linky, prise, bail, copropriété, budget ROI, CACSI Enedis, assurance, certification CE.', url: '/guide/checklist-avant-achat-kit-solaire', category: 'Guide', badge: 'Checklist' },
  { title: 'Kit solaire balcon en été : 5 erreurs qui tuent votre production', description: 'Ventilation, ombre saisonnière, surchauffe onduleur, nettoyage, mauvais angle : 5 erreurs qui coûtent jusqu\'à 35 % de production en juillet-août.', url: '/guide/erreurs-production-solaire-ete', category: 'Guide', badge: 'Été 2026' },
  { title: 'Batterie solaire balcon : choisir la bonne capacité', description: 'Seuils 700 Wh, 2 kWh, 5 kWh, rentabilité réelle et comparatif Bluetti Balco, Zendure, EcoFlow. Guide complet 2026.', url: '/guide/batterie-solaire-balcon-guide', category: 'Guide', badge: 'Été 2026' },
  { title: 'Guide complet solaire balcon pour d\u00e9butants', description: 'Tout savoir avant de se lancer : principes, co\u00fbts, production.', url: '/guide/panneau-solaire-balcon-debutant', category: 'Guide', badge: 'D\u00e9butant' },
  { title: 'Panneau solaire balcon locataire', description: 'Vos droits en tant que locataire, r\u00e9glementation, kits adapt\u00e9s.', url: '/guide/panneau-solaire-balcon-locataire', category: 'Guide', badge: 'Locataire' },
  { title: 'Installer un kit solaire balcon : \u00e9tapes, fixation, prise', description: 'Installation pas \u00e0 pas : fixation garde-corps ou au sol, branchement sur prise, s\u00e9curit\u00e9, d\u00e9claration Enedis.', url: '/guide/installer-kit-solaire-balcon', category: 'Guide', badge: 'Installation' },
  { title: 'Quelle orientation pour un panneau solaire ?', description: 'Sud, sud-est, ouest, nord : l\u2019impact r\u00e9el sur la production.', url: '/guide/orientation-panneau-solaire-balcon', category: 'Guide', badge: 'Orientation' },
  { title: 'Panneau solaire balcon 2026 : faut-il le d\u00e9clarer ?', description: 'NF C 15-100, CACSI Enedis, copropri\u00e9t\u00e9, rep\u00e8re 900 W.', url: '/guide/reglementation-panneau-solaire-balcon-2026', category: 'Guide', badge: 'R\u00e9glementation' },
  { title: 'Panneau solaire en copropri\u00e9t\u00e9 : balcon, vote AG', description: 'Balcon, garde-corps, toiture : majorit\u00e9s (art. 24 k, 25 b), mod\u00e8le de r\u00e9solution AG, recours.', url: '/guide/panneau-solaire-copropriete', category: 'Guide', badge: 'Copropri\u00e9t\u00e9' },
  { title: 'Panneau solaire balcon : que couvre votre assurance ?', description: 'Gr\u00eale, vol, chute, responsabilit\u00e9 civile. D\u00e9claration, couverture, locataire vs propri\u00e9taire.', url: '/guide/panneau-solaire-assurance-balcon', category: 'Guide', badge: 'Assurance' },
  { title: 'Autoconsommation solaire : comment \u00e7a marche et l\u2019optimiser', description: 'Talon, surplus, CACSI, compteur Linky, puis 8 astuces pour passer de 40 % \u00e0 85 % : d\u00e9calage appareils, ballon eau chaude, prise connect\u00e9e.', url: '/guide/optimiser-autoconsommation-solaire', category: 'Guide', badge: 'Optimisation' },
  { title: 'Achat group\u00e9 de kits solaires : comment \u00e7a marche', description: 'Qui organise, les \u00e9tapes, les prix constat\u00e9s et la rentabilit\u00e9. Exemple de Kerwatt (C\u00f4tes-d\u2019Armor).', url: '/guide/achat-groupe-kit-solaire', category: 'Guide', badge: 'Achat group\u00e9' },
  { title: 'D\u00e9claration CACSI Enedis : guide pas \u00e0 pas', description: 'Proc\u00e9dure compl\u00e8te avec mod\u00e8les de lettres pr\u00eats \u00e0 copier.', url: '/guide/declaration-cacsi-enedis-panneau-solaire', category: 'Guide', badge: 'CACSI' },

  // ─── Blog ───
  { title: 'Black Friday 2026 : kits solaires et batteries, les vraies bonnes affaires', description: 'Zendure, EcoFlow, ALLPOWERS, Sunology : prix Black Friday comparés aux prix des 3 derniers mois, codes AF5E24 et BLACKSUN, rentabilité.', url: '/blog/black-friday-kit-solaire-2026', category: 'Blog', badge: 'Black Friday' },
  { title: 'Dégradation d\'un panneau solaire : que reste-t-il après 25 ans ?', description: 'Taux de dégradation par technologie (PERC, TOPCon, back-contact), garanties constructeur et impact chiffré sur la rentabilité via pricing.ts.', url: '/blog/degradation-panneau-solaire-25-ans', category: 'Blog', badge: 'Nouveau' },
  { title: 'Kit solaire balcon et voiture électrique : peut-on recharger ?', description: 'Un kit de 300 à 1 600 W ne peut pas alimenter une wallbox. Ce qu\'il change vraiment sur la facture, chiffré via pricing.ts.', url: '/blog/panneau-solaire-balcon-voiture-electrique', category: 'Blog', badge: 'Récent' },
  { title: 'Prise extérieure étanche et rallonge pour kit solaire balcon', description: 'IP44, IP66, disjoncteur différentiel 30 mA, câble H07RN-F : règles de sécurité et 5 produits pour brancher son kit dehors.', url: '/blog/prise-exterieure-etanche-kit-solaire', category: 'Blog', badge: 'Sécurité électrique' },
  { title: 'Guirlande solaire balcon : 8 modèles pour l\'hiver', description: 'Guirlandes solaires guinguette et Noël pour balcon : autonomie en hiver, recharge USB, IP65, placement du panneau.', url: '/blog/guirlande-solaire-balcon', category: 'Blog', badge: 'Sélection 2026' },
  { title: 'Support et fixation panneau solaire balcon', description: 'Crochets garde-corps, support inclinable, pose sans perçage : 7 supports analysés, vent, copropriété, vertical vs 35°.', url: '/blog/support-fixation-panneau-solaire-balcon', category: 'Blog', badge: 'Sélection 2026' },
  { title: 'Wattmètre prise : mesurer son talon de consommation', description: 'Mesurer la consommation de ses appareils et son talon avant d\'acheter un kit solaire : méthode, précision, sélection wattmètres, Linky', url: '/blog/wattmetre-prise-mesurer-consommation', category: 'Blog', badge: 'Avant d\'acheter' },
  { title: 'Multi-panneaux solaires balcon : série ou parallèle ? Câblage et disjoncteur', description: 'Série interdit, parallèle DC ou AC, micro-onduleur double-MPPT, câbles MC4, disjoncteur 16A : guide du câblage pour 2 panneaux sur balcon.', url: '/blog/multi-panneaux-serie-parallele', category: 'Blog', badge: 'Câblage' },
  { title: 'Kit solaire balcon en location meublée et Airbnb', description: 'Locataire, propriétaire-hôte Airbnb : autorisations réelles, CACSI, ROI chiffré et avantage fiscal LMNP selon votre situation.', url: '/blog/panneau-solaire-location-meublee-airbnb', category: 'Blog', badge: 'Location & Airbnb' },
  { title: 'Protéger son panneau solaire des oiseaux et intempéries', description: 'Fientes acides, grêle, vent : solutions anti-oiseaux DIY, résistance certifiée IEC 61215 et couverture assurance pour votre kit balcon.', url: '/blog/proteger-panneau-solaire-oiseaux-intemperies', category: 'Blog', badge: 'Guide pratique' },
  { title: 'Panneau solaire et canicule : impact réel sur la production', description: 'Coefficient de température, pertes chiffrées en canicule, PERC vs TOPCon/HJT : ce que la chaleur fait à votre kit solaire de balcon.', url: '/blog/panneau-solaire-canicule-production', category: 'Blog', badge: 'Été 2026' },
  { title: 'Aides et subventions panneau solaire balcon 2026', description: 'MaPrimeRénov, TVA réduite, prime autoconsommation supprimée juin 2026 : ce qui s\'applique vraiment aux kits plug-and-play balcon.', url: '/blog/aides-subventions-panneau-solaire-balcon-2026', category: 'Blog', badge: 'Subventions' },
  { title: 'Revendre son surplus solaire à EDF depuis un balcon ?', description: 'Peut-on revendre le surplus d\'un kit solaire de balcon à EDF ? Non. CACSI ou cession gratuite à Enedis : ce qui s\'applique, calculs et alternatives.', url: '/blog/revendre-surplus-solaire-balcon', category: 'Blog', badge: 'Réglementation' },
  { title: 'Linky et panneau solaire : injection, index, surplus', description: 'Que voit le Linky avec un kit solaire ? Index soutirage vs injection, mythe du compteur à l\'envers, surplus cédé gratuitement, déclaration Enedis.', url: '/blog/linky-panneau-solaire-injection', category: 'Blog', badge: 'Comprendre' },
  { title: 'Combien rapporte un panneau solaire de balcon ?', description: 'Chiffres r\u00e9els de production et \u00e9conomies pour 7 villes.', url: '/blog/combien-rapporte-panneau-solaire-balcon', category: 'Blog', badge: 'Rentabilit\u00e9' },
  { title: 'Prix de l\'électricité 2026 : ce que ça change pour le solaire', description: 'Tarif réglementé : +3,1 % sur le kWh au 1er août 2026. Ce qui explique la hausse (TURPE, capacité, fin de l\'ARENH) et ce que ça change pour un kit.', url: '/blog/prix-electricite-2026-solaire', category: 'Blog', badge: 'Prix EDF' },
  { title: 'Panneau solaire en hiver : production r\u00e9elle', description: 'Donn\u00e9es de production mois par mois pour 3 villes.', url: '/blog/panneau-solaire-hiver-production', category: 'Blog', badge: 'Hiver' },
  { title: '8 accessoires indispensables kit solaire', description: 'Prise connect\u00e9e, rallonge, parafoudre, support.', url: '/blog/accessoires-kit-solaire-balcon', category: 'Blog', badge: 'Accessoires' },
  { title: 'Kit solaire plug-and-play : arnaque ou investissement ?', description: 'Analyse honn\u00eate du march\u00e9 2026 : arnaques, id\u00e9es re\u00e7ues, ROI r\u00e9el.', url: '/blog/kit-solaire-plug-and-play-arnaque', category: 'Blog', badge: 'Analyse' },
  { title: 'Mini kits solaires Amazon < 300 \u20ac', description: 'Pi\u00e8ges \u00e0 \u00e9viter et 5 mod\u00e8les qui valent le coup.', url: '/blog/mini-kits-solaires-amazon', category: 'Blog', badge: 'Amazon' },
  { title: 'Facture EDF avec un kit solaire balcon', description: 'Ce qui change sur votre facture, comment mesurer vos \u00e9conomies r\u00e9elles, r\u00f4le du Linky et surplus gratuit.', url: '/blog/facture-edf-kit-solaire', category: 'Blog', badge: 'Comprendre' },
  { title: 'Panneau solaire et canicule : impact production', description: 'Coefficient de temp\u00e9rature, pertes chiffr\u00e9es, PERC vs TOPCon/HJT en \u00e9t\u00e9.', url: '/blog/panneau-solaire-canicule-production', category: 'Blog', badge: '\u00c9t\u00e9' },
  { title: 'Talon de consommation : calculer et effacer', description: 'Le bruit de fond \u00e9lectrique co\u00fbte 300-900 \u20ac/an.', url: '/blog/talon-consommation-solaire', category: 'Blog', badge: 'Talon' },
  { title: 'Mon panneau produit moins que pr\u00e9vu : que faire ?', description: 'Diagnostic en 7 points et solutions concr\u00e8tes.', url: '/blog/panneau-solaire-produit-moins-que-prevu', category: 'Blog', badge: 'Diagnostic' },
  { title: 'Kit solaire : que faire quand il pleut ou gr\u00eale ?', description: 'Production sous la pluie, r\u00e9sistance gr\u00eale, assurance.', url: '/blog/kit-solaire-pluie-grele', category: 'Blog', badge: 'M\u00e9t\u00e9o' },
  { title: 'Meilleures prises connect\u00e9es suivi solaire 2026', description: 'Tapo P110, Shelly, Meross : comparatif pour mesurer la production.', url: '/blog/prises-connectees-suivi-solaire', category: 'Blog', badge: 'Accessoires' },
  { title: 'Bilan sur 6 mois : ce que produit un kit solaire balcon', description: 'Production mois par mois simulée (PVGIS, Lyon sud), économies sur 6 mois et retours d’utilisateurs.', url: '/blog/bilan-6-mois-kit-solaire', category: 'Blog', badge: 'Simulation' },
  { title: 'Batteries portables solaires : comparatif 2026', description: 'EcoFlow, Bluetti, Jackery : 6 mod\u00e8les compar\u00e9s.', url: '/blog/batteries-portables-solaires-comparatif', category: 'Blog', badge: 'Batteries' },
  { title: 'Lampes solaires balcon : 10 mod\u00e8les 2026', description: 'Guirlandes, appliques, projecteurs, lanternes.', url: '/blog/lampes-solaires-balcon-2026', category: 'Blog', badge: '\u00c9clairage' },
  { title: 'Entretien et nettoyage panneau solaire balcon', description: 'Fréquence, produits, erreurs à éviter, checklist saisonnière.', url: '/blog/entretien-nettoyage-panneau-solaire-balcon', category: 'Blog', badge: 'Entretien' },
  { title: 'Micro-onduleur solaire : rôle, choix, puissance (2026)', description: 'Rôle, dimensionnement, compatibilité panneau, hors réseau, normes, pannes. Hoymiles, APsystems, Enphase, Deye, EcoFlow.', url: '/blog/micro-onduleur-solaire-fonctionnement', category: 'Blog', badge: 'Technique' },
  { title: 'Combien de panneaux solaires sur un balcon ?', description: 'Pas de plafond l\u00e9gal en France : place, circuit (rep\u00e8re 900 W), rentabilit\u00e9, d\u00e9marches. Nombre de panneaux, s\u00e9rie ou parall\u00e8le.', url: '/blog/combien-panneaux-solaires-balcon', category: 'Blog', badge: 'R\u00e9glementation' },
  { title: 'Kit solaire balcon : avis et retours 2026', description: 'Synth\u00e8se des avis Trustpilot, forums et retours r\u00e9els sur Sunology, Beem, Zendure, EcoFlow.', url: '/blog/kit-solaire-balcon-avis-2026', category: 'Blog', badge: 'Avis' },
  { title: 'Production solaire balcon : été vs hiver (données réelles)', description: 'Courbes mensuelles PVGIS pour 5 villes. Paradoxe chaleur estivale et pourquoi mai/juin bat juillet en efficacité.', url: '/blog/production-solaire-ete-vs-hiver', category: 'Blog', badge: 'Données réelles' },
  { title: 'Kit solaire balcon : consommation en veille', description: 'Micro-onduleur, Beembox, WiFi : combien consomme votre kit la nuit et impact sur le ROI.', url: '/blog/consommation-veille-kit-solaire', category: 'Blog', badge: 'Technique' },
];

function normalize(str: string): string {
  return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ');
}

export function search(query: string): SearchResult[] {
  if (!query || query.length < 2) return [];

  const terms = normalize(query).split(/\s+/).filter(t => t.length >= 2);
  if (terms.length === 0) return [];

  return SEARCH_INDEX
    .map(item => {
      const haystack = normalize(`${item.title} ${item.description} ${item.category} ${item.badge}`);
      let score = 0;
      for (const term of terms) {
        if (haystack.includes(term)) score += 1;
        if (normalize(item.title).includes(term)) score += 2; // Title match = bonus
      }
      return { ...item, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
