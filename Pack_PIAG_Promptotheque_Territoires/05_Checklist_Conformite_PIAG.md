# Checklist Conformité PIAG

> À cocher avant dépôt. Coche = conforme dans V4. Case vide = à compléter côté porteur.

## Normalisation

- [x] 19 rubriques + sous-thèmes **INSPIRE** (Annexes I/II/III) triés alphabétiquement
- [x] Prompts au format **GEO-DRAFT** (G/E/O/D/R/A/F/T)
- [ ] Fiche de **métadonnées INSPIRE** (ISO 19115) sur le catalogue PIAG / Géoplateforme
- [ ] Mots-clés **GEMET** + **INSPIRE Theme Register**

## Diffusion

- [x] Fichier **HTML unique** sans dépendance serveur
- [x] Licence proposée **Etalab 2.0 (Licence Ouverte)**
- [ ] Publication **data.gouv.fr** (jeu de données / ressource)
- [ ] Publication **Géoplateforme** (si flux WMS/WFS associé)
- [ ] URL pérenne communiquée au catalogue PIAG

## Interopérabilité

- [x] Données citées : **GeoPackage / Lambert93 / Excel** (prompts QGIS)
- [ ] Flux **WMS/WFS** si données jointes (optionnel pour une promptothèque)

## Gouvernance

- [x] Rôle **Admin** avec mot de passe paramétrable (`territoire2025`)
- [x] Traçabilité : 27 prompts (`BUILTIN_PROMPTS` dont 8 Risques) + contributions utilisateurs en `localStorage` avec export JSON/CSV
- [ ] Référent désigné pour la maintenance du catalogue PIAG

## Formation

- [x] 3 prompts PIAG fournis (dossier, démo 15 min, déploiement catalogue/formation)
- [ ] Atelier **Géo-Formation DNUM** planifié (2h QGIS + IA proposé dans `03_Prompts_PIAG_Detail.md`)
