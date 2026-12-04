# Assistant GEO-DRAFT 🧭

Générateur de prompts géomatiques au format **GEO-DRAFT** (G·E·O·D·R·A·F·T).
Application **autonome, hors ligne par défaut**, sans installation ni droits administrateur.

## Contenu

| Fichier | Rôle |
|---|---|
| `Assistant_GEO-DRAFT.html` | L'application complète (un seul fichier, aucune dépendance) |
| `Lancer_Assistant.bat` | Lanceur Windows : démarre un serveur local (persistance) puis ouvre l'app |

## Lancer

Double-cliquez sur **`Lancer_Assistant.bat`**.

- Si **Python** est présent : un petit serveur local (127.0.0.1:8791) démarre dans une fenêtre
  minimisée → la **bibliothèque et la clé API sont conservées** entre les sessions.
  Fermez cette fenêtre pour arrêter le serveur.
- Sinon : le fichier HTML s'ouvre directement. L'app fonctionne, mais Chromium (Edge/Chrome)
  interdit le stockage en `file://` → la bibliothèque n'est **pas** conservée entre les sessions.

> Vous pouvez aussi ouvrir `Assistant_GEO-DRAFT.html` à la main dans votre navigateur,
> ou le publier sur un intranet (aucun backend requis).

## Utilisation

1. **①** Décrivez votre besoin en une phrase, puis cliquez sur
   **« 🔍 Détecter le thème et pré-remplir »** : la rubrique INSPIRE est identifiée et les champs
   G/E/D/R/A/F/T sont proposés automatiquement.
2. **②** Ajustez les 8 champs GEO-DRAFT (ou saisissez-les librement).
3. **③** Copiez, exportez en `.txt`, ou sauvegardez dans votre bibliothèque.

Onglets complémentaires : **📚 Ma bibliothèque** (recherche, rechargement, export JSON),
**📖 Méthode GEO-DRAFT** (rappels et bonnes pratiques), **⚙️ Paramètres**.

## IA en ligne (optionnelle)

Par défaut, **aucun appel réseau** : le pré-remplissage fonctionne par règles locales.

Pour activer la génération par un LLM (OpenRouter) :
**⚙️ Paramètres** → saisir une clé API → **Enregistrer pour la session**.
Les boutons **✨ Générer avec l'IA** et **🪄 Améliorer** deviennent alors actifs.

> ⚠️ Les requêtes sont envoyées à `openrouter.ai`. **Ne saisissez jamais de données non publiques.**
> La clé n'est conservée que pendant la session du navigateur.

## Sécurité

- Aucune dépendance externe, aucun script tiers.
- Politique CSP restrictive : le seul domaine réseau autorisé est `https://openrouter.ai`.
- Données (bibliothèque, préférences, clé) stockées **uniquement sur le poste**.
- Aucun fichier de votre environnement existant n'est modifié.

## Contraintes respectées

- Cible INSPIRE : 19 rubriques, sous-rubriques et mots-clés issus de `geodraft-v3/js/data/themes.js`.
- Méthode et format des prompts alignés sur les jeux officiels
  (`prompts_risques_geo_draft.csv`, `Pack_PIAG_Promptotheque_Territoires/`).
- Charte visuelle reprise de `geodraft-v3` (indigo `#4f46e5`, thème sombre/clair).
