# Méthodologie de calcul des KPI
## Projet : Credit Risk Analytics — IMF Démo Sénégal

**Périmètre :** 300 dossiers de crédit simulés  
**Période :** janvier – décembre 2025  
**Monnaie :** FCFA

## 1. Objectif

Ce document définit les indicateurs financiers et les règles de calcul qui seront utilisés pour évaluer la qualité du portefeuille de crédit de l'institution fictive IMF Démo Sénégal.

Les formules seront appliquées à la base de données après sa création et sa validation.

## 2. Indicateurs de volume

### 2.1 Montant total des crédits accordés

Somme des montants initiaux de tous les crédits accordés.

**Formule :**

Montant total accordé = Somme des montants de crédit.

### 2.2 Montant total remboursé

Somme des remboursements enregistrés sur les dossiers étudiés.

**Formule :**

Montant total remboursé = Somme des montants remboursés.

### 2.3 Encours restant dû

Montant qui reste à recouvrer sur les crédits.

**Formule :**

Encours restant dû = Somme des encours individuels.

## 3. Indicateurs de remboursement

### 3.1 Taux de remboursement global

Mesure la proportion du montant accordé qui a été remboursée.

**Formule pédagogique :**

Taux de remboursement = Montant total remboursé / Montant total accordé × 100.

Cette mesure compare les remboursements au principal initial. Elle ne constitue pas nécessairement un taux de recouvrement contractuel si les intérêts et frais sont intégrés séparément.

### 3.2 Nombre de crédits en retard

Nombre de dossiers présentant un nombre de jours de retard supérieur à zéro.

**Règle :**

Crédit en retard si jours_retard > 0.

### 3.3 Nombre de crédits à plus de 30 jours de retard

Nombre de dossiers présentant un retard strictement supérieur à 30 jours.

**Règle :**

Crédit PAR30 si jours_retard > 30.

## 4. Indicateurs de risque

### 4.1 Portefeuille à risque à plus de 30 jours (PAR30)

Le PAR30 mesure la part de l'encours du portefeuille associée aux crédits présentant un retard supérieur à 30 jours.

**Formule :**

PAR30 = Encours des crédits en retard de plus de 30 jours / Encours total du portefeuille × 100.

Cet indicateur sera calculé à une même date d'observation pour l'ensemble des crédits.

### 4.2 Taux de défaut

Cet indicateur mesure la proportion de crédits classés en défaut selon une règle définie à l'avance.

Pour cette étude pédagogique, un crédit sera classé en défaut lorsque son retard dépasse 90 jours.

**Formule :**

Taux de défaut = Nombre de crédits en défaut / Nombre total de crédits × 100.

Cette définition est une convention de simulation et ne prétend pas reproduire la politique de classification d'une institution réelle.

## 5. Analyse par segment

Les indicateurs seront également comparés selon :

- La région.
- Le secteur d'activité.
- L'objet du crédit.
- La tranche d'âge.
- La durée du financement.
- Le montant du crédit.

L'objectif est d'identifier les segments présentant les niveaux d'encours et de risque les plus élevés.

## 6. Règles de cohérence

Avant le calcul des indicateurs, les contrôles suivants seront effectués :

- Les montants doivent être numériques et exprimés en FCFA.
- Les identifiants des crédits doivent être uniques.
- Les encours doivent être positifs ou nuls.
- Les jours de retard doivent être cohérents avec la situation du crédit.
- Les calculs doivent utiliser une date d'observation commune.
- Les dénominateurs nuls doivent être traités pour éviter les divisions impossibles.

## 7. Présentation des résultats

Les KPI seront présentés sous forme de :

- Cartes d'indicateurs clés.
- Graphiques de répartition des crédits.
- Comparaisons des retards par secteur.
- Analyse des encours par région.
- Suivi du PAR30 et du taux de défaut.

## 8. Limites

Les données et les règles de classification sont simulées. Les résultats devront être interprétés comme ceux d'un exercice pédagogique et non comme des mesures réelles du risque d'une institution financière.

---

**Document méthodologique — Credit Risk Analytics | Finance & Risk Analytics.**
