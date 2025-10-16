# 🚀 Quickstart - Nutrition & Humeur

**Démarrage rapide en 5 minutes**

---

## ⚡ Lancement ultra-rapide (Docker Compose)

```bash
# 1. Cloner le projet
git clone https://github.com/nutrition-humeur/app.git
cd app

# 2. Configurer les variables d'environnement
cp .env.example .env

# 3. Démarrer tous les services
docker-compose up --build

# 🎉 C'est prêt !
```

### Services disponibles :

- 🌐 **Frontend Web** : http://localhost:5173
- 🔧 **Backend API** : http://localhost:4000
- 📚 **Swagger Docs** : http://localhost:4000/api/docs
- 🤖 **ML Service** : http://localhost:8000
- 🗄️ **PostgreSQL** : localhost:5432
- 🔴 **Redis** : localhost:6379

---

## 👤 Connexion par défaut

### Admin
```
Email: admin@nutrition-humeur.test
Password: Password123!
```

### Utilisateur de test
```
Email: camille@example.test
Password: Password123!
```

---

## 🧪 Seed la base de données

```bash
# Entrer dans le container backend
docker exec -it nutrition-humeur-backend sh

# Lancer le seed
npm run seed

# 🎉 Base de données peuplée avec :
# - 5 utilisateurs (1 admin + 4 users)
# - 30 entrées d'humeur
# - 15 compléments alimentaires
```

---

## 📱 Développement Mobile

```bash
cd frontend/mobile
npm install
npm start

# Scanner le QR code avec Expo Go (iOS/Android)
```

---

## 🧪 Lancer les tests

### Tests Backend
```bash
cd backend
npm run test           # Unit tests
npm run test:cov       # Avec coverage
npm run test:e2e       # Tests E2E
```

### Tests Frontend (Cypress)
```bash
# Démarrer les services d'abord
docker-compose up -d

# Lancer Cypress
cd tests/e2e
npx cypress open       # Mode interactif
npx cypress run        # Mode headless
```

---

## 📚 Documentation complète

- **README.md** : Guide complet
- **DELIVERABLES.md** : État des lieux du projet
- **docs/PRIVACY_POLICY_FR.md** : Politique de confidentialité
- **docs/HDS_READINESS.md** : Guide conformité HDS
- **Swagger** : http://localhost:4000/api/docs

---

## 🔑 API Endpoints clés

### Auth
```bash
# Register
curl -X POST http://localhost:4000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Pass123!","name":"Test User"}'

# Login
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"camille@example.test","password":"Password123!"}'
```

### Questionnaire
```bash
# Soumettre questionnaire initial (PHQ-9 + WHO-5)
curl -X POST http://localhost:4000/api/v1/questionnaire/initial \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "phq9Answers": [0,1,1,2,1,2,0,1,1],
    "who5Answers": [3,3,2,3,2],
    "additionalInfo": {"energy": 6, "stress": 7}
  }'
```

### Mood Check-in
```bash
# Check-in quotidien
curl -X POST http://localhost:4000/api/v1/mood \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"energy": 7, "stress": 5, "note": "Bonne journée"}'
```

### GDPR
```bash
# Export données
curl http://localhost:4000/api/v1/gdpr/export \
  -H "Authorization: Bearer YOUR_TOKEN"

# Supprimer compte
curl -X DELETE http://localhost:4000/api/v1/gdpr/delete \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🛠️ Commandes utiles

### Backend
```bash
cd backend
npm run start:dev      # Mode watch
npm run build          # Build production
npm run migration:run  # Run migrations
npm run seed           # Seed database
```

### Frontend Web
```bash
cd frontend/web
npm run dev            # Dev server (Vite)
npm run build          # Build production
npm run preview        # Preview build
```

### Frontend Mobile
```bash
cd frontend/mobile
npm start              # Expo dev server
npm run android        # Android emulator
npm run ios            # iOS simulator
```

### ML Service
```bash
cd ml
pip install -r requirements.txt
uvicorn app:app --reload
```

---

## 🐛 Troubleshooting

### Problème : Port déjà utilisé
```bash
# Voir quels ports sont utilisés
lsof -i :4000
lsof -i :5173

# Tuer le processus
kill -9 <PID>
```

### Problème : Database connection error
```bash
# Vérifier que PostgreSQL est up
docker-compose ps

# Redémarrer PostgreSQL
docker-compose restart postgres
```

### Problème : Module not found
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Structure du projet

```
/
├── backend/           # NestJS API
├── frontend/
│   ├── web/          # React + Vite
│   └── mobile/       # React Native + Expo
├── ml/               # FastAPI ML service
├── infra/            # K8s manifests
├── tests/            # E2E tests (Cypress)
├── docs/             # Documentation
├── .github/          # CI/CD workflows
└── docker-compose.yml
```

---

## 🚢 Déploiement en production

Voir **README.md** section "Déploiement" pour :
- Build images Docker
- Déploiement Kubernetes
- Configuration secrets
- CI/CD GitHub Actions

---

## 🆘 Support

- 📧 **Email** : support@nutrition-humeur.test
- 🐛 **Issues** : [GitHub Issues](https://github.com/nutrition-humeur/app/issues)
- 📚 **Docs** : [README.md](README.md)

---

**Fait avec ❤️ pour le bien-être mental**
