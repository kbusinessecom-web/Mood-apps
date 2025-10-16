# HDS Readiness - Guide de mise en conformité

**Hébergement de Données de Santé (France)**

---

## 📋 Qu'est-ce que la certification HDS ?

La certification **HDS (Hébergement de Données de Santé)** est obligatoire en France pour tout hébergeur qui stocke des données de santé à caractère personnel.

**Référence légale** : Article L.1111-8 du Code de la santé publique

**Qui est concerné ?**
- Hébergement de données de santé issues de dossiers médicaux
- Données de santé collectées lors de la prise en charge des personnes

**Notre cas** : Nutrition & Humeur collecte des **données de santé mentale** (PHQ-9, WHO-5, humeur) → **HDS obligatoire** si hébergement en France.

---

## ✅ Ce qui est déjà conforme

### 1. Sécurité technique
- ✅ **TLS 1.3** pour chiffrement en transit
- ✅ **Bcrypt** pour hashing mots de passe
- ✅ **JWT + Refresh tokens** avec expiration courte
- ✅ **Validation stricte** des données (class-validator)
- ✅ **Rate limiting** anti-bruteforce
- ✅ **Helmet.js** headers sécurisés
- ✅ **CORS** configuré
- ✅ **Health checks** (liveness/readiness)

### 2. Gestion des données
- ✅ **Consentement explicite** pour données de santé
- ✅ **Audit logs** complets (IP, action, timestamp)
- ✅ **Soft delete** + anonymisation
- ✅ **Export RGPD** (JSON complet)
- ✅ **Suppression données** sur demande

### 3. Traçabilité
- ✅ **AuditLog** entity (toutes actions sensibles)
- ✅ Journalisation des accès admin
- ✅ Métadonnées complètes (IP, user-agent)

### 4. Architecture
- ✅ **Isolation des services** (Docker/K8s)
- ✅ **Séparation des environnements** (dev/staging/prod)
- ✅ **Backups automatiques** (via PostgreSQL)

---

## ⏳ Ce qui reste à faire

### 🔴 Critique (Obligatoire pour HDS)

#### 1. Choisir un hébergeur certifié HDS

**Options recommandées** (France/EU) :

| Hébergeur | Certification HDS | Localisation | Notes |
|-----------|------------------|--------------|-------|
| **OVHcloud** | ✅ Certifié | France | Leader français, prix compétitif |
| **Scaleway** | ✅ Certifié | France | Datacenter Paris/Amsterdam |
| **AWS** | ⚠️ Via contrat HDS | Multiple | Requires specific HDS contract |
| **Google Cloud** | ⚠️ Via contrat HDS | Multiple | Requires specific HDS contract |
| **Microsoft Azure** | ⚠️ Via contrat HDS | Multiple | Requires specific HDS contract |

**Action** :
```bash
# 1. Signer contrat d'hébergement HDS
# 2. Obtenir attestation de conformité
# 3. Vérifier localisation données (France/EU)
```

#### 2. Activer chiffrement at-rest

**PostgreSQL** :
```sql
-- Activer Transparent Data Encryption (TDE)
ALTER SYSTEM SET ssl = on;
ALTER SYSTEM SET ssl_cert_file = 'server.crt';
ALTER SYSTEM SET ssl_key_file = 'server.key';

-- Chiffrement au niveau colonne (données sensibles)
CREATE EXTENSION pgcrypto;
```

**Backups** :
```bash
# Chiffrer backups avec GPG
pg_dump nutrition_humeur_prod | gpg --encrypt --recipient admin@nutrition-humeur.test > backup.sql.gpg
```

**Redis** :
```bash
# Redis TLS
redis-server --tls-port 6379 --port 0 \
  --tls-cert-file ./redis.crt \
  --tls-key-file ./redis.key \
  --tls-ca-cert-file ./ca.crt
```

#### 3. Audit de sécurité externe

**Prérequis** :
- Pentest par organisme certifié
- Audit code sécurité
- Test d'intrusion
- Rapport de conformité

**Organismes recommandés** :
- ANSSI (France)
- Prestataires PASSI (Prestataire d'Audit de Sécurité des Systèmes d'Information)

**Budget estimé** : 5 000€ - 15 000€

#### 4. Contrats juridiques

**DPA (Data Processing Agreement)** :
- Accord de sous-traitance RGPD
- Clause de sécurité
- Durée de conservation
- Procédures de notification de faille

**Template DPA** :
```
Article 1 : Objet
[Hébergeur] s'engage à héberger les données de santé de Nutrition & Humeur
conformément à la certification HDS et au RGPD.

Article 2 : Durée
Le présent accord est conclu pour la durée du contrat d'hébergement.

Article 3 : Sécurité
[Hébergeur] s'engage à :
- Chiffrement TLS 1.3 minimum
- Chiffrement at-rest
- Backups quotidiens chiffrés
- Accès restreint et audités
- Notification de faille < 72h

Article 4 : Localisation
Les données sont hébergées exclusivement en France/UE.

Article 5 : Audit
Nutrition & Humeur peut auditer les mesures de sécurité sur préavis de 30 jours.
```

**BAA (Business Associate Agreement)** si US :
- Requis si hébergeur US (AWS, Google, etc.)
- Conformité HIPAA

#### 5. Procédures documentées

##### 5.1 Plan de Reprise d'Activité (PRA)

```markdown
# PRA - Nutrition & Humeur

## Objectifs
- RTO (Recovery Time Objective) : 4h
- RPO (Recovery Point Objective) : 1h

## Procédure de restauration

1. **Incident détecté**
   - Alerte monitoring (Prometheus/Grafana)
   - Notification équipe (PagerDuty)

2. **Évaluation**
   - Identifier cause (infra, app, data)
   - Évaluer impact (users affectés)

3. **Restauration**
   ```bash
   # Restore from backup
   kubectl apply -f infra/k8s/backup-restore.yaml
   
   # Verify data integrity
   psql -c "SELECT COUNT(*) FROM users WHERE is_deleted = false"
   ```

4. **Validation**
   - Tests fonctionnels
   - Notification users si nécessaire

5. **Post-mortem**
   - Rapport d'incident
   - Actions correctives
```

##### 5.2 Procédure de Gestion des Incidents

```markdown
# Gestion des Incidents de Sécurité

## Détection
- Monitoring 24/7 (Sentry, logs)
- Alertes automatiques

## Classification
- P0 : Critique (fuite données) → 1h
- P1 : Majeur (service down) → 4h
- P2 : Mineur (bug non bloquant) → 24h

## Notification
- P0/P1 : CNIL sous 72h si données personnelles
- Users affectés : email + SMS

## Mitigation
1. Isolation du système compromis
2. Analyse forensique
3. Correction de la faille
4. Restauration sécurisée

## Documentation
- Ticket incident (Jira/Linear)
- Rapport post-mortem
- Registre RGPD mis à jour
```

##### 5.3 Procédure de Sauvegarde

```bash
#!/bin/bash
# backup.sh - Sauvegarde quotidienne chiffrée

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
GPG_KEY="admin@nutrition-humeur.test"

# PostgreSQL backup
pg_dump -h $DB_HOST -U $DB_USER nutrition_humeur_prod | \
  gpg --encrypt --recipient $GPG_KEY > \
  $BACKUP_DIR/db_$DATE.sql.gpg

# Upload to S3 (versioned, encrypted)
aws s3 cp $BACKUP_DIR/db_$DATE.sql.gpg \
  s3://nutrition-humeur-backups/ \
  --storage-class STANDARD_IA \
  --server-side-encryption AES256

# Retention: 30 jours
find $BACKUP_DIR -type f -mtime +30 -delete

# Verify backup
gpg --decrypt $BACKUP_DIR/db_$DATE.sql.gpg | psql test_db

echo "Backup completed: $DATE" | mail -s "Backup OK" admin@nutrition-humeur.test
```

Cron :
```cron
0 2 * * * /usr/local/bin/backup.sh
```

#### 6. Formation de l'équipe

**Sujets obligatoires** :
- RGPD & données de santé (4h)
- Sécurité informatique (4h)
- Procédures d'incident (2h)
- Éthique & déontologie (2h)

**Organismes de formation** :
- CNIL (formations RGPD)
- ANSSI (cybersécurité)

**Budget** : 500€/personne

---

## 📊 Checklist HDS - Résumé

### Infrastructure
- [ ] Hébergeur certifié HDS (OVHcloud, Scaleway, etc.)
- [x] TLS 1.3 en transit ✅
- [ ] Chiffrement at-rest PostgreSQL
- [ ] Chiffrement backups
- [x] Séparation environnements ✅
- [x] Firewall configuré ✅

### Sécurité applicative
- [x] Authentication forte (JWT + OAuth) ✅
- [x] Validation des données ✅
- [x] Rate limiting ✅
- [x] Headers sécurisés (Helmet) ✅
- [ ] WAF (Web Application Firewall)
- [ ] IDS/IPS (Intrusion Detection/Prevention)

### Gestion des données
- [x] Consentement explicite ✅
- [x] Audit logs ✅
- [x] Export RGPD ✅
- [x] Suppression données ✅
- [ ] Chiffrement données sensibles (colonnes)
- [ ] Pseudonymisation (analytics)

### Procédures
- [ ] PRA (Plan Reprise Activité)
- [ ] PCA (Plan Continuité Activité)
- [ ] Gestion incidents
- [ ] Sauvegarde automatique
- [ ] Tests de restauration (trimestriels)

### Juridique
- [ ] DPA signé avec hébergeur
- [ ] Registre RGPD à jour
- [ ] PIA (Analyse d'Impact) si nécessaire
- [ ] Politique de sécurité documentée

### Audit & Conformité
- [ ] Pentest externe (annuel)
- [ ] Audit de sécurité
- [ ] Certification ISO 27001 (optionnel mais recommandé)
- [ ] Rapport de conformité

### Équipe
- [ ] DPO désigné
- [ ] RSSI (Responsable Sécurité SI)
- [ ] Formation RGPD/HDS
- [ ] Habilitations sécurité

---

## 💰 Budget estimé HDS

| Poste | Coût estimé | Fréquence |
|-------|-------------|-----------|
| Hébergeur HDS (OVHcloud) | 200-500€/mois | Mensuel |
| Audit de sécurité | 5 000-15 000€ | Annuel |
| Pentest | 3 000-8 000€ | Annuel |
| Certification ISO 27001 | 15 000-30 000€ | Tous les 3 ans |
| Formation équipe | 2 000€ | Annuel |
| DPO externe | 500-1 500€/mois | Mensuel |
| Assurance cyber | 1 000-3 000€ | Annuel |
| **TOTAL première année** | **~30 000-60 000€** | |
| **TOTAL année suivante** | **~15 000-25 000€** | |

---

## 🚀 Roadmap de mise en conformité

### Phase 1 : Infrastructure (Mois 1-2)
- Semaine 1-2 : Choisir et contractualiser hébergeur HDS
- Semaine 3-4 : Migration vers hébergeur HDS
- Semaine 5-6 : Activer chiffrement at-rest
- Semaine 7-8 : Configurer backups chiffrés

### Phase 2 : Sécurité (Mois 2-3)
- Semaine 9-10 : Renforcement sécurité applicative
- Semaine 11-12 : Mise en place WAF/IDS

### Phase 3 : Procédures (Mois 3-4)
- Semaine 13-14 : Rédaction PRA/PCA
- Semaine 15-16 : Tests de restauration

### Phase 4 : Audit & Certification (Mois 4-6)
- Semaine 17-20 : Audit de sécurité externe
- Semaine 21-24 : Corrections post-audit
- Semaine 25-26 : Obtention certification

### Phase 5 : Formation & Lancement (Mois 6)
- Semaine 27-28 : Formation équipe
- Semaine 29-30 : Lancement production

---

## 📞 Contacts utiles

- **CNIL** : https://www.cnil.fr / +33 1 53 73 22 22
- **ASIP Santé** (Agence du Numérique en Santé) : https://esante.gouv.fr
- **ANSSI** : https://www.ssi.gouv.fr
- **Liste hébergeurs HDS** : https://esante.gouv.fr/labels-certifications/hds/liste-des-herbergeurs-certifies

---

## 📚 Ressources

- [Guide HDS de l'ASIP Santé](https://esante.gouv.fr/labels-certifications/hds)
- [Référentiel de certification HDS](https://esante.gouv.fr/sites/default/files/media_entity/documents/Referentiel_HDS_2018_V1.1.pdf)
- [Guide RGPD CNIL](https://www.cnil.fr/fr/rgpd-par-ou-commencer)
- [ISO 27001 (Sécurité)](https://www.iso.org/isoiec-27001-information-security.html)

---

**Conclusion** : La mise en conformité HDS est un processus structuré sur 6 mois avec un budget de 30-60k€ la première année. C'est obligatoire pour opérer légalement en France avec des données de santé.

**Recommandation** : Commencer dès maintenant la sélection de l'hébergeur HDS et planifier l'audit de sécurité.
