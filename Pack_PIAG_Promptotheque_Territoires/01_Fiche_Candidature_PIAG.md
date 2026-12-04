# FICHE CANDIDATURE — PÔLE INTERMINISTÉRIEL D'APPUI EN GÉOMATIQUE (PIAG)
### La Promptothèque des Territoires — Bibliothèque collaborative de prompts géomatiques INSPIRE

| | |
|---|---|
| **Porteur** | [À COMPLÉTER : Nom / Service / DDT(M)-DREAL] |
| **Date** | 20/10/2026 |
| **Version de référence** | V4 — `promptotheque_territoire_V4.html` (27 prompts officiels, 19 rubriques INSPIRE) |
| **Animateur PIAG destinataire** | [À COMPLÉTER : DREAL / SGAR — zone] |
| **Contact** | [À COMPLÉTER : email / téléphone] |

---

#### 1. Contexte et besoin métier

Hétérogénéité des pratiques IA en DDT(M)/DREAL : prompts non capitalisés, non normalisés INSPIRE, non partageables. Besoin d'une ressource mutualisable pour les missions géomatiques (QGIS, PLU/PLUi, risques, foncier, eau, biodiversité...).

#### 2. Solution : La Promptothèque des Territoires (V4)

Bibliothèque collaborative **100% navigateur (HTML unique, sans serveur)** :
- 19 rubriques triées alphabétiquement + sous-thèmes INSPIRE complets
- Promptothèque unifiée (grille rubriques ↔ liste prompts), Requéteur avec détection de thème + appel OpenRouter (7 LLMs), Contribuer, Admin
- 19 prompts officiels + 8 prompts détaillés **Risques** issus du CSV `prompts_risques_geo_draft.csv` (format GEO-DRAFT G/E/O/D/R/A/F/T)
- Stockage local, export JSON/CSV, licence proposée **Etalab 2.0**

#### 3. Apport au PIAG

| Apport PIAG | Bénéfice |
|---|---|
| **Outil mutualisable** | Prêt à l'emploi pour tout service territorial, sans installation |
| **Ressource normalisée** | Rubriques et sous-rubriques alignées INSPIRE Annexes I/II/III |
| **Retour d'expérience** | 3 prompts GEO-DRAFT PIAG fournis (voir `02_Prompts_PIAG_GEO-DRAFT.csv`) |
| **Formation** | Support direct pour la Géo-Formation DNUM (ateliers QGIS + IA) |

#### 4. Conformité

- [x] Thèmes/sous-thèmes INSPIRE (voir `05_Checklist_Conformite_PIAG.md`)
- [ ] Métadonnées INSPIRE à compléter sur data.gouv.fr / Géoplateforme
- [x] Licence Ouverte Etalab 2.0 proposée
- [x] Fichier HTML unique, interopérable, Lambert93 / GeoPackage cités dans les prompts

#### 5. Gouvernance proposée

Contribution ouverte via l'onglet **Contribuer**, validation par le rôle **Admin** (mot de passe `territoire2025` paramétrable). Hébergement cible : **Géoplateforme** ou catalogue PIAG avec fiche data.gouv.fr.

#### 6. Attendu du PIAG

- Labellisation **Ressource PIAG**
- Publication au **catalogue national PIAG**
- Diffusion en **Comité Technique PIAG zonal** (démo 15 min prévue)

#### 7. Pièces jointes

- `02_Prompts_PIAG_GEO-DRAFT.csv` (3 prompts)
- Lien/démo : `promptotheque_territoire_V4.html`
- Ce pack est indépendant : `Pack_PIAG_Promptotheque_Territoires/`

---

*À exporter en PDF : Ctrl+P → Enregistrer en PDF (format A4)*
