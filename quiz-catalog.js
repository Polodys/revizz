const dataFile = (path) => new URL(`./data/${path}`, import.meta.url).href;

export const quizCatalog = [
    {
        id: "maths-2de",
        label: "Mathématiques - 2de",
        topics: [
            // Fonctions
            {
                id: "maths-2de-fonctions-generalites",
                label: "Fonctions - Généralités et représentations",
                file: dataFile("maths-2de/fonctions/fonctions-generalites.json")
            },
            {
                id: "maths-2de-fonctions-reference",
                label: "Fonctions - Fonctions de référence",
                file: dataFile("maths-2de/fonctions/fonctions-reference.json")
            },
            {
                id: "maths-2de-fonctions-variations",
                label: "Fonctions - Variations et extremums",
                file: dataFile("maths-2de/fonctions/fonctions-variations.json")
            },
            // Géométrie
            {
                id: "maths-2de-droites-plan",
                label: "Géométrie - Droites du plan",
                file: dataFile("maths-2de/geometrie/droites-plan.json")
            },
            {
                id: "maths-2de-geometrie-plane",
                label: "Géométrie - Configurations, repérage, projeté orthogonal et trigonométrie",
                file: dataFile("maths-2de/geometrie/geometrie-plane.json")
            },
            {
                id: "maths-2de-vecteurs",
                label: "Géométrie - Vecteurs du plan",
                file: dataFile("maths-2de/geometrie/vecteurs.json")
            },
            // Nombres et calculs
            {
                id: "maths-2de-algebre",
                label: "Nombres et calculs - Algèbre",
                file: dataFile("maths-2de/nombres-et-calculs-algebre/algebre.json")
            },
            {
                id: "maths-2de-arithmetique",
                label: "Nombres et calculs - Arithmétique",
                file: dataFile("maths-2de/nombres-et-calculs-algebre/arithmetique.json")
            },
            {
                id: "maths-2de-nombres-reels",
                label: "Nombres et calculs - Nombres réels",
                file: dataFile("maths-2de/nombres-et-calculs-algebre/nombres-reels.json")
            }
        ]
    },
    {
        id: "maths-3e",
        label: "Mathématiques - 3e",
        topics: [
            {
                id: "maths-3e-automatismes",
                label: "Automatismes",
                file: dataFile("maths-3e/automatismes.json")
            },
            {
                id: "maths-3e-nombres-calculs",
                label: "Nombres et calculs",
                file: dataFile("maths-3e/nombres-calculs.json")
            },
            {
                id: "maths-3e-donnees-fonctions",
                label: "Organisation et gestion de données, fonctions",
                file: dataFile("maths-3e/donnees-fonctions.json")
            },
            {
                id: "maths-3e-grandeurs-mesures",
                label: "Grandeurs et mesures",
                file: dataFile("maths-3e/grandeurs-mesures.json")
            },
            {
                id: "maths-3e-espace-geometrie",
                label: "Espace et géométrie",
                file: dataFile("maths-3e/espace-geometrie.json")
            },
            {
                id: "maths-3e-algorithmique-programmation",
                label: "Algorithmique et programmation",
                file: dataFile("maths-3e/algorithmique-programmation.json")
            }
        ]
    },
    {
        id: "phys-chimie-2de",
        label: "Physique-Chimie - 2de",
        topics: [
            {
                id: "pc-2de-matiere-macro-micro",
                label: "Matière - Constitution aux échelles macro et microscopiques",
                file: dataFile("phys-chimie-2de/matiere/matiere-macro-micro.json")
            },
            {
                id: "pc-2de-matiere-transfo-energie",
                label: "Matière - Transformations et transfert d'énergie",
                file: dataFile("phys-chimie-2de/matiere/transfo-energie.json")
            },
            {
                id: "pc-2de-mvt-action",
                label: "Mouvement et interactions - Modéliser une action sur un système",
                file: dataFile("phys-chimie-2de/mvt-interactions/mvt-action.json")
            },
            {
                id: "pc-2de-mvt-decrire",
                label: "Mouvement et interactions - Décrire un mouvement",
                file: dataFile("phys-chimie-2de/mvt-interactions/mvt-decrire.json")
            },
            {
                id: "pc-2de-mvt-inertie",
                label: "Mouvement et interactions - Principe d'inertie",
                file: dataFile("phys-chimie-2de/mvt-interactions/mvt-inertie.json")
            },
            {
                id: "pc-2de-ondes-signaux-son",
                label: "Ondes et signaux - Son",
                file: dataFile("phys-chimie-2de/ondes-signaux/son.json")
            },
            {
                id: "pc-2de-ondes-vision-image",
                label: "Ondes et signaux - Vision et image",
                file: dataFile("phys-chimie-2de/ondes-signaux/vision.json")
            },
            {
                id: "pc-2de-ondes-signaux-capteurs",
                label: "Ondes et signaux - Signaux et capteurs",
                file: dataFile("phys-chimie-2de/ondes-signaux/capteurs.json")
            }
        ]
    },
    {
        id: "phys-chimie-3e",
        label: "Physique-Chimie - 3e",
        topics: [
            {
                id: "phys-chimie-3e-phys-chimie-3e-electricite",
                label: "Electricité",
                file: dataFile("phys-chimie-3e/electricite.json")
            },
            {
                id: "phys-chimie-3e-energie",
                label: "Energie",
                file: dataFile("phys-chimie-3e/energie.json")
            },
            {
                id: "phys-chimie-3e-mvts-et-interactions",
                label: "Mouvements et interactions",
                file: dataFile("phys-chimie-3e/mvts-et-interactions.json")
            },
            {
                id: "phys-chimie-3e-org-transfo-matiere",
                label: "Organisation et transformation de la matière",
                file: dataFile("phys-chimie-3e/org-transfo-matiere.json")
            }
        ]
    },
    {
        id: "svt-2de",
        label: "Sciences de la Vie et de la Terre - 2de",
        topics: [
            {
                id: "svt-2de-terre-vie-org-vivant",
                label: "La Terre, la vie et l'organisation du vivant",
                file: dataFile("svt-2de/terre-vie-org-vivant.json")
            }
        ]
    }
];