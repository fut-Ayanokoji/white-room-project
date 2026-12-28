# White-Room Project — Journal des changements

## Version 3 — catalogue enrichi et progression plus intelligente

- Conservation du socle PWA et de l’identité visuelle de la première version.
- Catalogue enrichi à **130 exercices**, dont davantage de mouvements sans matériel pour les muscles isolés et les petits groupes musculaires.
- Inventaire enrichi à **36 équipements** (supports, charges libres, résistances, cardio, football, accessoires et équilibre).
- Muscles principaux et secondaires séparés ; le filtre de génération se fonde sur les muscles principaux. Le Superman reste classé comme extension du dos et ne peut plus être sélectionné comme exercice principal d’une séance jambes.
- Filtrage des équipements réellement disponibles, y compris les alternatives explicites (haltères OU kettlebell, par exemple).
- Évaluation athlétique par expérience déclarée, endurance et coordination auto-évaluées et tests facultatifs. Le moteur ajuste niveau, volume, repos et complexité.
- Sélection locale plus variée : au plus deux exercices d’un même pattern et couverture prioritaire des muscles demandés. Les programmes comportent des phases d’adaptation, progression, intensification contrôlée et consolidation/décharge.
- Contexte IA Cloud enrichi avec le profil sportif, les tests, l’inventaire et l’historique récent. Les réponses Cloud sont validées contre le catalogue avant enregistrement local.
- Worker Cloudflare optionnel ; la clé API reste côté serveur. La génération Cloud doit être configurée séparément et entraîne des frais d’API.
- Démonstrations vectorielles animées par famille de mouvements. Ce sont des illustrations pédagogiques stylisées, pas des vidéos biomécaniques capturées.
- Huit palettes complètes avec contraste renforcé du thème futuriste cyan/violet.
- Migration des profils et données existants sans changer la clé de stockage locale.
- Cache PWA passé en v4 pour forcer le rechargement des ressources mises à jour sur les appareils Android.
