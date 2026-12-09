const dataFile = (path) => new URL(`./data/${path}`, import.meta.url).href;

export const quizCatalog = [
  {
    id: "maths-2de",
    label: "Mathématiques - 2de",
    topics: [
      // Algorithmique et programmation
      {
        id: "maths-2de-algo-prog",
        label: "Algorithmique et programmation",
        file: dataFile("maths-2de/algo-prog/algo-prog.json"),
      },
      // Automatismes
      {
        id: "maths-2de-automatismes",
        label: "Automatismes",
        file: dataFile("maths-2de/automatismes/automatismes.json"),
      },
      // Fonctions
      {
        id: "maths-2de-fonctions-generalites",
        label: "Fonctions - Généralités et représentations",
        file: dataFile("maths-2de/fonctions/fonctions-generalites.json"),
      },
      {
        id: "maths-2de-fonctions-reference",
        label: "Fonctions - Fonctions de référence",
        file: dataFile("maths-2de/fonctions/fonctions-reference.json"),
      },
      {
        id: "maths-2de-fonctions-variations",
        label: "Fonctions - Variations et extremums",
        file: dataFile("maths-2de/fonctions/fonctions-variations.json"),
      },
      // Géométrie
      {
        id: "maths-2de-droites-plan",
        label: "Géométrie - Droites du plan",
        file: dataFile("maths-2de/geometrie/droites-plan.json"),
      },
      {
        id: "maths-2de-geometrie-plane",
        label:
          "Géométrie - Configurations, repérage, projeté orthogonal et trigonométrie",
        file: dataFile("maths-2de/geometrie/geometrie-plane.json"),
      },
      {
        id: "maths-2de-vecteurs",
        label: "Géométrie - Vecteurs du plan",
        file: dataFile("maths-2de/geometrie/vecteurs.json"),
      },
      // Nombres et calculs
      {
        id: "maths-2de-algebre",
        label: "Nombres et calculs - Algèbre",
        file: dataFile("maths-2de/nombres-et-calculs-algebre/algebre.json"),
      },
      {
        id: "maths-2de-arithmetique",
        label: "Nombres et calculs - Arithmétique",
        file: dataFile(
          "maths-2de/nombres-et-calculs-algebre/arithmetique.json",
        ),
      },
      {
        id: "maths-2de-nombres-reels",
        label: "Nombres et calculs - Nombres réels",
        file: dataFile(
          "maths-2de/nombres-et-calculs-algebre/nombres-reels.json",
        ),
      },
      // Statistiques et probabilités
      {
        id: "maths-2de-echantillonnage",
        label: "Statistiques et probabilités - Echantillonnage",
        file: dataFile("maths-2de/stats-et-proba/echantillonnage.json"),
      },
      {
        id: "maths-2de-info-chiffree",
        label: "Statistiques et probabilités - Information chiffrée",
        file: dataFile("maths-2de/stats-et-proba/info-chiffree.json"),
      },
      {
        id: "maths-2de-probabilites",
        label: "Statistiques et probabilités - Probabilités",
        file: dataFile("maths-2de/stats-et-proba/probabilites.json"),
      },
      {
        id: "maths-2de-statistiques",
        label: "Statistiques et probabilités - Statistiques",
        file: dataFile("maths-2de/stats-et-proba/statistiques.json"),
      },
      // Vocabulaire ensembliste et logique
      {
        id: "maths-2de-ens-logique",
        label: "Vocabulaire ensembliste et logique",
        file: dataFile(
          "maths-2de/vocabulaire-ens-et-logique/ens-logique.json",
        ),
      }
    ],
  },
  {
    id: "maths-3e",
    label: "Mathématiques - 3e",
    topics: [
      {
        id: "maths-3e-automatismes",
        label: "Automatismes",
        file: dataFile("maths-3e/automatismes.json"),
      },
      {
        id: "maths-3e-nombres-calculs",
        label: "Nombres et calculs",
        file: dataFile("maths-3e/nombres-calculs.json"),
      },
      {
        id: "maths-3e-donnees-fonctions",
        label: "Organisation et gestion de données, fonctions",
        file: dataFile("maths-3e/donnees-fonctions.json"),
      },
      {
        id: "maths-3e-grandeurs-mesures",
        label: "Grandeurs et mesures",
        file: dataFile("maths-3e/grandeurs-mesures.json"),
      },
      {
        id: "maths-3e-espace-geometrie",
        label: "Espace et géométrie",
        file: dataFile("maths-3e/espace-geometrie.json"),
      },
      {
        id: "maths-3e-algorithmique-programmation",
        label: "Algorithmique et programmation",
        file: dataFile("maths-3e/algorithmique-programmation.json"),
      },
    ],
  },
  {
    id: "phys-chimie-2de",
    label: "Physique-Chimie - 2de",
    topics: [
      {
        id: "pc-2de-matiere-macro-micro",
        label: "Matière - Constitution aux échelles macro et microscopiques",
        file: dataFile("phys-chimie-2de/matiere/matiere-macro-micro.json"),
      },
      {
        id: "pc-2de-matiere-transfo-energie",
        label: "Matière - Transformations et transfert d'énergie",
        file: dataFile("phys-chimie-2de/matiere/transfo-energie.json"),
      },
      {
        id: "pc-2de-mvt-action",
        label:
          "Mouvement et interactions - Modéliser une action sur un système",
        file: dataFile("phys-chimie-2de/mvt-interactions/mvt-action.json"),
      },
      {
        id: "pc-2de-mvt-decrire",
        label: "Mouvement et interactions - Décrire un mouvement",
        file: dataFile("phys-chimie-2de/mvt-interactions/mvt-decrire.json"),
      },
      {
        id: "pc-2de-mvt-inertie",
        label: "Mouvement et interactions - Principe d'inertie",
        file: dataFile("phys-chimie-2de/mvt-interactions/mvt-inertie.json"),
      },
      {
        id: "pc-2de-ondes-signaux-son",
        label: "Ondes et signaux - Son",
        file: dataFile("phys-chimie-2de/ondes-signaux/son.json"),
      },
      {
        id: "pc-2de-ondes-vision-image",
        label: "Ondes et signaux - Vision et image",
        file: dataFile("phys-chimie-2de/ondes-signaux/vision.json"),
      },
      {
        id: "pc-2de-ondes-signaux-capteurs",
        label: "Ondes et signaux - Signaux et capteurs",
        file: dataFile("phys-chimie-2de/ondes-signaux/capteurs.json"),
      },
    ],
  },
  {
    id: "phys-chimie-3e",
    label: "Physique-Chimie - 3e",
    topics: [
      {
        id: "phys-chimie-3e-phys-chimie-3e-electricite",
        label: "Electricité",
        file: dataFile("phys-chimie-3e/electricite.json"),
      },
      {
        id: "phys-chimie-3e-energie",
        label: "Energie",
        file: dataFile("phys-chimie-3e/energie.json"),
      },
      {
        id: "phys-chimie-3e-mvts-et-interactions",
        label: "Mouvements et interactions",
        file: dataFile("phys-chimie-3e/mvts-et-interactions.json"),
      },
      {
        id: "phys-chimie-3e-org-transfo-matiere",
        label: "Organisation et transformation de la matière",
        file: dataFile("phys-chimie-3e/org-transfo-matiere.json"),
      },
    ],
  },
  {
    id: "svt-2de",
    label: "Sciences de la Vie et de la Terre - 2de",
    topics: [
      // La Terre, la vie et l'organisation du vivant
      {
        id: "svt-2de-terre-vie-org-vivant",
        label: "La Terre, la vie et l'organisation du vivant",
        file: dataFile("svt-2de/terre-vie-org-vivant.json"),
      },
      {
        id: "svt-2de-orga-vivant",
        label: "L'organisation fonctionnelle du vivant",
        file: dataFile("svt-2de/orga-vivant.json"),
      },
      {
        id: "svt-2de-biodiv-evol",
        label: "Biodiversité, résultat et étape de l'évolution",
        file: dataFile("svt-2de/biodiv-evol.json"),
      },
      // Les enjeux contemporains de la planète
      {
        id: "svt-2de-geosciences-paysages",
        label: "Géosciences et dynamique des paysages",
        file: dataFile("svt-2de/geosciences-paysages.json"),
      },
      {
        id: "svt-2de-agro-dev-durable",
        label: "Agrosystèmes et développement durable",
        file: dataFile("svt-2de/agro-dev-durable.json"),
      },
      // Corps humain et santé
      {
        id: "svt-2de-procrea-sex-humaine",
        label: "Procréation et sexualité humaine",
        file: dataFile("svt-2de/procrea-sex-humaine.json"),
      },
      {
        id: "svt-2de-microorg-sante",
        label: "Microorganismes et santé",
        file: dataFile("svt-2de/microorg-sante.json"),
      },
    ],
  },
];
