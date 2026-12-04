/* Donnees du catalogue : rubriques INSPIRE, libelles, icones, sous-rubriques, mots-cles. */
window.GD = window.GD || {};

GD.RUB_ICONS = {
  A_AGRICULTURE:"🌾",B_AIR_CLIMAT:"🌤️",C_AMENAGEMENT_URBANISME:"🏙️",
  D_CULTURE_SOCIETE_SERVICE:"🏛️",E_DONNEE_GENERIQUE:"🗺️",F_EAU:"💧",
  G_FONCIER_SOL:"📋",H_FORET:"🌲",I_HABITAT_POLITIQUE_DE_LA_VILLE:"🏘️",
  J_MER_LITTORAL:"🌊",K_NATURE_PAYSAGE_BIODIVERSITE:"🦋",L_NUISANCE:"📢",
  M_RESEAU_ENERGIE_DIVERS:"⚡",N_RISQUE:"⚠️",O_SITE_INDUSTRIEL_PRODUCTION:"🏭",
  P_SOCIO_ECONOMIE:"📊",Q_TRANSPORTS_DEPLACEMENT:"🚲",R_TRANSPORTS_INFRASTRUCTURE:"🛤️",
  X_DONNEES_NON_SPATIALISEES:"📄"
};

GD.RUBRIQUE_LABELS = {
  A_AGRICULTURE:"Agriculture",
  B_AIR_CLIMAT:"Air et climat",
  C_AMENAGEMENT_URBANISME:"Aménagement et urbanisme",
  D_CULTURE_SOCIETE_SERVICE:"Culture, société et services",
  E_DONNEE_GENERIQUE:"Données de référence",
  F_EAU:"Eau",
  G_FONCIER_SOL:"Foncier et sol",
  H_FORET:"Forêt",
  I_HABITAT_POLITIQUE_DE_LA_VILLE:"Habitat et politique de la ville",
  J_MER_LITTORAL:"Mer et littoral",
  K_NATURE_PAYSAGE_BIODIVERSITE:"Nature, paysage et biodiversité",
  L_NUISANCE:"Nuisances",
  M_RESEAU_ENERGIE_DIVERS:"Réseaux d'énergie et divers",
  N_RISQUE:"Risques",
  O_SITE_INDUSTRIEL_PRODUCTION:"Sites industriels et production",
  P_SOCIO_ECONOMIE:"Socio-économie",
  Q_TRANSPORTS_DEPLACEMENT:"Transports et déplacements",
  R_TRANSPORTS_INFRASTRUCTURE:"Infrastructures de transport",
  X_DONNEES_NON_SPATIALISEES:"Données non spatialisées"
};

GD.SOUS_RUB_INSPIRE = {
  A_AGRICULTURE:["Exploitations agricoles","Installations agricoles","Parcelles PAC","Pratiques culturales","Zonages agricoles"].sort(),
  B_AIR_CLIMAT:["Caractéristiques météorologiques","Conditions atmosphériques","Données climatiques","Émissions atmosphériques","Qualité de l'air"].sort(),
  C_AMENAGEMENT_URBANISME:["Bâtiments","Documents d'urbanisme","PLU/PLUi","SCOT","Utilisation des sols","Zones de gestion/restriction","Zonages réglementaires"].sort(),
  D_CULTURE_SOCIETE_SERVICE:["Équipements culturels","Patrimoine","Santé et sécurité","Services d'utilité publique","Services publics"].sort(),
  E_DONNEE_GENERIQUE:["Adresses","Altitude","Noms géographiques","Occupation des sols","Ortho-imagerie","Parcelles cadastrales","Systèmes de coordonnées","Systèmes de mailles","Unités administratives"].sort(),
  F_EAU:["Assainissement","Bassins versants","Captages","Caractéristiques océanographiques","Cours d'eau","Hydrographie","Zones humides"].sort(),
  G_FONCIER_SOL:["Droits du sol","MAJIC/PCI","Parcelles cadastrales","Propriété foncière","Servitudes","Sols"].sort(),
  H_FORET:["Essences","Gestion forestière","Massifs boisés","Occupation des sols forestiers","Risque incendie"].sort(),
  I_HABITAT_POLITIQUE_DE_LA_VILLE:["Bâtiments","Distribution de la population","IRIS","Logement","NPNRU","Quartiers prioritaires","Rénovation urbaine"].sort(),
  J_MER_LITTORAL:["Domaine public maritime","Érosion","Régions maritimes","Submersion","Trait de côte","Zones côtières"].sort(),
  K_NATURE_PAYSAGE_BIODIVERSITE:["Corridors écologiques","Habitats et biotopes","Natura 2000","Répartition des espèces","Régions biogéographiques","Sites protégés","Trames vertes/bleues","ZNIEFF"].sort(),
  L_NUISANCE:["Bruit","ICPE","Installations de suivi","Odeurs","Pollution lumineuse","Zones sensibles"].sort(),
  M_RESEAU_ENERGIE_DIVERS:["Chaleur","Énergies renouvelables","Gaz","PCAET","Réseaux électriques","Ressources énergétiques"].sort(),
  N_RISQUE:["Alerte","Incendie","Inondation","Mouvement de terrain","PPR","Vigilance","Zones à risque naturel"].sort(),
  O_SITE_INDUSTRIEL_PRODUCTION:["ICPE","Installations de production","Ressources minérales","Sites industriels","Zones d'activités"].sort(),
  P_SOCIO_ECONOMIE:["Bassins de vie","Distribution démographique","Emploi","INSEE","Revenus","Unités statistiques"].sort(),
  Q_TRANSPORTS_DEPLACEMENT:["Accessibilité","Flux","Mobilité douce","Pistes cyclables","Réseaux de transport","Transports en commun"].sort(),
  R_TRANSPORTS_INFRASTRUCTURE:["Capacité","Logistique","Ouvrages d'art","Réseaux de transport","Routes","Voies ferrées"].sort(),
  X_DONNEES_NON_SPATIALISEES:["Données tabulaires","Enrichissement attributaire","Géocodage","Qualité de données","Unités statistiques"].sort()
};

GD.OFFICIAL_SOUS_RUB = {
  A_AGRICULTURE:"Installations agricoles", B_AIR_CLIMAT:"Qualité de l'air",
  C_AMENAGEMENT_URBANISME:"Documents d'urbanisme", D_CULTURE_SOCIETE_SERVICE:"Équipements culturels",
  E_DONNEE_GENERIQUE:"Unités administratives", F_EAU:"Hydrographie",
  G_FONCIER_SOL:"Parcelles cadastrales", H_FORET:"Massifs boisés",
  I_HABITAT_POLITIQUE_DE_LA_VILLE:"Quartiers prioritaires", J_MER_LITTORAL:"Trait de côte",
  K_NATURE_PAYSAGE_BIODIVERSITE:"Corridors écologiques", L_NUISANCE:"Bruit",
  M_RESEAU_ENERGIE_DIVERS:"Réseaux électriques", N_RISQUE:"Inondation",
  O_SITE_INDUSTRIEL_PRODUCTION:"Sites industriels", P_SOCIO_ECONOMIE:"Emploi",
  Q_TRANSPORTS_DEPLACEMENT:"Mobilité douce", R_TRANSPORTS_INFRASTRUCTURE:"Routes",
  X_DONNEES_NON_SPATIALISEES:"Données tabulaires"
};

/* Mots-cles de detection de theme (requeteur). */
GD.KEYWORDS = {
    A_AGRICULTURE:["agriculture","pac","parcelle agricole","zan","prairie","culture","irrigation"],
    B_AIR_CLIMAT:["air","climat","co2","pm10","météo","qualité de l'air","pcaet"],
    C_AMENAGEMENT_URBANISME:["urbanisme","plu","plui","scot","zonage","aménagement"],
    F_EAU:["eau","hydrographique","captage","assainissement","zone humide","débit"],
    G_FONCIER_SOL:["foncier","cadastre","majic","parcelle","propriétaire","servitude"],
    H_FORET:["forêt","massif","boisé","essence","incendie","feu de forêt"],
    K_NATURE_PAYSAGE_BIODIVERSITE:["biodiversité","corridor","trame verte","trame bleue","espace naturel","zone protégée"],
    L_NUISANCE:["bruit","nuisance","pollution lumineuse","odeur","icpe"],
    N_RISQUE:["risque","inondation","ppr","vigilance","aléa","mouvement de terrain","submersion"],
    O_SITE_INDUSTRIEL_PRODUCTION:["icpe","industrie","site industriel","zone d'activités"],
    P_SOCIO_ECONOMIE:["socio-économie","chômage","revenu","emploi","démographie","insee"],
    Q_TRANSPORTS_DEPLACEMENT:["transport","mobilité","bus","vélo","piste cyclable","flux"],
    R_TRANSPORTS_INFRASTRUCTURE:["infrastructure","route","rail","voie ferrée","pont","tunnel"],
    X_DONNEES_NON_SPATIALISEES:["csv","excel","tableau","non spatialisé","géocoder","doublon"]
  };

/* Ordre d'affichage des rubriques (tri par libellé). */
GD.THEME_ORDER = Object.keys(GD.SOUS_RUB_INSPIRE).sort((a, b) => GD.RUBRIQUE_LABELS[a].localeCompare(GD.RUBRIQUE_LABELS[b]));

/* Prompts officiels : générés à partir des rubriques INSPIRE (jamais stockés, toujours présents). */
GD.BUILTIN_PROMPTS = GD.THEME_ORDER.map((k) => {
  const lbl = GD.RUBRIQUE_LABELS[k] || GD.SOUS_RUB_INSPIRE[k][0] || k;
  return {
    id: "builtin_" + k,
    title: `[Officiel] ${lbl}`,
    content: `Exemple de prompt pour la rubrique "${lbl}".\n\nGroupe : Géomaticien DDT(M), niveau BAC+3.\nEnvironnement : QGIS 3.x.\nObjectif : Analyser les données et produire des recommandations.\nDonnées : fichiers Excel et GeoPackage IGN en Lambert 93.\nRôle de l'IA : Expert géomaticien.\nAction : Analyser, détecter 3 situations critiques et proposer 3 mesures.\nFormat : CSV QGIS et synthèse de 200 mots.\nTonalité : Technique et réglementaire.`,
    rubrique: k,
    sousRubrique: GD.OFFICIAL_SOUS_RUB[k] || "",
    ia: "",
    author: "GEODRAFT",
    tags: GD.SOUS_RUB_INSPIRE[k].slice(0, 3).join(", "),
    official: true,
    stars: 5,
    uses: 0,
    createdAt: new Date().toISOString(),
  };
});
