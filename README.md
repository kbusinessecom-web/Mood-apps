<!-- README.md: Présentation et guide d'utilisation du monorepo Nutrition & Humeur -->

## Nutrition & Humeur — Monorepo (MVP)

Application mobile + web avec backend NestJS, service ML (FastAPI), PostgreSQL, Redis, Docker, CI GitHub Actions. Cible 25–35 ans, langue FR. Respect RGPD (export/suppression), recommandations informatives sans allégation médicale.

### Architecture
- Backend: NestJS + TypeORM + PostgreSQL + Redis + Passport (JWT/OAuth) + Swagger
- Frontend Web: React + Vite + TailwindCSS + Redux Toolkit + React Router
- Mobile: React Native (Expo) + React Navigation + Redux Toolkit
- ML: FastAPI (Python) — moteur de règles simple (stub prêt pour ML)
- Tests: Jest (unit/intégration), RTL (frontend), Cypress (E2E)
- CI/CD: GitHub Actions (lint/test/build), Docker images, template déploiement k8s

### Démarrage rapide
1. Copier les variables et installer dépendances:
   - Backend: `cp .env.example backend/.env && cd backend && npm install`
   - Web: `cd frontend/web && npm install`
   - Mobile: `cd frontend/mobile && npm install`
2. Lancer l'environnement dev avec Docker:
   - À la racine: `docker-compose up --build`
3. Seeder la base (après que Postgres + backend soient up):
   - `cd backend && npm run seed`
4. Démarrer local (sans Docker) si besoin:
   - Backend: `cd backend && npm run start:dev`
   - Web: `cd frontend/web && npm run dev`
   - Mobile: `cd frontend/mobile && npm run dev`
5. Tests:
   - Backend unit/integration: `cd backend && npm run test` | couverture: `npm run test:cov`
   - Frontend unit: `cd frontend/web && npm run test`
   - E2E: `cd tests/e2e && npx cypress open`

### URLs utiles (dev)
- API Swagger: `http://localhost:4000/api/docs`
- API Health: `http://localhost:4000/api/v1/health`
- Web (Vite): `http://localhost:5173`
- Expo DevTools: `http://localhost:19002`
- ML stub: `http://localhost:8000/docs`

### Variables d'environnement (extrait)
Voir `.env.example` à la racine. Copiez-le vers `backend/.env` pour le backend.

### Sécurité & conformité
- JWT + refresh tokens (Redis), login social (Google), Stripe sandbox
- RGPD: export et suppression d'account, consentements granulaires
- PHQ-9/WHO-5: calculs, alerte si score critique (PHQ-9 ≥ 20) → message de ressource + email à l'admin
- Aucune allégation médicale, étiquetage « informatif » + niveau de preuve
- TLS requis en prod (config Nginx et notes dans `infra/`)

### HDS readiness (extrait)
- Prévoyez hébergeur certifié HDS, contrats sous-traitants, chiffrement au repos (Postgres, backups), journalisation accès, traçabilité, segmentation réseau, PRA/PCA. Voir `docs/HDS_READINESS.md`.

### Commandes principales
- `docker-compose up --build`
- `npm install` dans `backend`, `frontend/web`, `frontend/mobile`
- `npm run dev` (web/mobile) ou `npm run start:dev` (backend)
- `npm run seed` (backend)
- `npm run test` (unit) / `npx cypress open` (E2E)

### Disclaimer légal
Les informations sont fournies à titre informatif. Elles ne remplacent pas un avis médical. En cas d’alerte, contactez un professionnel de santé.

### Structure du repo
Voir l'arborescence décrite dans le ticket; ce monorepo respecte la structure attendue.
