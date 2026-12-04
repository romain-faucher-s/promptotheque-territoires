# Audit de sécurité — Promptothèque Territoire (V2)

Périmètre : `promptotheque_territoire_V2.html` (1 103 lignes) et `promptotheque_territoire.html` (1 553 lignes).
Résultat : **23 / 100** avant correctifs, **63 / 100** après (version `geodraft-v3`).

## 1. Score

| Domaine | Max | Avant | Après | Justification |
|---|---:|---:|---:|---|
| Authentification admin et mot de passe | 25 | 2 | 14 | Mot de passe par défaut supprimé, hash PBKDF2 + sel, verrouillage. Plafonné : la vérification reste côté navigateur. |
| Contrôle d'accès aux fonctions admin | 10 | 1 | 3 | L'espace `GD` reste accessible depuis la console. Un contrôle réel exige un serveur. |
| XSS et injections HTML / JS | 20 | 9 | 19 | Échappement systématique, plus aucun `onclick` avec donnée utilisateur, validation à la lecture. |
| Stockage local (LocalStorage) | 15 | 4 | 9 | Données normalisées et bornées, clé API non persistée. Plafonné : l'utilisateur peut modifier son propre stockage. |
| Fuites d'informations et confidentialité | 15 | 4 | 11 | Référent supprimé, clé API en session, CSV neutralisé. Reste l'envoi de données vers un tiers (OpenRouter). |
| Configuration navigateur (CSP, liens, cadrage) | 10 | 3 | 7 | CSP, `noopener`, `no-referrer`. Le clickjacking se corrige seulement côté serveur. |
| **Total** | **100** | **23** | **63** | |

**Lecture du score :** une application 100 % navigateur plafonne autour de 65–70. Au-delà, il faut un serveur (authentification, sessions, base partagée, en-têtes HTTP).

## 2. Constats

Lignes de référence : `promptotheque_territoire_V2.html`.

| ID | Gravité | Constat | Référence | Correctif v3 |
|---|---|---|---|---|
| F01 | **Critique** | Mot de passe administrateur par défaut `territoire2025` en clair dans le code, présent dans 2 fichiers. | l.516 | Aucun défaut. Premier accès = création (12 caractères minimum). Migration de l'ancien mot de passe. |
| F02 | **Critique** | Protection admin purement visuelle : `checkAdminPwd` masque des blocs. `resetLib`, `confirmDelete`, `exportLib`, `updatePromptInLib` sont globales et appelables depuis la console. | l.518-528 | Authentification réelle côté navigateur (hash), mutations protégées par verrouillage. **Limite** : sans serveur, contournable. |
| F03 | Élevée | Mot de passe admin stocké **en clair** dans `localStorage` (`ptqv2_admin_pwd`) et comparé côté client. | l.515-517 | PBKDF2-SHA256, 310 000 itérations, sel aléatoire. Migration automatique puis suppression de la valeur en clair. |
| F04 | Moyenne | Aucune limitation des tentatives de connexion. | l.518-527 | 5 échecs : blocage 30 secondes. |
| F05 | Élevée | **XSS par attribut** : identifiant injecté dans du JavaScript inline (`onclick="viewPromptById('${p.id}')"`, 38 `onclick`). L'échappement HTML ne protège pas les apostrophes. | l.661-662, 742-743, 788-790 | Délégation d'événements (`data-id`), identifiants validés par expression régulière et régénérés si invalides. |
| F06 | Élevée | **Données stockées non validées** : `stars` et `uses` sont lus tels quels. `"★".repeat(p.stars)` lève une `RangeError` si `stars` est négatif, et `new Date(b.createdAt)` sur une date invalide fausse le tri. | l.736, 784, 724 | `sanitize()` à chaque lecture et écriture : types, bornes, valeurs autorisées. |
| F07 | Moyenne | **Injection de formules CSV** : une cellule commençant par `=`, `+`, `-` ou `@` est interprétée par Excel. | l.917-925 | Préfixe apostrophe sur ces cellules. |
| F08 | Moyenne | **Clé API OpenRouter persistée** dans `localStorage` : lisible par tout script de la même origine et conservée indéfiniment. | l.943-945 | `sessionStorage` (effacé à la fermeture de l'onglet). |
| F09 | Moyenne | **Données envoyées à un tiers** (OpenRouter, modèle au choix) sans avertissement. | l.957-973 | Avertissement affiché sous le champ de clé. **Décision à valider** par la DSI / RSSI pour des données de services de l'État. |
| F10 | Moyenne | **Fuite de l'URL complète** : l'en-tête `HTTP-Referer` transmet `window.location.href` à OpenRouter. | l.962 | Supprimé. `<meta name="referrer" content="no-referrer">`. |
| F11 | Moyenne | **Absence de Content-Security-Policy** et 50 gestionnaires inline : impossible de bloquer un script injecté. | ensemble | CSP par balise `meta` (`script-src 'self'`, `connect-src` limité à OpenRouter), zéro gestionnaire inline, zéro script inline. |
| F12 | Faible | Liens externes `target="_blank"` sans `rel="noopener"`. | l.702 | `rel="noopener noreferrer"`. |
| F13 | Faible | **Clickjacking** : page encadrable. `frame-ancestors` / `X-Frame-Options` non activables par `meta`. | ensemble | Non corrigeable côté client (voir section 4). |
| F14 | Faible | **Diffusion de copies** : 2 fichiers contiennent le mot de passe par défaut. | dossier | Retirer les copies obsolètes. Changer le mot de passe sur chaque poste. |
| F15 | Faible | Faux sentiment de collaboration : stockage par navigateur. Les prompts officiels (générés) ne sont pas supprimables, mais rien n'est partagé entre agents. | l.588, 625-629 | Documenté. Le multi-utilisateur réel exige un backend. |
| F16 | Faible | Object URLs de téléchargement jamais libérées. | l.913, 922 | Révocation après téléchargement. |
| F17 | Faible | Stockage local limité (~5 Mo) ; les `textarea` n'ont pas de `maxlength`, contenu tronqué silencieusement. | l.256, 295 | `maxlength` aligné sur la limite de stockage (5 000 caractères). |

### Points positifs relevés

- Le rendu des données utilisateur passe par `escHtml` dans la plupart des cas (F05 concerne les identifiants en attribut, F06 la robustesse).
- Aucun `eval`, `new Function`, `document.write`.
- Aucune dépendance externe chargée (pas de CDN).
- Aucun backend : pas d'injection SQL ni de fuite côté serveur.

### Impact réel

Les prompts sont stockés **dans le navigateur de chaque utilisateur** : pas de base commune. Une faille ne permet pas de lire les prompts d'autres agents. Les risques réels sont :

1. l'envoi de contenus de travail à un tiers (F09) ;
2. la divulgation de la clé API (F08) ;
3. la fausse assurance que l'accès admin protège quelque chose (F01, F02, F03).

## 3. Vérification des correctifs

Auto-test exécuté dans Chrome (mode sans interface, via le protocole DevTools), sur la version `geodraft-v3` servie en HTTP local : **37 vérifications, 0 échec, aucune erreur console**.

| Test | Résultat |
|---|---|
| Chargement, 19 rubriques, 19 prompts officiels, 5 indicateurs | OK |
| Signature CSS (`--sha` / `--sig`) conservée | OK |
| Détection de thème (plusieurs rubriques) et sous-rubriques liées | OK |
| Injection `<img onerror>` et `<script>` : affichées comme texte, aucune exécution | OK |
| `stars` / `uses` non numériques ou négatifs normalisés ; rubrique invalide rejetée | OK |
| Favoris : ajout, filtre, affichage au tableau de bord | OK |
| Historique : enregistré à la consultation, affiché, effaçable | OK |
| Mode clair / sombre | OK |
| Prompt officiel non modifiable, non notable | OK |
| Admin : création du mot de passe, bon refusé/accepté, aucun mot de passe en clair, hash PBKDF2 | OK |
| Migration de l'ancien mot de passe en clair | OK |
| Verrouillage admin (panneau masqué) | OK |

Non testés : export JSON/CSV (téléchargement), appel réel à OpenRouter (nécessite une clé), verrouillage après 5 échecs. Node.js n'étant pas installé, aucune analyse statique n'a été menée avec un outil dédié.

## 4. Correctifs restant à décider (hors navigateur)

1. **Authentification serveur** : comptes nominatifs (annuaire ou SSO), sessions, rôles.
2. **Base de données partagée** pour la Promptothèque, avec journal des modifications.
3. **En-têtes HTTP** : `Content-Security-Policy: frame-ancestors 'none'`, `X-Frame-Options: DENY` (F13), `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`.
4. **Passerelle IA** : proxy interne gérant la clé API et filtrant les données, ou modèle hébergé en France (F08, F09).
5. **Action immédiate** : changer le mot de passe administrateur sur les postes utilisés et retirer `promptotheque_territoire.html` (copie obsolète, F01, F14).
