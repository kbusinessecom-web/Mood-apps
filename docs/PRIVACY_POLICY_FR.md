# Politique de Confidentialité - Nutrition & Humeur

**Dernière mise à jour** : 16 octobre 2025

## 1. Introduction

Bienvenue sur **Nutrition & Humeur**. Nous prenons très au sérieux la protection de vos données personnelles et de santé.

Cette politique de confidentialité vous informe sur la manière dont nous collectons, utilisons, stockons et protégeons vos données conformément au **Règlement Général sur la Protection des Données (RGPD)** et à la législation française sur la protection des données de santé.

⚠️ **IMPORTANT** : Les données que vous nous confiez incluent des **données de santé** (humeur, scores PHQ-9/WHO-5, informations nutritionnelles). Ces données bénéficient d'une protection renforcée.

---

## 2. Responsable du traitement

**Nutrition & Humeur**  
Email : admin@nutrition-humeur.test  
Adresse : [À compléter]

**Délégué à la Protection des Données (DPO)**  
Email : dpo@nutrition-humeur.test

---

## 3. Données collectées

### 3.1 Données d'identification
- Nom, prénom
- Adresse email
- Date de naissance
- Genre

### 3.2 Données de santé
- **Scores PHQ-9** (questionnaire de dépression)
- **Scores WHO-5** (indice de bien-être)
- Humeur quotidienne (énergie, stress)
- Notes personnelles sur votre état
- Objectifs de santé
- Préférences alimentaires, allergies
- Compléments alimentaires

### 3.3 Données techniques
- Adresse IP
- Navigateur et système d'exploitation
- Logs de connexion
- Cookies (voir section Cookies)

### 3.4 Données de paiement
- Informations de paiement (via **Stripe**, sécurisé PCI-DSS)
- Historique d'abonnement

---

## 4. Finalités du traitement

Nous utilisons vos données pour :

1. **Fourniture du service**
   - Créer et gérer votre compte
   - Générer des plans nutritionnels personnalisés
   - Suivre votre évolution dans le temps
   - Afficher des statistiques et tendances

2. **Santé et sécurité**
   - Détecter des situations critiques (PHQ-9 ≥ 20)
   - Vous orienter vers des ressources d'aide professionnelles

3. **Communication**
   - Notifications importantes sur le service
   - Emails marketing (si consentement donné)

4. **Amélioration du service**
   - Analyses statistiques anonymisées
   - Amélioration de nos algorithmes de recommandation

5. **Obligations légales**
   - Respect des obligations légales et réglementaires
   - Audit et conformité RGPD

---

## 5. Base légale du traitement

| Traitement | Base légale |
|------------|-------------|
| Création de compte, fourniture du service | **Exécution du contrat** |
| Données de santé (PHQ-9, WHO-5, humeur) | **Consentement explicite** |
| Alertes critiques | **Intérêt vital** (protection de la santé) |
| Emails marketing | **Consentement** |
| Analytics | **Intérêt légitime** (amélioration du service) |
| Obligations légales | **Obligation légale** |

---

## 6. Consentements granularisés

Vous contrôlez vos données. Vous pouvez à tout moment :

✅ **Accepter ou refuser** :
- Collecte de données de santé (obligatoire pour le service)
- Réception d'emails marketing
- Tracking analytics
- Partage de données anonymisées pour recherche

Vous pouvez gérer vos consentements depuis votre **Profil > Paramètres > Consentements**.

---

## 7. Destinataires des données

Vos données sont accessibles uniquement à :

1. **Personnel autorisé de Nutrition & Humeur**
   - Administrateurs (accès restreint et journalisé)
   - Support technique (si assistance requise)

2. **Sous-traitants**
   - **Hébergeur** : [Nom hébergeur HDS]
   - **Paiement** : Stripe (PCI-DSS compliant)
   - **Email** : [Nom provider email]

3. **Autorités légales**
   - Sur réquisition judiciaire uniquement

⛔ **Nous ne vendons JAMAIS vos données à des tiers.**

---

## 8. Transferts hors UE

Vos données sont hébergées en **France/Union Européenne**.

Si transfert hors UE nécessaire (ex : Stripe US), garanties appropriées :
- **Standard Contractual Clauses (SCC)**
- Certification **Privacy Shield** (si applicable)

---

## 9. Durée de conservation

| Données | Durée de conservation |
|---------|----------------------|
| Compte actif | Durée de la relation contractuelle |
| Données de santé | Jusqu'à suppression du compte |
| Logs de connexion | 12 mois |
| Audit logs (RGPD) | 3 ans |
| Données supprimées | Anonymisées immédiatement |
| Backups | 30 jours (puis suppression définitive) |

---

## 10. Vos droits RGPD

Conformément au RGPD, vous disposez des droits suivants :

### ✅ Droit d'accès
Obtenez une copie de toutes vos données.  
→ Accessible via **Profil > Exporter mes données**

### ✅ Droit de rectification
Corrigez vos données inexactes.  
→ Accessible via **Profil > Modifier**

### ✅ Droit à l'effacement ("droit à l'oubli")
Supprimez votre compte et toutes vos données.  
→ Accessible via **Profil > Supprimer mon compte**

### ✅ Droit à la limitation du traitement
Limitez l'usage de vos données.  
→ Contactez-nous : dpo@nutrition-humeur.test

### ✅ Droit à la portabilité
Récupérez vos données dans un format structuré (JSON).  
→ Accessible via **Profil > Exporter mes données**

### ✅ Droit d'opposition
Opposez-vous au traitement de vos données.  
→ Contactez-nous : dpo@nutrition-humeur.test

### ✅ Retrait du consentement
Retirez votre consentement à tout moment.  
→ Accessible via **Profil > Consentements**

### ⚖️ Droit de réclamation
Déposez une plainte auprès de la **CNIL** (France) :  
📧 https://www.cnil.fr/  
📞 +33 1 53 73 22 22

---

## 11. Sécurité des données

Nous mettons en œuvre des mesures techniques et organisationnelles :

### 🔒 Mesures techniques
- **Chiffrement TLS 1.3** pour toutes les communications
- **Chiffrement at-rest** des données sensibles (PostgreSQL)
- **Hashing bcrypt** des mots de passe (salt rounds: 10)
- **Tokens JWT** avec expiration courte (15 min)
- **Refresh tokens** avec rotation
- **Rate limiting** anti-bruteforce
- **Validation stricte** des entrées (class-validator)
- **Pare-feu applicatif** (WAF)

### 👥 Mesures organisationnelles
- Accès limité aux données (principe du moindre privilège)
- Audit logs de tous les accès
- Formation du personnel (RGPD, sécurité)
- Procédures de gestion des incidents
- Tests de sécurité réguliers

---

## 12. Cookies

Nous utilisons des cookies pour :

1. **Essentiels** (obligatoires)
   - Authentification (JWT tokens)
   - Session utilisateur

2. **Fonctionnels** (consentement requis)
   - Préférences utilisateur
   - Langue

3. **Analytics** (consentement requis)
   - Google Analytics (anonymisé)
   - Statistiques d'usage

Vous pouvez gérer vos cookies via **Paramètres > Cookies** ou via votre navigateur.

---

## 13. Alertes critiques (Santé mentale)

### ⚠️ Détection automatique
Si votre score **PHQ-9 ≥ 20** (dépression sévère), nous :
1. Affichons une alerte avec ressources d'aide
2. Journalisons l'événement (audit log)
3. **N'envoyons PAS automatiquement d'email** (sauf si vous l'avez activé)

### 📞 Ressources d'urgence
- **3114** : Numéro national de prévention du suicide
- **SOS Amitié** : 09 72 39 40 50
- **Urgences** : 15 (SAMU)

⚠️ **Nous ne sommes pas un service médical**. En cas de crise, contactez immédiatement un professionnel.

---

## 14. Données des mineurs

Notre service est destiné aux **personnes de 18 ans et plus**.

Si vous avez moins de 18 ans, veuillez obtenir le consentement de vos parents/tuteurs légaux avant utilisation.

---

## 15. Modifications de la politique

Nous pouvons modifier cette politique. Vous serez informé par email des changements majeurs.

**Historique des versions** :
- v1.0 (16/10/2025) : Version initiale

---

## 16. Contact

Pour toute question concernant vos données personnelles :

📧 **Email DPO** : dpo@nutrition-humeur.test  
📧 **Support** : support@nutrition-humeur.test  
📞 **Téléphone** : [À compléter]

---

## 17. Informations légales

**Raison sociale** : [À compléter]  
**SIRET** : [À compléter]  
**Hébergeur** : [Nom hébergeur HDS certifié]

---

**Dernière mise à jour** : 16 octobre 2025

---

💚 **Votre bien-être et votre vie privée sont notre priorité.**
