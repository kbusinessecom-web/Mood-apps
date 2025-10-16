<!-- DELIVERABLES.md: Rapport court listant ce qui est implémenté et restes HDS -->

## Délivrables
- MVP complet: backend NestJS, web (Vite), mobile (Expo), ML stub FastAPI
- Endpoints principaux implémentés + Swagger à `/api/docs`
- Auth JWT + refresh (Redis), Google OAuth, Stripe sandbox (checkout + webhooks)
- PHQ-9/WHO-5 scoring + alerte critique (PHQ-9 ≥ 20) + email admin (log)
- RGPD: export et suppression (anonymisation + soft delete)
- Seeds: utilisateurs, MoodEntry, compléments
- Docker Compose dev, Dockerfiles, CI GitHub Actions, manifests k8s exemples
- Tests unit (backend, frontend) et E2E Cypress scaffolding

## HDS readiness – reste à faire
- Hébergement chez prestataire certifié HDS
- Chiffrement au repos (PostgreSQL TDE / LUKS, backups chiffrés)
- Journalisation HDS (accès aux données de santé), conservation, supervision SIEM
- Clauses contractuelles sous-traitants, PSSI, registre de traitement
- Durcissement Nginx, WAF, IDS/IPS, cloisonnement réseau, PRA/PCA testés
- DPO/RSI désignés, procédures d’exercice des droits
