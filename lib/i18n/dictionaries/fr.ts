import type { Dictionary } from "./en";

const fr: Dictionary = {
  nav: {
    home: "ACCUEIL",
    new: "NOUVEAUTÉS",
    popular: "POPULAIRE",
    hardware: "MATÉRIEL",
    compare: "COMPARER",
    affiliates: "AFFILIÉS",
  },
  common: {
    buyNow: (price: string) => `ACHETER MAINTENANT — ${price} CAD`,
    changeVendorPrompt:
      "Changez l'une des marques ci-dessous pour comparer une autre paire :",
    comparisonSubtitle: "Comparaison de vapoteuses jetables — Canada",
    dataLastUpdated: (date: string) => `Données mises à jour le ${date}`,
    home: "Accueil",
    comparisons: "Comparaisons",
    puffs: "bouffées",
    mlLiquid: "mL de e-liquide",
    mahBattery: "mAh de batterie",
    flavours: "saveurs",
    notAvailable: "N/D",
  },
  attributes: {
    puffCount: "NOMBRE DE BOUFFÉES",
    ml: "ML",
    battery: "BATTERIE",
    price: "PRIX",
    pricePerPuff: "PRIX PAR BOUFFÉE",
    pricePerMl: "PRIX PAR ML",
    numberOfFlavours: "NOMBRE DE SAVEURS",
    features: "CARACTÉRISTIQUES",
    expertReview: "AVIS D'EXPERT",
  },
  combobox: {
    selectVendor: (which: "first" | "second") =>
      which === "first"
        ? "Sélectionner la première marque à comparer"
        : "Sélectionner la deuxième marque à comparer",
    toggleLabel: "Afficher la liste des marques",
    noMatch: (q: string) => `Aucune marque ne correspond à « ${q} ».`,
    loading: "Chargement...",
    scrollTopLabel: "Retour en haut",
    scrollTopText: "↑ Haut",
  },
  distribution: {
    cheaperThan: (pct: number) => `Moins cher que ~${pct}% des produits`,
    min: "Min",
    avg: "Moy",
    max: "Max",
  },
  browse: {
    title: "Toutes les comparaisons de vapoteuses jetables",
    subtitle: (count: number) =>
      `Parcourez ${count} comparaisons côte à côte pour chaque marque de vapoteuse jetable que nous offrons. Cliquez sur une comparaison pour voir les caractéristiques détaillées, les prix et notre verdict d'expert.`,
    metaDescription:
      "Parcourez toutes nos comparaisons de vapoteuses jetables : bouffées, prix et autonomie de la batterie pour chaque marque offerte au Canada.",
    searchPlaceholder: "Recherchez une marque, ex. STLTH ou Vice...",
    sortByBrand: "Par marque",
    sortRecentlyUpdated: "Récemment mises à jour",
    noMatches: (q: string) => `Aucune comparaison ne correspond à « ${q} ».`,
  },
  home: {
    title: "Outil de comparaison de vapoteuses jetables",
    subtitle:
      "Comparez le nombre de bouffées, l'autonomie de la batterie, le prix par bouffée et le choix de saveurs, côte à côte, pour chaque marque de vapoteuse jetable que nous offrons au Canada — afin de choisir la bonne avant d'acheter.",
    metaDescription:
      "Comparez les vapoteuses jetables côte à côte : bouffées, prix, autonomie de la batterie et plus, pour les meilleures marques disponibles au Canada.",
    searchPlaceholder: "Trouvez une comparaison, ex. STLTH vs Vice...",
    popularComparisons: "Comparaisons populaires",
    guideTitle: "Comment choisir la bonne vapoteuse jetable",
    guideParagraphs: [
      "Chaque comparaison sur cette page est construite à partir des caractéristiques réelles des vapoteuses jetables que nous vendons au Canada : nombre de bouffées, capacité en e-liquide (mL), taille de la batterie, choix de saveurs, prix, et les deux chiffres que la plupart des acheteurs ne voient jamais — le prix par bouffée et le prix par mL. Un appareil moins cher à l'achat peut facilement coûter plus cher sur sa durée de vie, et nos tableaux le montrent en un coup d'œil.",
      "Chaque face-à-face note les deux appareils sur sept critères. Un nombre plus élevé est préférable pour les bouffées, la capacité, la batterie et les saveurs; un nombre plus bas est préférable pour le prix, le prix par bouffée et le prix par mL. Le badge du gagnant indique la meilleure valeur sur chaque ligne, et le verdict résume le tout — mais le meilleur appareil pour vous dépend des critères qui comptent le plus à vos yeux, alors le tableau complet est toujours affiché, pas seulement le verdict.",
      "Commencez par les comparaisons populaires ci-dessus, ou parcourez toutes les comparaisons pour trouver votre appareil actuel et voir ce qui le surpasse. Une fois votre gagnant choisi, il est en stock chez New City Vapes, avec livraison gratuite sur les commandes de 100 $ et plus, partout au Canada.",
    ],
    browseAll: "Voir toutes les comparaisons →",
    noResults: (q: string) => `Aucune comparaison trouvée pour « ${q} ».`,
  },
  faqHeading: (v1: string, v2: string) => `FAQ rapide : ${v1} vs ${v2}`,
};

export default fr;
