# Document de Planification - Projet Gestion des Congés

## 1. Structure globale du projet Frontend (Next.js + shadcn/ui)

```
frontend/
├── app/
│   ├── dashboard/
│   │   ├── admin/
│   │   │   └── AdminDashboard.tsx
│   │   └── employee/
│   │       └── EmployeeDashboard.tsx
│   ├── auth/
│   │   └── Login.tsx
│   └── profile/
│       └── Profile.tsx
│
├── components/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── Table.tsx
│   ├── Modal.tsx
│   └── Form.tsx
│
├── lib/
│   └── api.ts
│
└── styles/
    └── theme.ts
```

## 2. Structure globale Backend (microservices)

```
backend/
├── user-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   ├── package.json
│   └── Dockerfile
│
├── leave-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   ├── package.json
│   └── Dockerfile
│
└── notification-service/
    ├── src/
    │   ├── controllers/
    │   ├── services/
    │   ├── models/
    │   └── routes/
    ├── package.json
    └── Dockerfile
```

## 3. Roadmap & Phases de développement

### Phase 1 : Authentification / User management
- **Objectif** : Implémenter l'authentification sécurisée et la gestion des utilisateurs
- **Durée estimée** : 2 semaines
- **Livrables** :
  - Service User complet (CRUD)
  - Auth JWT fonctionnelle
  - Page Login (Frontend)
  - Gestion des rôles (Admin / Employé)

### Phase 2 : CRUD Congés
- **Objectif** : Implémenter la gestion complète des demandes de congé
- **Durée estimée** : 2 semaines
- **Livrables** :
  - Service Leave complet (CRUD)
  - API endpoints pour congés
  - Validation des demandes
  - Statuts de congé (Pending, Approved, Rejected)

### Phase 3 : Dashboard Admin et Employé
- **Objectif** : Créer les interfaces d'administration et employé
- **Durée estimée** : 3 semaines
- **Livrables** :
  - Dashboard Admin avec listes et statistiques
  - Dashboard Employé avec historique
  - Composants réutilisables (Table, Form, Modal, Card)
  - Sidebar et Navbar intégrés

### Phase 4 : Notifications par email
- **Objectif** : Implémenter le système de notifications
- **Durée estimée** : 1.5 semaine
- **Livrables** :
  - Service Notification complet
  - Intégration email (SMTP)
  - Notifications au dépôt / validation / refus
  - Gestion des alertes dans le frontend

### Phase 5 : Tests et optimisation
- **Objectif** : Valider et optimiser le projet
- **Durée estimée** : 2 semaines
- **Livrables** :
  - Tests unitaires (Services)
  - Tests d'intégration (APIs)
  - Tests E2E (Frontend)
  - Optimisation performance

### Phase 6 : Déploiement et CI/CD
- **Objectif** : Déployer et configurer le pipeline CI/CD
- **Durée estimée** : 1.5 semaine
- **Livrables** :
  - Dockerisation des microservices
  - CI/CD pipeline (GitHub Actions / GitLab CI)
  - Déploiement frontend / backend
  - Documentation déploiement

## 4. Tâches principales à réaliser

### Frontend (Next.js + TypeScript + shadcn/ui)
- [ ] Créer structure pages Dashboard Admin
- [ ] Créer structure pages Dashboard Employé
- [ ] Créer page Login avec authentification
- [ ] Créer et intégrer Sidebar
- [ ] Créer et intégrer Navbar
- [ ] Créer composant Table pour affichage listes
- [ ] Créer composant Form pour demandes congé
- [ ] Créer composant Modal pour confirmations
- [ ] Intégrer shadcn/ui components (Button, Card, Badge, etc.)
- [ ] Intégrer multilangue (FR/EN/AR/DE/NL)
- [ ] Intégrer API client pour communication backend
- [ ] Responsive design mobile-first
- [ ] Gestion d'état (Redux / Zustand / Context API)
- [ ] Tests Frontend (Jest, Vitest, Cypress)

### Backend Microservices (Node.js / Express ou NestJS)
- [ ] Créer microservice User avec CRUD complet
- [ ] Créer microservice Leave avec CRUD complet
- [ ] Créer microservice Notification
- [ ] Configurer PostgreSQL
- [ ] Implémenter Auth JWT
- [ ] Créer endpoints REST pour Users
- [ ] Créer endpoints REST pour Leaves
- [ ] Créer endpoints REST pour Notifications
- [ ] Validation et middleware
- [ ] Gestion d'erreurs centralisée
- [ ] Tests Backend (Jest, Mocha)
- [ ] Documentation API (Swagger / OpenAPI)

### DevOps & Infrastructure
- [ ] Dockeriser User Service
- [ ] Dockeriser Leave Service
- [ ] Dockeriser Notification Service
- [ ] Créer docker-compose.yml
- [ ] Configuration PostgreSQL Docker
- [ ] Configuration CI/CD GitHub Actions
- [ ] Configuration automatisation tests
- [ ] Déploiement frontend (Vercel / Netlify)
- [ ] Déploiement backend (AWS / Azure / DigitalOcean)
- [ ] Configuration monitoring

## 5. Priorités & dépendances

```
Auth (Phase 1)
    ↓
User Management (Phase 1)
    ↓
CRUD Congés (Phase 2)
    ↓
Dashboard Admin (Phase 3)
    ↓
Dashboard Employé (Phase 3)
    ↓
Notifications (Phase 4)
    ↓
Tests (Phase 5)
    ↓
Déploiement (Phase 6)
```

**Dépendances critiques** :
- ✓ Auth → Nécessaire avant Dashboard
- ✓ CRUD Users → Nécessaire avant CRUD Congés
- ✓ Backend → Nécessaire avant intégration Frontend
- ✓ CRUD Congés → Nécessaire avant Dashboard Employé
- ✓ Dashboard Employé → Nécessaire avant Notifications
- ✓ Tous les composants → Nécessaire avant Tests
- ✓ Tests réussis → Nécessaire avant Déploiement

## 6. Livrables par phase

### Phase 1 : Authentification & Gestion utilisateurs
- ✓ Auth JWT implémentée et testée
- ✓ Endpoints Users (GET, POST, PUT, DELETE)
- ✓ Page Login fonctionnelle
- ✓ Gestion des rôles (Admin / Employé)
- ✓ Middleware Auth intégré

### Phase 2 : CRUD Congés
- ✓ Service Leave complet
- ✓ Endpoints Leaves (GET, POST, PUT, DELETE)
- ✓ Validation des données
- ✓ Statuts congé opérationnels
- ✓ Tests unitaires Leave Service

### Phase 3 : Dashboard complet
- ✓ Dashboard Admin avec listes et statistiques
- ✓ Dashboard Employé avec historique
- ✓ Composants réutilisables intégrés
- ✓ Navigation fonctionnelle
- ✓ Responsive mobile-first
- ✓ Tests Frontend

### Phase 4 : Notifications intégrées
- ✓ Service Notification fonctionnel
- ✓ Emails envoyés au dépôt / validation / refus
- ✓ Gestion des alertes dans Frontend
- ✓ Tests Notification Service

### Phase 5 : Tests & Optimisation
- ✓ Couverture tests > 80%
- ✓ Tests E2E Dashboard
- ✓ Optimisation performance Frontend / Backend
- ✓ Sécurité validée
- ✓ Documentation technique

### Phase 6 : Déploiement & CI/CD
- ✓ Frontend déployé en production
- ✓ Backend microservices déployés
- ✓ CI/CD pipeline automatisé
- ✓ Monitoring et alertes configurés
- ✓ Guide déploiement et documentation utilisateur

## 7. Équipe & Ressources

### Ressources humaines
- 1 Developer Full-Stack (Frontend + Backend)
- 1 DevOps Engineer (Infrastructure, CI/CD)
- 1 QA/Test Engineer (Tests, validation)

### Technologies & Outils
- Frontend : Next.js, TypeScript, shadcn/ui, TailwindCSS
- Backend : Node.js, Express/NestJS, PostgreSQL
- DevOps : Docker, Docker-Compose, GitHub Actions
- Tests : Jest, Vitest, Cypress, Mocha
- Documentation : Swagger, Markdown

## 8. Jalons clés (Timeline)

| Semaine | Phase | Jalon |
|---------|-------|-------|
| 1-2 | Phase 1 | Auth & User Service en production |
| 3-4 | Phase 2 | Leave Service en production |
| 5-7 | Phase 3 | Dashboard complet fonctionnel |
| 8 | Phase 4 | Notifications intégrées |
| 9-10 | Phase 5 | Tests complets et validation |
| 11-12 | Phase 6 | Déploiement en production |

**Durée totale estimée** : 12 semaines (3 mois)