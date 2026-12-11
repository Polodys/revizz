const CACHE_NAME = "revizz-v6-2";
const CACHE_PREFIX = "revizz-";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./assets/icons/icon-rz-192.png",
  "./assets/icons/icon-rz-512.png",
  "./quiz-catalog.js",
  "./data/maths-2de/algo-prog/algo-prog.json",
  "./data/maths-2de/automatismes/automatismes.json",
  "./data/maths-2de/fonctions/fonctions-generalites.json",
  "./data/maths-2de/fonctions/fonctions-reference.json",
  "./data/maths-2de/fonctions/fonctions-variations.json",
  "./data/maths-2de/geometrie/droites-plan.json",
  "./data/maths-2de/geometrie/geometrie-plane.json",
  "./data/maths-2de/geometrie/vecteurs.json",
  "./data/maths-2de/nombres-et-calculs-algebre/algebre.json",
  "./data/maths-2de/nombres-et-calculs-algebre/arithmetique.json",
  "./data/maths-2de/nombres-et-calculs-algebre/nombres-reels.json",
  "./data/maths-2de/stats-et-proba/echantillonnage.json",
  "./data/maths-2de/stats-et-proba/info-chiffree.json",
  "./data/maths-2de/stats-et-proba/probabilites.json",
  "./data/maths-2de/stats-et-proba/statistiques.json",
  "./data/maths-2de/vocabulaire-ens-et-logique/ens-logique.json",
  "./data/maths-3e/algorithmique-programmation.json",
  "./data/maths-3e/automatismes.json",
  "./data/maths-3e/donnees-fonctions.json",
  "./data/maths-3e/espace-geometrie.json",
  "./data/maths-3e/grandeurs-mesures.json",
  "./data/maths-3e/nombres-calculs.json",
  "./data/phys-chimie-2de/matiere/matiere-macro-micro.json",
  "./data/phys-chimie-2de/matiere/transfo-energie.json",
  "./data/phys-chimie-2de/mvt-interactions/mvt-action.json",
  "./data/phys-chimie-2de/mvt-interactions/mvt-decrire.json",
  "./data/phys-chimie-2de/mvt-interactions/mvt-inertie.json",
  "./data/phys-chimie-2de/ondes-signaux/capteurs.json",
  "./data/phys-chimie-2de/ondes-signaux/son.json",
  "./data/phys-chimie-2de/ondes-signaux/vision.json",
  "./data/phys-chimie-3e/electricite.json",
  "./data/phys-chimie-3e/energie.json",
  "./data/phys-chimie-3e/mvts-et-interactions.json",
  "./data/phys-chimie-3e/org-transfo-matiere.json",
  "./data/svt-2de/agro-dev-durable.json",
  "./data/svt-2de/biodiv-evol.json",
  "./data/svt-2de/geosciences-paysages.json",
  "./data/svt-2de/microorg-sante.json",
  "./data/svt-2de/orga-vivant.json",
  "./data/svt-2de/procrea-sex-humaine.json",
  "./data/svt-2de/terre-vie-org-vivant.json"
];

// INSTALLATION
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }),
  );
});

// MESSAGE : activation à la demande
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING" && event.source?.id) {
    event.waitUntil(self.skipWaiting());
  }
});

// ACTIVATION
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter(
              (name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME,
            )
            .map((name) => caches.delete(name)),
        );
      })
      .then(() => self.clients.claim()),
  );
});

// FETCH : stratégie Stale-While-Revalidate unifiée
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  const isNavigate = request.mode === "navigate";

  const isStatic = STATIC_ASSETS.some((asset) => {
    const assetURL = new URL(asset, self.registration.scope).pathname;
    return url.pathname === assetURL;
  });

  if (!isNavigate && !isStatic) {
    return;
  }

  const cachePromise = caches.open(CACHE_NAME);

  // Mise à jour réseau en arrière-plan
  const fetchPromise = cachePromise.then(async (cache) => {
    const response = await fetch(request);

    if (response.ok && response.type === "basic") {
      try {
        await cache.put(request, response.clone());
      } catch (error) {
        // Un échec de mise en cache ne bloque pas la réponse réseau.
      }
    }

    return response;
  });

  // Le navigateur doit attendre la fin de la mise à jour du cache.
  event.waitUntil(fetchPromise.catch(() => {}));

  event.respondWith(
    (async () => {
      const cache = await cachePromise;
      const cachedResponse = await cache.match(request);

      // Si la ressource est en cache, on la sert immédiatement.
      if (cachedResponse) {
        return cachedResponse;
      }

      // Sinon, on attend la réponse réseau
      try {
        return await fetchPromise;
      } catch (error) {
        // Secours hors ligne pour les navigations
        if (isNavigate) {
          const fallback = await cache.match(
            new URL("./index.html", self.registration.scope).href,
          );

          if (fallback) return fallback;
        }

        return Response.error();
      }
    })(),
  );
});
