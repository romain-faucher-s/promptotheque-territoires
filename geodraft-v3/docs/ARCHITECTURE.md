# Architecture — Promptothèque Territoire v3

## 1. Architecture actuelle (`promptotheque_territoire_V2.html`, 1 103 lignes)

| Bloc | Lignes | Rôle |
|---|---:|---|
| CSS inline | 8-228 (221) | Styles, dont plusieurs blocs dupliqués. |
| HTML + gestionnaires inline | 231-510 (280) | 3 modales, 5 onglets, 50 gestionnaires `onclick` / `oninput`. |
| JavaScript | 512-1101 (590) | 53 fonctions globales : mot de passe, données, stockage, catalogue, liste, admin, requêteur, détection, export, utilitaires. |

### Problèmes relevés

- **Monolithe** : une seule portée globale (53 fonctions dans `window`).
- **Gestionnaires inline** (50, dont 38 `onclick`) : interdisent une CSP stricte et imposent d'injecter des identifiants dans du JavaScript (F05).
- **Duplication** :
  - quatre listes d'IA recopiées en HTML ;
  - trois remplissages de `<select>` de rubriques ;
  - deux formulaires de saisie quasi identiques (modale et onglet Contribuer) ;
  - des styles écrits en dur dans le HTML et dans le JS (`style="…"`), doublonnant le CSS.
- **Aucune validation** des données lues dans `localStorage` (F06).
- **Styles inline** : plus de 80 attributs `style=` empêchent tout thème centralisé (d'où l'absence de mode clair).

## 2. Architecture recommandée (appliquée dans `geodraft-v3/`)

Trois couches plus un point d'entrée, chargés en scripts classiques (utilisable sans outil de build) :

```
Données        js/data/themes.js          Données pures (rubriques, mots-clés, prompts officiels)
Noyau          js/core/*.js               Utilitaires, préférences, stockage, sécurité
Services       js/services/*.js           Détection de thème, appel OpenRouter
Interface      js/ui/*.js                 Un module par onglet ou panneau
Point d'entrée js/main.js                 Délégation d'événements et initialisation
```

Principes :

- **Un espace de noms unique** `GD` (au lieu de 53 fonctions globales).
- **Délégation d'événements** : `data-action="nom"` traité par un unique écouteur dans `main.js`. Zéro gestionnaire inline.
- **Données normalisées à la frontière** : `store.sanitize()` valide chaque enregistrement lu ou écrit.
- **Rendu par fonctions pures** : `card()`, `row()`, etc. reçoivent des données et retournent du HTML échappé.
- **Événements** `gd:change` (prompts) et `gd:prefs` (profil, thème, favoris, historique) : les vues se rafraîchissent sans appels manuels.
- **Thème centralisé** : les styles passent du HTML/JS vers `css/ui.css`, ce qui permet le mode clair.

## 3. Fichiers

| Fichier | Rôle | Remplace (original V2) |
|---|---|---|
| `index.html` | Structure, CSP, zéro script inline | HTML l.231-510 |
| `css/app.css` | Styles historiques, extraits à l'identique (signature `--sha`/`--sig` conservée) | CSS l.8-228 |
| `css/ui.css` | Utilitaires, tableau de bord, thème clair | (nouveau) |
| `js/data/themes.js` | Rubriques, libellés, icônes, sous-rubriques, mots-clés, prompts officiels | l.533-623, l.1001-1016 |
| `js/core/utils.js` | `$`, échappement, identifiants, toasts, modales, copie, téléchargement, debounce | l.932-941 |
| `js/core/prefs.js` | Profil, thème, favoris, historique | (nouveau) |
| `js/core/store.js` | Stockage des prompts, normalisation, bibliothèque effective | l.588-629 |
| `js/core/security.js` | Hash PBKDF2 du mot de passe admin, migration | l.515-517 |
| `js/services/theme.js` | Détection de thème, libellés, icônes, URL IA | l.999-1019, l.939 |
| `js/services/ai.js` | Appel OpenRouter (modèle paramétrable), délai d'expiration | l.943-982 |
| `js/ui/common.js` | Onglets, sélecteurs liés, tags rapides, fiche prompt, favoris, thème | l.984-994, l.1068-1070 |
| `js/ui/dashboard.js` | Tableau de bord (nouvelle fonctionnalité) | (nouveau) |
| `js/ui/catalogue.js` | Catalogue des rubriques | l.638-705 |
| `js/ui/requeteur.js` | Détection de thème et appel IA | l.1021-1046, l.943-982 |
| `js/ui/list.js` | Vue liste, filtres, tri, notes, favoris | l.713-758, l.1051-1066 |
| `js/ui/contribuer.js` | Ajout de prompt (modale et onglet) | l.871-905 |
| `js/ui/admin.js` | Connexion, statistiques, tableau, édition, export, réinitialisation | l.518-528, l.763-812, l.910-927 |
| `js/main.js` | Délégation d'événements et démarrage | l.1075-1101 |
| `docs/AUDIT_SECURITE.md` | Audit, score et correctifs | (nouveau) |
| `docs/ARCHITECTURE.md` | Ce document | (nouveau) |
| `README.md` | Notice d'utilisation | (nouveau) |

Les fichiers d'origine ne sont pas modifiés.

## 4. Fonctionnalités professionnelles ajoutées

| Fonction | État | Mise en œuvre |
|---|---|---|
| Tableau de bord moderne | ✔ | Onglet par défaut : indicateurs, barres, favoris, historique. |
| Statistiques avancées | ✔ | Utilisations, note moyenne, couverture des rubriques, top 8. |
| Recherche instantanée | ✔ | Recherche temporisée sur le catalogue et la liste. |
| Gestion des favoris | ✔ | Étoile sur chaque carte et fiche, filtre « Favoris », section dédiée. |
| Historique des prompts | ✔ | Consultation et copie enregistrées, 50 derniers, effaçable. |
| Prompts récents | ✔ | Historique affiché sur le tableau de bord. |
| Mode sombre / clair | ✔ | Bascule persistée, variables CSS (`css/ui.css`). |
| Gestion multi-utilisateur | ⚠ Partielle | Profils locaux : chaque profil a ses favoris et son historique. **Un partage réel entre agents exige un serveur** (base commune, comptes, rôles). |
| Indicateurs visuels modernes | ✔ | Cartes KPI, barres de progression, badges INSPIRE. |

## 5. Changements de comportement (volontaires)

Le fonctionnement visible est conservé, sauf les points ci-dessous.

| # | Avant | Après | Motif |
|---|---|---|---|
| 1 | Mot de passe admin par défaut `territoire2025` | Premier accès = création (12 caractères minimum) | F01 |
| 2 | Mot de passe stocké en clair | Hash PBKDF2 ; ancien mot de passe migré automatiquement | F03 |
| 3 | Tentatives illimitées | 5 échecs : blocage 30 secondes | F04 |
| 4 | Clé API conservée entre sessions | Conservée pendant la session (`sessionStorage`) | F08 |
| 5 | Aucun avertissement sur l'envoi vers OpenRouter | Avertissement affiché sous le champ de clé | F09 |
| 6 | En-tête `HTTP-Referer` envoyé | Non envoyé | F10 |
| 7 | Export CSV brut | Cellules commençant par `= + - @` préfixées d'une apostrophe | F07 |
| 8 | Export JSON/CSV de toute la bibliothèque (officiels inclus) | Export des seuls prompts utilisateur (les officiels sont toujours régénérés) | Évite les doublons à la réimportation |
| 9 | Bouton « Déconnexion » | Bouton « Verrouiller » (même effet) | Clarté |
| 10 | Édition / suppression affichées aussi pour les prompts officiels (sans effet) | Affichées uniquement pour les prompts utilisateur | Supprime des boutons inopérants |
| 11 | Bloc « Recherche Web » et sélecteur de modèle hors requêteur | Supprimés / regroupés dans le requêteur | Code mort et lisibilité |
| 12 | Formulaire Contribuer : « Importer depuis le Requéteur » | Supprimé | Lien mort dans la V2 |

Cohérence des données : les clés `localStorage` sont inchangées (`ptqv2_prompts`, `ptqv2_admin_pwd` migré). Les prompts déjà enregistrés restent disponibles.

## 6. Mesure du refactoring

| Indicateur | Original V2 | v3 |
|---|---:|---:|
| Fichiers | 1 (+ 1 copie) | 18 |
| Lignes JavaScript hors données | ≈ 590 | ≈ 1 246 |
| Fonctions globales (`window`) | 53 | 0 (tout passe par `GD`) |
| Gestionnaires inline | 50 | 0 |
| Listes d'IA écrites à la main en HTML | 4 | 0 (générées depuis `GD.theme.IA_LIST`) |
| Fonctions de remplissage de liste dupliquées | 3 | 1 (`GD.common.fillRubriqueSelect`) |

**Le volume de code augmente** (environ ×2). Ce surcroît vient de la mise en forme (une instruction par ligne), de la validation des données, de la sécurité et des fonctionnalités du tableau de bord — pas de la logique métier, inchangée. Le gain porte sur la clarté, la sécurité et la suppression des doublons, pas sur le nombre de lignes.

## 7. Exploitation

- Servir le dossier sur un serveur interne, en HTTPS : `python -m http.server 8080`, IIS, Nginx ou Apache.
- Ouvrir `index.html` par double-clic (`file://`) est déconseillé : certains navigateurs appliquent la CSP et `crypto.subtle` de façon restrictive.
- Navigateurs récents requis (`Object.hasOwn`, `crypto.subtle`).
