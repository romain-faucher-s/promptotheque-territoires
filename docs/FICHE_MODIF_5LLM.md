# Fiche explicative — Modification du comparateur 3→5 LLM

## Objectif

Adapter le fichier `comparatif_3llm.html` (3 modèles max) en `comparatif_5llm_piag.html` (5 modèles max, compatibles PIAG), en une seule colonne horizontale pour visualiser les 5 réponses côte à côte.

## Outils utilisés

| Outil | Rôle |
|---|---|
| **Claude (Kilo)** | Agent IA ayant réalisé les modifications |
| **VS Code** | Éditeur de code sur le poste |
| **OpenRouter** | API passe-relle LLM (`api/v1/chat/completions`) |
| **Navigateur Web** | Exécution du HTML/JS final |
| **odfpy** | Bibliothèque Python pour génération du rapport ODT |
| **Windows PowerShell** | Exécution des commandes de copie et vérification |

## Méthode

### 1. Analyse de l'existant
Lecture du fichier `comparatif_3llm.html` (1874 lignes) pour comprendre :
- Structure HTML/CSS/JS monofichier
- Fonctionnement du comparateur LLM (ligne 1558→1756)
- Mécanisme de sélection des modèles, d'appel API et de notation

### 2. Modifications apportées

#### a. Liste des modèles (`const LLM_CHOICES`)
Remplacement des 5 modèles d'origine par des modèles open-weight / français compatibles PIAG :

| Ancien | Nouveau |
|---|---|
| GPT-4o mini (OpenAI, propriétaire US) | **Mistral Small 3.2** (Mistral AI, français, Apache 2.0) |
| Claude Haiku 4.5 (Anthropic, propriétaire US) | **Mistral Large** (Mistral AI, français, Apache 2.0) |
| Gemini 2.5 Flash (Google, propriétaire US) | **Llama 3.3 70B** (Meta, open-weight) |
| _inchangé_ | **Qwen 2.5 72B** (Alibaba, Apache 2.0) |
| _inchangé_ | **Ministral 8B** (Mistral AI, français, léger) |

#### b. Juge dédié
Avant : le juge était choisi par priorité parmi les modèles non sélectionnés → si tous sélectionnés, plus de juge disponible.
Après : juge dédié **Qwen3 235B** (`qwen/qwen3-235b-a22b-2507`), toujours disponible, jamais dans le panel → évaluation garantie même avec 5 modèles.

#### c. Passage de 3 à 5 modèles max
`LLM_MAX_SELECT = 3` → `LLM_MAX_SELECT = 5`

#### d. Affichage sur une seule ligne
CSS : `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` → `grid-template-columns: repeat(5, 1fr)` avec dégradé responsive à 3 colonnes puis 1 colonne sur écrans étroits.

### 3. Génération d'un fichier distinct
`comparatif_3llm.html` conservé intact. Nouveau fichier : `comparatif_5llm_piag.html`

## Fonctionnement du comparateur (pour information)

1. L'utilisateur saisit sa requête géomatique
2. Le système **détecte la rubrique INSPIRE** (via mots-clés) et optimise le prompt avec le template GEO-DRAFT
3. Le prompt optimisé est envoyé **en parallèle** aux modèles sélectionnés via OpenRouter
4. Les réponses sont affichées dans des colonnes avec temps, tokens, coût
5. (Optionnel) Un **juge LLM** reçoit les réponses anonymisées dans un ordre aléatoire et les note sur 4 critères (pertinence, consignes, rigueur, exploitabilité) → total /20
6. Un tableau de métriques comparatives est affiché sous les colonnes

## Benchamrk préalable

Avant de modifier le HTML, un benchamrk complet a été exécuté via un script Python (`benchmark_piag.py`) :
- **50 appels API** (10 prompts × 5 modèles)
- **Notation par juge Qwen3 235B**
- **Calcul du score pondéré** (qualité 60%, vitesse 20%, coût 20%)

_Résultat :_ **Mistral Large** 1er (95,3/100), **Mistral Small 3.2** 2e (94,3/100), **Ministral 8B** 3e (90,0/100)

_Ce benchamrk a validé le choix des 5 modèles et leur bon fonctionnement via OpenRouter._

## Fichiers produits

| Fichier | Emplacement |
|---|---|
| `comparatif_5llm_piag.html` | `IA_CODE\GEO-DRAFT Sept26\` |
| `benchmark_piag.py` | `IA_CODE\` |
| `Benchmark_5LLM_20261102_151850.odt` | `IA_CODE\docs\` |
| `Etude_Prealable_Evaluation_LLM_20261102.odt` | `IA_CODE\docs\` |
| `generer_etude_odt.py` | `IA_CODE\` (script de génération) |