# Nutrition & Humeur - MVP Complet

> 🧠💚 Plateforme de suivi de l'humeur et recommandations nutritionnelles personnalisées

[![CI/CD](https://github.com/nutrition-humeur/app/workflows/CI/badge.svg)](https://github.com/nutrition-humeur/app/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**⚠️ DISCLAIMER IMPORTANT**
Cette application fournit des informations à titre indicatif uniquement et ne remplace en aucun cas un avis médical professionnel. En cas de détresse psychologique, veuillez contacter immédiatement un professionnel de santé ou appeler le **3114** (numéro national de prévention du suicide).

---

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Architecture](#architecture)
- [Fonctionnalités](#fonctionnalités)
- [Installation](#installation)
- [Développement local](#développement-local)
- [Tests](#tests)
- [Déploiement](#déploiement)
- [Conformité RGPD & HDS](#conformité-rgpd--hds)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)

---

## 🎯 Vue d'ensemble

**Nutrition & Humeur** est une plateforme innovante qui combine le suivi de la santé mentale (questionnaires PHQ-9 et WHO-5) avec des recommandations nutritionnelles personnalisées générées par IA.

### Public cible
- 25-35 ans, urbains, digital natives
- Personnes soucieuses de leur bien-être mental et performance cognitive
- Langue : Français

### Modèle économique
- **Freemium** : Suivi basique gratuit
- **Premium** : Plans personnalisés avancés, statistiques détaillées (9.99€/mois)

---

## 🏗️ Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Web App   │────▶│   Backend   │────▶│  PostgreSQL │
│   (React)   │     │   (NestJS)  │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
                            │                    
┌─────────────┐             │            ┌─────────────┐
│ Mobile App  │             │            │    Redis    │
│(React Native│─────────────┘            │   (Cache)   │
└─────────────┘                          └─────────────┘
                            │                    
                    ┌───────▼────────┐          
                    │  ML Service    │          
                    │   (FastAPI)    │          
                    └────────────────┘          
```

### Stack technique

#### Backend
- **Framework** : NestJS (Node.js + TypeScript)
- **Database** : PostgreSQL 15
- **Cache** : Redis 7
- **Auth** : JWT + Refresh tokens, OAuth (Google/Apple)
- **Payments** : Stripe (sandbox)
- **ORM** : TypeORM

#### Frontend Web
- **Framework** : React 18 + Vite
- **Styling** : TailwindCSS
- **State** : Redux Toolkit
- **Routing** : React Router
- **Charts** : Recharts

#### Frontend Mobile
- **Framework** : React Native (Expo)
- **Navigation** : React Navigation
- **State** : Redux Toolkit

#### ML Service
- **Framework** : FastAPI (Python)
- **Engine** : Rule-based (stub pour ML futur)

#### Infrastructure
- **Containers** : Docker + Docker Compose
- **Orchestration** : Kubernetes (manifests fournis)
- **CI/CD** : GitHub Actions
- **Monitoring** : Health checks (liveness/readiness)

---

## ✨ Fonctionnalités

### MVP Core Features

#### 🧠 Santé mentale
- ✅ Questionnaires validés : **PHQ-9** (dépression) et **WHO-5** (bien-être)
- ✅ Check-ins quotidiens d'humeur
- ✅ Scores et tendances visuelles
- ✅ **Alertes critiques** : Si PHQ-9 ≥ 20, flow d'alerte avec ressources professionnelles

#### 🍎 Nutrition
- ✅ Plans nutritionnels personnalisés (générés par ML service)
- ✅ Catalogue de 15+ compléments avec niveaux de preuve scientifique
- ✅ Recommandations adaptées (végétarien, allergies, etc.)
- ✅ **Disclaimers clairs** : Informations non médicales

#### 👤 Utilisateur
- ✅ Inscription / Connexion (email + OAuth Google)
- ✅ Profil utilisateur avec objectifs et préférences
- ✅ Gestion du consentement RGPD (granulaire)

#### 💳 Abonnement
- ✅ Freemium → Premium (Stripe Checkout)
- ✅ Webhooks Stripe pour gestion du statut

#### 🔒 RGPD & Sécurité
- ✅ Export de données (Right to Access)
- ✅ Suppression de compte (Right to be Forgotten)
- ✅ Soft delete + anonymisation
- ✅ Audit logs complets
- ✅ Consentements granularisés

#### 🛡️ Admin
- ✅ Dashboard admin
- ✅ Liste des utilisateurs
- ✅ Alertes critiques en temps réel

---

## 🚀 Installation

### Prérequis
- **Node.js** 20+
- **npm** ou **yarn**
- **Docker** & **Docker Compose**
- **PostgreSQL** 15 (ou via Docker)
- **Redis** 7 (ou via Docker)

### 1. Cloner le repo

```bash
git clone https://github.com/nutrition-humeur/app.git
cd app
```

### 2. Configuration des variables d'environnement

```bash
cp .env.example .env
```

Éditer `.env` avec vos valeurs :

```bash
# Database
DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=nutrition_humeur_dev

# JWT
JWT_SECRET=changeme_jwt_secret_minimum_32_characters_long
JWT_REFRESH_SECRET=changeme_refresh_secret_minimum_32_characters_long

# Stripe (sandbox)
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-secret
```

---

## 💻 Développement local

### Option 1 : Docker Compose (Recommandé)

```bash
# Démarrer tous les services
docker-compose up --build

# Services disponibles :
# - Backend API: http://localhost:4000
# - Frontend Web: http://localhost:5173
# - ML Service: http://localhost:8000
# - PostgreSQL: localhost:5432
# - Redis: localhost:6379
```

### Option 2 : Développement manuel

#### Backend

```bash
cd backend
npm install
npm run migration:run  # Créer tables
npm run seed          # Seed données de test
npm run start:dev     # Démarre en mode watch
```

API disponible sur : `http://localhost:4000`  
Swagger docs : `http://localhost:4000/api/docs`

#### Frontend Web

```bash
cd frontend/web
npm install
npm run dev           # Démarre Vite dev server
```

App disponible sur : `http://localhost:5173`

#### Frontend Mobile

```bash
cd frontend/mobile
npm install
npm start             # Démarre Expo
```

Scanner le QR code avec Expo Go (iOS/Android)

#### ML Service

```bash
cd ml
pip install -r requirements.txt
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Service disponible sur : `http://localhost:8000`

---

## 🧪 Tests

### Tests unitaires (Backend)

```bash
cd backend
npm run test          # Jest unit tests
npm run test:cov      # Avec coverage
```

### Tests E2E (Backend)

```bash
cd backend
npm run test:e2e
```

### Tests E2E (Frontend - Cypress)

```bash
# Démarrer les services d'abord
docker-compose up -d

# Lancer Cypress
cd tests/e2e
npx cypress open      # Mode interactif
npx cypress run       # Mode headless
```

### Coverage cible
- **Backend** : ≥ 70%
- **Critical paths** : ≥ 80% (auth, questionnaire scoring, GDPR)

---

## 📦 Déploiement

### Production avec Kubernetes

1. **Build images Docker**

```bash
docker build -t nutrition-humeur/backend:latest ./backend
docker build -t nutrition-humeur/ml:latest ./ml
docker push nutrition-humeur/backend:latest
docker push nutrition-humeur/ml:latest
```

2. **Configurer secrets Kubernetes**

```bash
cp infra/k8s/secrets.example.yaml infra/k8s/secrets.yaml
# Éditer secrets.yaml avec vraies valeurs
kubectl apply -f infra/k8s/secrets.yaml
```

3. **Déployer**

```bash
kubectl apply -f infra/k8s/
```

4. **Vérifier**

```bash
kubectl get pods
kubectl get services
kubectl get ingress
```

### CI/CD avec GitHub Actions

Le pipeline CI/CD est automatique :

- **Pull Requests** : Lint + Tests + Build
- **Push sur `main`** : Deploy automatique en production

Workflow : `.github/workflows/ci.yml`

---

## 🔐 Conformité RGPD & HDS

### RGPD (Implémenté)

✅ **Consentements granularisés**
- Collecte données de santé
- Emails marketing
- Tracking analytics
- Partage de données

✅ **Droits des utilisateurs**
- Export complet des données (`GET /api/v1/gdpr/export`)
- Suppression de compte (`DELETE /api/v1/gdpr/delete`)
- Soft delete + anonymisation des données

✅ **Audit trail**
- Logs de toutes actions sensibles (connexion, export, suppression)
- IP tracking
- Métadonnées complètes

### HDS (Hébergement de Données de Santé)

⚠️ **Prérequis pour mise en conformité HDS** :

1. **Hébergeur certifié HDS** (ex : OVHcloud, Scaleway, AWS avec contrat HDS)
2. **Chiffrement** :
   - TLS 1.3 en transit (activé en prod)
   - Chiffrement at-rest PostgreSQL
3. **Contrats** :
   - DPA (Data Processing Agreement) avec hébergeur
   - BAA si applicable
4. **Audit de sécurité** externe
5. **Procédures documentées** (incident response, backup, disaster recovery)

Voir `docs/HDS_READINESS.md` pour guide complet.

---

## 📚 API Documentation

### Swagger / OpenAPI

Documentation interactive disponible à : `http://localhost:4000/api/docs`

### Endpoints principaux

#### Authentication
- `POST /api/v1/auth/register` - Inscription
- `POST /api/v1/auth/login` - Connexion
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/auth/oauth/google` - OAuth Google

#### Users
- `GET /api/v1/users/me` - Profil utilisateur
- `PUT /api/v1/users/me` - Mise à jour profil
- `PUT /api/v1/users/me/consent` - Gestion consentements

#### Questionnaire
- `POST /api/v1/questionnaire/initial` - Questionnaire initial (PHQ-9 + WHO-5)

#### Mood
- `POST /api/v1/mood` - Check-in humeur
- `GET /api/v1/mood` - Timeline humeur
- `GET /api/v1/mood/stats` - Statistiques

#### Nutrition
- `GET /api/v1/plans` - Plan nutritionnel actuel
- `GET /api/v1/plans/history` - Historique des plans

#### Supplements
- `GET /api/v1/supplements/search` - Recherche compléments
- `GET /api/v1/supplements/:id` - Détail complément

#### Subscriptions
- `POST /api/v1/subscriptions/create` - Créer session Stripe
- `GET /api/v1/subscriptions/me` - Mon abonnement
- `POST /api/v1/subscriptions/webhook` - Webhook Stripe

#### GDPR
- `GET /api/v1/gdpr/export` - Export données
- `DELETE /api/v1/gdpr/delete` - Supprimer compte

#### Admin (requires ADMIN role)
- `GET /api/v1/admin/users` - Liste utilisateurs
- `GET /api/v1/admin/alerts/critical` - Alertes critiques
- `GET /api/v1/admin/dashboard` - Stats dashboard

---

## 🔑 Credentials par défaut (Développement)

### Admin
- Email : `admin@nutrition-humeur.test`
- Password : `Password123!`

### User de test
- Email : `camille@example.test`
- Password : `Password123!`

⚠️ **Changer en production !**

---

## 🤝 Contributing

Contributions bienvenues ! Voir [CONTRIBUTING.md](CONTRIBUTING.md)

### Workflow
1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

### Code Style
- **TypeScript** : ESLint + Prettier
- **Python** : Black + isort
- Tests requis pour nouvelles features

---

## 📄 License

MIT License - Voir [LICENSE](LICENSE)

---

## 📞 Support

- 📧 Email : support@nutrition-humeur.test
- 🐛 Issues : [GitHub Issues](https://github.com/nutrition-humeur/app/issues)
- 📚 Wiki : [Documentation complète](https://github.com/nutrition-humeur/app/wiki)

---

## 🙏 Crédits

### Questionnaires validés
- **PHQ-9** : Patient Health Questionnaire (Kroenke et al., 2001)
- **WHO-5** : WHO Well-Being Index (WHO, 1998)

### Ressources d'aide
- **3114** - Numéro national de prévention du suicide (France)
- **SOS Amitié** - 09 72 39 40 50

---

**Fait avec ❤️ pour le bien-être mental**
