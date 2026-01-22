# Document de Tâches Détaillées - Projet Gestion des Congés

## Vue d'ensemble du projet

**Nom du projet** : Gestion des Congés  
**Objectif** : Permettre aux employés de déposer des demandes de congé et aux administrateurs de les gérer et valider  
**Stack technique** : Next.js + TypeScript + shadcn/ui (Frontend) | Node.js/Express + PostgreSQL (Backend Microservices)  
**Durée estimée** : 12 semaines (3 mois)

---

## Phase 1 : Setup & Infrastructure

### Objectif
Initialiser le projet frontend et backend avec les configurations de base, le système de fichiers, et les dépendances essentielles.

### Critères de test indépendant
- Frontend : Projet Next.js bootstrappé avec TypeScript, eslint, prettier configurés
- Backend : 3 services microservices initialisés avec structure de base
- Base de données : PostgreSQL configurée localement ou sur cloud

---

## Phase 2 : Authentification & Gestion Utilisateurs (User Service)

### Objectif
Implémenter un système d'authentification sécurisé avec gestion des rôles (Admin / Employé) et CRUD utilisateur complet.

### User Stories
- **US1** : En tant qu'employé, je peux me connecter avec email/password
- **US2** : En tant qu'admin, je peux créer/modifier/supprimer des utilisateurs
- **US3** : En tant qu'utilisateur, je peux modifier mon profil et mot de passe

### Critères de test indépendant
- Authentification JWT fonctionnelle
- Page Login affichée correctement
- Redirection automatique selon rôle (Admin → Dashboard Admin, Employé → Dashboard Employé)
- Déconnexion fonctionnelle
- Gestion des tokens (refresh token)

### Tâches Frontend - Authentification

- [ ] T001 Créer page Login.tsx dans `app/auth/Login.tsx`
- [ ] T002 Créer formulaire connexion avec email et mot de passe dans `components/FormLogin.tsx`
- [ ] T003 Ajouter validation formulaire (email, password requis) dans `app/auth/Login.tsx`
- [ ] T004 [P] Créer composant Card.tsx pour layout formulaire dans `components/ui/card.tsx`
- [ ] T005 [P] Créer composant Button.tsx stylisé dans `components/ui/button.tsx`
- [ ] T006 [P] Créer composant Input.tsx pour champs texte dans `components/ui/input.tsx`
- [ ] T007 Intégrer NextAuth.js pour gestion authentification dans `lib/auth.ts`
- [ ] T008 Configurer JWT dans `pages/api/auth/[...nextauth].ts`
- [ ] T009 Créer page de redirection post-login selon rôle dans `middleware.ts`
- [ ] T010 [P] Ajouter gestion d'erreur authentification dans `components/FormLogin.tsx`

### Tâches Backend - User Service

- [ ] T011 Initialiser User Service (Express ou NestJS) dans `backend/user-service/`
- [ ] T012 Créer model User (id, email, password, firstName, lastName, role) dans `backend/user-service/src/models/User.ts`
- [ ] T013 Créer contrôleur User (CRUD) dans `backend/user-service/src/controllers/UserController.ts`
- [ ] T014 [P] Créer service User (logique métier) dans `backend/user-service/src/services/UserService.ts`
- [ ] T015 [P] Créer middleware Auth JWT dans `backend/user-service/src/middleware/auth.ts`
- [ ] T016 Créer endpoints :
  - `POST /api/auth/register` - Créer utilisateur
  - `POST /api/auth/login` - Connexion
  - `GET /api/users` - Lister utilisateurs
  - `GET /api/users/:id` - Récupérer utilisateur
  - `PUT /api/users/:id` - Modifier utilisateur
  - `DELETE /api/users/:id` - Supprimer utilisateur
  - Fichier : `backend/user-service/src/routes/userRoutes.ts`
- [ ] T017 Hashage password avec bcrypt dans `backend/user-service/src/services/UserService.ts`
- [ ] T018 Générer et valider JWT tokens dans `backend/user-service/src/middleware/auth.ts`
- [ ] T019 Configurer base de données PostgreSQL dans `backend/user-service/src/config/database.ts`
- [ ] T020 Créer migrations database pour User table dans `backend/user-service/migrations/`

### Tâches Intégration API

- [ ] T021 Créer client API dans `lib/api.ts` pour appels User Service
- [ ] T022 Implémenter appel login dans `components/FormLogin.tsx`
- [ ] T023 Implémenter refresh token automatique dans `lib/api.ts`
- [ ] T024 Créer context/hook pour gérer user state dans `lib/hooks/useAuth.ts`

---

## Phase 3 : Dashboard Admin & Management (Leave Service - Partie 1)

### Objectif
Créer l'interface Admin complète avec gestion des employés, liste des demandes de congé, et système de validation/refus. Implémenter le Leave Service pour CRUD congés.

### User Stories
- **US4** : En tant qu'admin, je vois la liste de tous les employés
- **US5** : En tant qu'admin, je vois la liste des demandes de congé en attente
- **US6** : En tant qu'admin, je peux valider ou refuser une demande de congé
- **US7** : En tant qu'admin, je vois des statistiques (congés pris, restants, etc.)

### Critères de test indépendant
- Dashboard Admin affichable après login
- Liste employés chargée et affichée
- Liste congés chargée avec statuts
- Boutons Valider/Refuser fonctionnels
- Statistiques calculées correctement

### Tâches Frontend - Dashboard Admin

- [ ] T025 Créer AdminDashboard.tsx dans `app/dashboard/admin/AdminDashboard.tsx`
- [ ] T026 [P] Créer composant Navbar.tsx pour navigation dans `components/Navbar.tsx`
- [ ] T027 [P] Créer composant Sidebar.tsx pour menu latéral dans `components/Sidebar.tsx`
- [ ] T028 [P] Créer composant Table.tsx réutilisable dans `components/ui/table.tsx`
- [ ] T029 Intégrer Table pour affichage employés dans `app/dashboard/admin/AdminDashboard.tsx`
- [ ] T030 Intégrer Table pour affichage demandes congés dans `app/dashboard/admin/AdminDashboard.tsx`
- [ ] T031 Créer boutons Valider / Refuser congés dans `components/LeaveActionButtons.tsx`
- [ ] T032 Créer composant Modal.tsx pour confirmations dans `components/ui/modal.tsx`
- [ ] T033 Ajouter Modal confirmation validation/refus dans `components/LeaveActionButtons.tsx`
- [ ] T034 [P] Créer composant Card.tsx pour statistiques dans `components/StatCard.tsx`
- [ ] T035 [P] Créer graphique statistiques (Chart.js ou Recharts) dans `components/LeaveStats.tsx`
- [ ] T036 Calculer et afficher :
  - Total congés restants par employé
  - Total congés pris (année courante)
  - Demandes en attente / approuvées / refusées
  - Fichier : `components/LeaveStats.tsx`
- [ ] T037 Ajouter filtres sur tables (date, statut, employé) dans `components/TableFilters.tsx`
- [ ] T038 [P] Créer composant Badge.tsx pour statuts dans `components/ui/badge.tsx`
- [ ] T039 Afficher statuts congé avec Badge (Pending, Approved, Rejected) dans `app/dashboard/admin/AdminDashboard.tsx`

### Tâches Backend - Leave Service

- [ ] T040 Initialiser Leave Service dans `backend/leave-service/`
- [ ] T041 Créer model Leave (id, userId, startDate, endDate, reason, status, approvedBy, createdAt) dans `backend/leave-service/src/models/Leave.ts`
- [ ] T042 [P] Créer contrôleur Leave dans `backend/leave-service/src/controllers/LeaveController.ts`
- [ ] T043 [P] Créer service Leave pour logique métier dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T044 Créer endpoints :
  - `GET /api/leaves` - Lister tous les congés
  - `GET /api/leaves/:id` - Récupérer congé
  - `GET /api/leaves/user/:userId` - Lister congés utilisateur
  - `POST /api/leaves` - Créer demande congé
  - `PUT /api/leaves/:id` - Modifier demande
  - `DELETE /api/leaves/:id` - Supprimer demande
  - `PUT /api/leaves/:id/approve` - Approuver
  - `PUT /api/leaves/:id/reject` - Refuser
  - Fichier : `backend/leave-service/src/routes/leaveRoutes.ts`
- [ ] T045 Implémenter validation demande congé (dates, solde) dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T046 Implémenter calcul solde congés dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T047 Configurer connexion à User Service pour récupérer infos utilisateur dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T048 Créer migrations database pour Leave table dans `backend/leave-service/migrations/`
- [ ] T049 Configurer PostgreSQL dans `backend/leave-service/src/config/database.ts`

### Tâches Intégration API - Admin

- [ ] T050 Créer requêtes API pour récupérer liste employés dans `lib/api.ts`
- [ ] T051 Créer requêtes API pour récupérer liste congés dans `lib/api.ts`
- [ ] T052 Créer requêtes API pour approver/reject congés dans `lib/api.ts`
- [ ] T053 Intégrer appels API dans AdminDashboard.tsx pour chargement données
- [ ] T054 Ajouter gestion d'erreur et loading states dans `app/dashboard/admin/AdminDashboard.tsx`

---

## Phase 4 : Dashboard Employé & Demandes de Congé

### Objectif
Créer l'interface Employé complète avec formulaire de demande de congé, historique des demandes, et profil utilisateur.

### User Stories
- **US8** : En tant qu'employé, je peux déposer une demande de congé
- **US9** : En tant qu'employé, je vois l'historique de mes demandes
- **US10** : En tant qu'employé, je vois le solde de mes congés

### Critères de test indépendant
- Dashboard Employé affichable après login
- Formulaire demande congé fonctionnel et validé
- Historique des demandes chargé et affiché
- Solde congés calculé et affiché

### Tâches Frontend - Dashboard Employé

- [ ] T055 Créer EmployeeDashboard.tsx dans `app/dashboard/employee/EmployeeDashboard.tsx`
- [ ] T056 Créer formulaire demande congé dans `components/LeaveRequestForm.tsx`
- [ ] T057 Ajouter date pickers (start/end date) dans `components/LeaveRequestForm.tsx`
- [ ] T058 [P] Créer composant DatePicker.tsx dans `components/ui/datepicker.tsx`
- [ ] T059 [P] Créer composant Textarea.tsx pour raison congé dans `components/ui/textarea.tsx`
- [ ] T060 Ajouter validation formulaire (dates obligatoires, date fin > date début) dans `components/LeaveRequestForm.tsx`
- [ ] T061 Afficher solde congés disponible dans `components/LeaveBalance.tsx`
- [ ] T062 Créer tableau historique demandes congés dans `components/LeaveHistory.tsx`
- [ ] T063 Afficher statuts demandes avec couleurs (Pending=Orange, Approved=Green, Rejected=Red) dans `components/LeaveHistory.tsx`
- [ ] T064 Créer page profil utilisateur dans `app/profile/Profile.tsx`
- [ ] T065 Ajouter formulaire modification profil (nom, prénom) dans `app/profile/Profile.tsx`
- [ ] T066 Ajouter section modification mot de passe dans `app/profile/Profile.tsx`

### Tâches Backend - Leave Service (Partie 2)

- [ ] T067 Implémenter logique calcul jours de congé dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T068 Implémenter vérification chevauchement congés dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T069 Créer événement "leave created" pour notification dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T070 Ajouter audit trail (logs des validations/refus) dans `backend/leave-service/src/services/LeaveService.ts`

### Tâches Frontend - Profile & Intégration API

- [ ] T071 Créer requêtes API pour profil utilisateur dans `lib/api.ts`
- [ ] T072 Créer requête API pour modification profil dans `lib/api.ts`
- [ ] T073 Créer requête API pour changement mot de passe dans `lib/api.ts`
- [ ] T074 Intégrer appels API dans Profile.tsx
- [ ] T075 Intégrer appel POST leave dans LeaveRequestForm.tsx
- [ ] T076 Intégrer appel GET leaves user dans EmployeeDashboard.tsx
- [ ] T077 Ajouter confirmation post-soumission demande dans `components/LeaveRequestForm.tsx`

---

## Phase 5 : Notifications par Email (Notification Service)

### Objectif
Implémenter le système de notifications par email automatiques lors des étapes clés (dépôt, approbation, refus).

### User Stories
- **US11** : En tant qu'employé, je reçois un email quand ma demande est approuvée
- **US12** : En tant qu'employé, je reçois un email quand ma demande est refusée
- **US13** : En tant qu'admin, je reçois un email quand une demande est déposée

### Critères de test indépendant
- Service Notification répond aux appels
- Emails envoyés au bon destinataire
- Templates emails corrects (FR, EN, AR, DE, NL)
- Logs notification présents

### Tâches Backend - Notification Service

- [ ] T078 Initialiser Notification Service dans `backend/notification-service/`
- [ ] T079 Créer model Notification (id, userId, type, status, emailSent, createdAt) dans `backend/notification-service/src/models/Notification.ts`
- [ ] T080 [P] Créer contrôleur Notification dans `backend/notification-service/src/controllers/NotificationController.ts`
- [ ] T081 [P] Créer service Notification dans `backend/notification-service/src/services/NotificationService.ts`
- [ ] T082 Configurer SMTP (Gmail, SendGrid, ou autre) dans `backend/notification-service/src/config/email.ts`
- [ ] T083 Créer templates email pour :
  - Nouvelle demande de congé (Admin)
  - Demande approuvée (Employé)
  - Demande refusée (Employé)
  - Fichiers : `backend/notification-service/src/templates/`
- [ ] T084 Créer endpoints :
  - `POST /api/notifications/send-email` - Envoyer email
  - `GET /api/notifications` - Lister notifications
  - Fichier : `backend/notification-service/src/routes/notificationRoutes.ts`
- [ ] T085 Intégrer événements Leave Service vers Notification Service dans `backend/leave-service/src/services/LeaveService.ts`
- [ ] T086 Créer migrations database pour Notification table dans `backend/notification-service/migrations/`

### Tâches Frontend - Notifications

- [ ] T087 Créer page Notifications dans `app/notifications/Notifications.tsx`
- [ ] T088 Afficher liste notifications reçues dans `app/notifications/Notifications.tsx`
- [ ] T089 [P] Créer composant NotificationIcon.tsx pour badge dans `components/NotificationIcon.tsx`
- [ ] T090 [P] Créer composant NotificationBell.tsx dans Navbar dans `components/NotificationBell.tsx`
- [ ] T091 Intégrer appels API pour récupérer notifications dans `app/notifications/Notifications.tsx`

---

## Phase 6 : Multilangue & Intégration Complète

### Objectif
Ajouter support multilingue (FR, EN, AR, DE, NL) et finaliser l'intégration de tous les composants.

### User Stories
- **US14** : En tant qu'utilisateur, je peux changer la langue de l'interface
- **US15** : Tous les contenus sont traduits dans les 5 langues

### Critères de test indépendant
- Changement de langue fonctionnel
- Toutes les pages en FR, EN, AR, DE, NL
- Dates/formats selon localisation

### Tâches Frontend - Multilangue

- [ ] T092 Installer et configurer i18n (next-i18n-router ou i18next) dans `lib/i18n/`
- [ ] T093 Créer fichiers de traduction :
  - FR : `public/locales/fr/common.json`
  - EN : `public/locales/en/common.json`
  - AR : `public/locales/ar/common.json`
  - DE : `public/locales/de/common.json`
  - NL : `public/locales/nl/common.json`
- [ ] T094 Ajouter hook useTranslation dans composants clés
- [ ] T095 Créer sélecteur langue dans Navbar dans `components/LanguageSelector.tsx`
- [ ] T096 Implémenter changement langue dynamique dans toute l'app

### Tâches Intégration & Finalisations

- [ ] T097 [P] Créer layout principal avec Navbar + Sidebar dans `app/layout.tsx`
- [ ] T098 [P] Ajouter routing protégée (redirection non-authentifiés) dans `middleware.ts`
- [ ] T099 Configurer variables d'environnement (API_URL, JWT_SECRET, etc.) dans `.env.local`
- [ ] T100 [P] Ajouter spinner/loader global dans `components/LoadingSpinner.tsx`
- [ ] T101 [P] Ajouter toast notifications pour feedback utilisateur dans `components/Toast.tsx`
- [ ] T102 Tester tous les workflows end-to-end

---

## Phase 7 : Tests Unitaires & Intégration

### Objectif
Couvrir le code avec des tests unitaires et d'intégration pour assurer la qualité et la maintenabilité.

### Critères de test indépendant
- Couverture tests > 80%
- Tous les services testés
- API endpoints testés

### Tâches Tests Frontend

- [ ] T103 Configurer Jest + React Testing Library dans `jest.config.js`
- [ ] T104 [P] Créer tests Login page dans `__tests__/pages/auth/Login.test.tsx`
- [ ] T105 [P] Créer tests AdminDashboard dans `__tests__/pages/dashboard/AdminDashboard.test.tsx`
- [ ] T106 [P] Créer tests EmployeeDashboard dans `__tests__/pages/dashboard/EmployeeDashboard.test.tsx`
- [ ] T107 [P] Créer tests LeaveRequestForm dans `__tests__/components/LeaveRequestForm.test.tsx`
- [ ] T108 [P] Créer tests API client dans `__tests__/lib/api.test.ts`

### Tâches Tests Backend

- [ ] T109 Configurer Jest dans `backend/user-service/jest.config.js`
- [ ] T110 [P] Créer tests User Service dans `backend/user-service/src/__tests__/UserService.test.ts`
- [ ] T111 [P] Créer tests User endpoints dans `backend/user-service/src/__tests__/userRoutes.test.ts`
- [ ] T112 [P] Créer tests Leave Service dans `backend/leave-service/src/__tests__/LeaveService.test.ts`
- [ ] T113 [P] Créer tests Leave endpoints dans `backend/leave-service/src/__tests__/leaveRoutes.test.ts`
- [ ] T114 [P] Créer tests Notification Service dans `backend/notification-service/src/__tests__/NotificationService.test.ts`

### Tâches Tests E2E

- [ ] T115 Configurer Cypress dans `cypress.config.js`
- [ ] T116 Créer test E2E login dans `cypress/e2e/auth.cy.ts`
- [ ] T117 Créer test E2E admin workflow dans `cypress/e2e/admin-workflow.cy.ts`
- [ ] T118 Créer test E2E employee workflow dans `cypress/e2e/employee-workflow.cy.ts`

---

## Phase 8 : Optimisation & DevOps

### Objectif
Optimiser performance, sécurité, ajouter logging/monitoring, et préparer le déploiement.

### Critères de test indépendant
- Frontend Lighthouse score > 80
- Backend response time < 200ms
- Docker images buildées

### Tâches Performance

- [ ] T119 [P] Ajouter code splitting Next.js dans `next.config.ts`
- [ ] T120 [P] Optimiser images avec next/image dans composants
- [ ] T121 [P] Ajouter caching HTTP headers dans `next.config.ts`
- [ ] T122 [P] Ajouter database indexing dans `backend/*/migrations/`

### Tâches Sécurité

- [ ] T123 Ajouter CORS configuration dans `backend/*/middleware/cors.ts`
- [ ] T124 Ajouter validation input/sanitization dans tous endpoints
- [ ] T125 Ajouter rate limiting dans `backend/*/middleware/rateLimit.ts`
- [ ] T126 Configurer helmet.js pour headers sécurité dans `backend/*/config/`

### Tâches DevOps

- [ ] T127 Créer Dockerfile pour User Service dans `backend/user-service/Dockerfile`
- [ ] T128 [P] Créer Dockerfile pour Leave Service dans `backend/leave-service/Dockerfile`
- [ ] T129 [P] Créer Dockerfile pour Notification Service dans `backend/notification-service/Dockerfile`
- [ ] T130 [P] Créer Dockerfile pour Frontend dans `Dockerfile`
- [ ] T131 Créer docker-compose.yml pour environnement local dans `docker-compose.yml`
- [ ] T132 Ajouter .dockerignore files dans chaque service
- [ ] T133 [P] Configurer GitHub Actions workflow build/test dans `.github/workflows/build.yml`
- [ ] T134 [P] Configurer GitHub Actions workflow deploy dans `.github/workflows/deploy.yml`
- [ ] T135 [P] Ajouter logging centralisé (Winston, Morgan) dans chaque service
- [ ] T136 [P] Ajouter monitoring avec New Relic / Datadog (optionnel)

---

## Phase 9 : Déploiement Production

### Objectif
Déployer l'application en production sur les plateformes cloud appropriées.

### Critères de test indépendant
- Frontend accessible publiquement
- Backend microservices accessible via API
- Base de données PostgreSQL production
- CI/CD pipeline automatisé

### Tâches Déploiement Frontend

- [ ] T137 Configurer Vercel deployment dans `vercel.json`
- [ ] T138 Configurer variables d'environnement production dans Vercel
- [ ] T139 Déployer frontend sur Vercel

### Tâches Déploiement Backend

- [ ] T140 [P] Déployer User Service sur Railway/Render/AWS
- [ ] T141 [P] Déployer Leave Service sur Railway/Render/AWS
- [ ] T142 [P] Déployer Notification Service sur Railway/Render/AWS
- [ ] T143 [P] Configurer PostgreSQL production (RDS/Railway)
- [ ] T144 Créer secrets management (.env production)
- [ ] T145 Tester endpoints en production

### Tâches Post-Déploiement

- [ ] T146 Configurer monitoring production
- [ ] T147 Ajouter alertes (errors, downtime)
- [ ] T148 Créer documentation utilisateur
- [ ] T149 Créer guide administrateur
- [ ] T150 Former utilisateurs finaux

---

## Dépendances entre tâches

```
Phase 1 : Setup
    ↓
Phase 2 : Auth & User Service (T001-T024)
    ↓
Phase 3 : Dashboard Admin & Leave Service (T025-T077)
    ↓
Phase 4 : Dashboard Employé (T055-T077)
    ↓
Phase 5 : Notification Service (T078-T091)
    ↓
Phase 6 : Multilangue & Intégration (T092-T102)
    ↓
Phase 7 : Tests (T103-T118)
    ↓
Phase 8 : Optimisation & DevOps (T119-T136)
    ↓
Phase 9 : Déploiement Production (T137-T150)
```

---

## Opportunités de parallélisation

### Par Phase

**Phase 2** : Frontend et Backend User Service peuvent être développés en parallèle (T001-T010 ∥ T011-T049)

**Phase 3** : Dashboard Admin et Leave Service peuvent être développés en parallèle (T025-T054 ∥ T040-T070)

**Phase 4** : Notification Service peut être développé en parallèle avec Dashboard Employé

**Phase 7** : Tests Frontend, Backend, E2E peuvent être développés en parallèle (T103-T108 ∥ T109-T114 ∥ T115-T118)

**Phase 8** : Performance, Sécurité, DevOps peuvent être parallélisés (T119-T122 ∥ T123-T126 ∥ T127-T136)

**Phase 9** : Déploiements services Backend peuvent être parallélisés (T140 ∥ T141 ∥ T142)

---

## Statut des tâches

| Tâche | Statut | Assigné | % Complété |
|-------|--------|--------|-----------|
| T001-T024 | À faire | - | 0% |
| T025-T054 | À faire | - | 0% |
| T055-T077 | À faire | - | 0% |
| T078-T091 | À faire | - | 0% |
| T092-T102 | À faire | - | 0% |
| T103-T118 | À faire | - | 0% |
| T119-T136 | À faire | - | 0% |
| T137-T150 | À faire | - | 0% |

---

## Notes importantes

- **Utiliser les composants shadcn/ui autant que possible** pour cohérence UI
- **Tester chaque tâche indépendamment** avant de passer à la suivante
- **Commiter régulièrement** sur Git (une tâche = un commit)
- **Documenter en cours de route** (README, JSDoc, API docs)
- **Demander review** avant merge sur main
- **Monitoring en continu** de la couverture de tests
- **Rapport hebdomadaire** de progression