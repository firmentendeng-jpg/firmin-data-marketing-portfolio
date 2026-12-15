# Dictionnaire des données
## Projet : Credit Risk Analytics — IMF Démo Sénégal

**Nature des données :** données entièrement simulées  
**Nombre de dossiers prévu :** 300  
**Période :** janvier à décembre 2025  
**Monnaie :** FCFA

## 1. Présentation

Ce dictionnaire décrit les variables qui seront utilisées dans la base de données du projet Credit Risk Analytics.

Il sert de référence pour comprendre les colonnes, contrôler la qualité des données et préparer les analyses financières.

## 2. Identification des clients

| Variable | Description | Type |
|---|---|---|
| client_id | Identifiant unique du client | Texte |
| age | Âge du client | Numérique |
| sexe | Sexe renseigné dans le jeu de données simulé | Catégoriel |
| region | Région de résidence | Catégoriel |
| secteur_activite | Activité économique du client | Catégoriel |
| anciennete_client_mois | Ancienneté du client dans l'institution | Numérique |

## 3. Caractéristiques du crédit

| Variable | Description | Type |
|---|---|---|
| credit_id | Identifiant unique du crédit | Texte |
| montant_credit | Montant initial accordé en FCFA | Numérique |
| date_octroi | Date d'octroi du crédit | Date |
| duree_credit_mois | Durée contractuelle du crédit en mois | Numérique |
| taux_interet_annuel | Taux d'intérêt annuel simulé | Numérique |
| objet_credit | Motif du financement | Catégoriel |

## 4. Suivi des remboursements

| Variable | Description | Type |
|---|---|---|
| montant_rembourse | Montant total remboursé en FCFA | Numérique |
| encours_restant | Solde restant dû en FCFA | Numérique |
| jours_retard | Nombre de jours de retard constaté | Numérique |
| statut_credit | Situation du crédit à la date d'observation | Catégoriel |
| date_observation | Date à laquelle la situation est évaluée | Date |

## 5. Variables calculées pour l'analyse

| Variable | Description | Règle de calcul |
|---|---|---|
| taux_remboursement | Part du crédit initial remboursée | Montant remboursé / Montant du crédit × 100 |
| credit_en_retard | Indique si le crédit présente un retard | Oui si jours_retard > 0 |
| credit_PAR30 | Indique si le crédit présente un retard supérieur à 30 jours | Oui si jours_retard > 30 |
| credit_en_defaut | Indicateur de défaut selon la règle pédagogique retenue | À définir dans la méthodologie |

## 6. Contrôles de qualité prévus

Les contrôles suivants seront appliqués lors de la préparation de la base :

- Vérifier l'unicité des identifiants.
- Repérer les valeurs manquantes.
- Vérifier la cohérence des dates.
- Vérifier que les montants sont positifs ou nuls.
- Vérifier que le montant remboursé ne dépasse pas le montant dû selon les règles du modèle.
- Vérifier la cohérence entre le nombre de jours de retard et les statuts de crédit.

## 7. Précautions méthodologiques

Les données sont fictives et destinées à un exercice d'analyse. Les catégories, les montants, les dates et les statuts seront construits de manière cohérente pour permettre les calculs.

Le PAR30 sera calculé à partir des encours des crédits présentant un retard supérieur à 30 jours, rapportés à l'encours total du portefeuille, selon la convention pédagogique retenue.

Le taux de défaut fera l'objet d'une définition explicite avant son calcul.

---

**Document méthodologique — Credit Risk Analytics | Data Analyst — Finance & Risk Analytics.**
