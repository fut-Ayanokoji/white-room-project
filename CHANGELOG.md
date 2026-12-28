# White-Room Project — Journal des changements

## Version 4 — Workers AI, santé et démonstrations de mouvements

- Conservation du socle PWA, des thèmes, de la clé de stockage locale et des données utilisateur de la V3.
- Remplacement de l'appel OpenAI par le binding Cloudflare Workers AI ; aucune clé OpenAI n'est nécessaire.
- Routes Worker distinctes pour génération sportive, analyse alimentaire par image, activation initiale du modèle Vision et recherche distante d'aliments.
- Limiteurs séparés par IP : OneShot, programmes, photos et recherche alimentaire ; les requêtes échouent proprement en cas de dépassement du quota ou d'indisponibilité cloud.
- Génération locale conservée en fallback ; séances et programmes générés restent enregistrés sur l'appareil pour une consultation hors ligne.
- Analyse photo de repas avec proposition d'aliments, portions et macros modifiables avant enregistrement.
- Catalogue local d'aliments élargi (dont plusieurs glaces, sorbets, desserts, produits laitiers, féculents, protéines, fruits, légumes et plats courants) et recherche distante Open Food Facts avec mise en cache locale.
- Créateur de séances personnelles : exercices, séries, répétitions ou durée, charges, repos, durée totale, sauvegarde de modèles et enregistrement d'une séance effectuée.
- Estimation indicative des calories des séances personnelles à partir du poids de profil, du contenu, du volume, des temps de repos et de la durée renseignée. Ce n'est pas une mesure physiologique.
- Démonstration de mouvement en mannequin stylisé à projection 3D (Canvas 2D) rendu par Canvas, avec animation par familles de mouvements et repères des principaux groupes musculaires. C'est une visualisation pédagogique simplifiée, pas une capture de mouvement précise ni une analyse biomécanique individualisée.
- Compteur de pas basé sur les événements de mouvement quand la PWA est ouverte, avec demande de permission lorsque le navigateur la requiert.
- Import manuel de pas depuis des exports CSV/JSON de podomètres compatibles.
- La synchronisation directe avec une application podomètre ou Health Connect en arrière-plan n'est pas fournie par la PWA web ; elle nécessitera une future passerelle Android native.
- Cache PWA passé en V5 pour recharger les nouveaux scripts et styles.

## Version 3 — catalogue enrichi et progression plus intelligente

- Conservation du socle PWA et de l'identité visuelle de la première version.
- Catalogue enrichi à 130 exercices, dont davantage de mouvements sans matériel pour les muscles isolés et les petits groupes musculaires.
- Inventaire enrichi à 36 équipements (supports, charges libres, résistances, cardio, football, accessoires et équilibre).
- Muscles principaux et secondaires séparés ; le filtre de génération se fonde sur les muscles principaux.
- Filtrage des équipements réellement disponibles, y compris les alternatives explicites.
- Évaluation athlétique par expérience déclarée, endurance et coordination auto-évaluées et tests facultatifs.
- Sélection locale plus variée et programmes progressifs.
- Huit palettes complètes avec contraste renforcé du thème futuriste cyan/violet.
