# Promptothèque Territoire v3

Catalogue thématique géomatique (19 rubriques INSPIRE) pour les DDT, DREAL et services SIG :
catalogue, requêteur, gestion des prompts, tableau de bord et administration.

Version refactorisée et durcie de `promptotheque_territoire_V2.html`.

## Lancer

```powershell
cd geodraft-v3
python -m http.server 8080 --bind 127.0.0.1
```

Puis ouvrir `http://127.0.0.1:8080/`.
Le premier accès à l'onglet **Admin** demande de créer le mot de passe administrateur (12 caractères minimum).

## Structure

```
index.html              Structure et politique CSP (aucun script inline)
css/app.css             Styles d'origine (signature conservée)
css/ui.css              Utilitaires, tableau de bord, thème clair
js/data/themes.js       Rubriques INSPIRE, mots-clés, prompts officiels
js/core/                utils, prefs, store, security
js/services/            theme (détection), ai (OpenRouter)
js/ui/                  common, dashboard, catalogue, requeteur, list, contribuer, admin
js/main.js              Délégation d'événements et démarrage
docs/AUDIT_SECURITE.md  Audit, score (23 → 63 / 100) et correctifs
docs/ARCHITECTURE.md    Architecture avant / après, fichiers, changements
```

## Fonctionnalités

- **Tableau de bord** : indicateurs (prompts, couverture INSPIRE, utilisations, note moyenne, favoris), prompts les plus utilisés, répartition par rubrique, favoris et historique récent.
- **Catalogue** : 19 rubriques avec icônes, sous-thèmes INSPIRE et prompts dépliables.
- **Requêteur** : détection du thème par mots-clés, sous-thèmes associés, appel direct à OpenRouter (modèle au choix).
- **Tous les prompts** : recherche instantanée, filtres (rubrique, IA, favoris), tris (date, A–Z, utilisations, note).
- **Favoris et historique** : propres à chaque profil.
- **Mode sombre / clair** : bascule persistée.
- **Admin** : statistiques, export JSON/CSV des prompts utilisateur, gestion et réinitialisation.

## Points à connaître

- Les données restent dans le navigateur (`localStorage`). La Promptothèque est liée à l'adresse du site : changer d'adresse (`file://` vers `http://…`, ou un autre port) ouvre une base vide.
- Le **multi-utilisateur est local** : chaque profil a ses favoris et son historique, mais les prompts ne sont pas partagés entre agents. Un partage réel exige un serveur.
- Le mot de passe `territoire2025` de l'ancienne version n'est plus accepté ; s'il avait été changé, il est migré automatiquement.
- La clé API OpenRouter n'est conservée que pendant la session du navigateur.
- Les requêtes de l'onglet « Interroger l'IA en direct » sont envoyées à OpenRouter : **ne pas y saisir de données non publiques**.
- Ouvrir `index.html` directement (`file://`) est déconseillé : utiliser un serveur HTTP, interne de préférence en HTTPS.
