# Squelette du Projet Gestion des Congés

## 📁 Structure du Projet

### Frontend (Next.js + TypeScript + shadcn/ui)
```
app/
├── auth/login/page.tsx              # Page de connexion
├── dashboard/
│   ├── admin/page.tsx               # Dashboard Admin
│   └── employee/page.tsx            # Dashboard Employé
├── profile/page.tsx                 # Profil utilisateur
├── notifications/page.tsx           # Notifications
└── layout.tsx                       # Layout principal

components/
├── Navbar.tsx                       # Navigation principale
├── Sidebar.tsx                      # Menu latéral
├── LoadingSpinner.tsx               # Spinner de chargement
├── forms/
│   ├── LoginForm.tsx                # Formulaire login
│   └── LeaveRequestForm.tsx         # Formulaire demande congé
├── tables/
│   ├── LeaveTable.tsx               # Table congés
│   └── EmployeeTable.tsx            # Table employés
├── modals/                          # Modales (confirmations, etc.)
└── stats/                           # Composants statistiques

lib/
├── api.ts                           # Client API
├── types.ts                         # Types TypeScript
├── utils.ts                         # Utilitaires
└── hooks/
    └── useAuth.ts                   # Hook authentification

public/locales/
├── fr/common.json                   # Traductions français
├── en/common.json                   # Traductions anglais
├── ar/common.json                   # Traductions arabe
├── de/common.json                   # Traductions allemand
└── nl/common.json                   # Traductions néerlandais
```

### Backend (Microservices Node.js/Express)
```
backend/
├── user-service/
│   ├── src/
│   │   ├── controllers/             # Contrôleurs
│   │   ├── models/                  # Models database
│   │   ├── routes/                  # Routes API
│   │   ├── middleware/              # Middleware (Auth)
│   │   ├── config/                  # Configuration DB
│   │   ├── types/                   # Types TypeScript
│   │   └── index.ts                 # Point d'entrée
│   ├── package.json
│   ├── Dockerfile
│   ├── .env.example
│   └── tsconfig.json
│
├── leave-service/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── index.ts
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
└── notification-service/
    ├── src/
    └── package.json
```

### DevOps
```
.github/workflows/
├── build.yml                        # Build & test pipeline
└── deploy.yml                       # Deploy pipeline

docker-compose.yml                  # Orchestration services
.dockerignore                       # Fichiers à ignorer en build Docker
.env.example                        # Variables d'environnement exemple
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- PostgreSQL 15
- Docker & Docker Compose (optionnel)

### Installation Frontend
```bash
npm install
npm run dev
```
Frontend accessible sur: http://localhost:3000

### Installation Backend (avec Docker Compose)
```bash
docker-compose up -d
```

Services:
- User Service: http://localhost:3001
- Leave Service: http://localhost:3002
- PostgreSQL: localhost:5432

### Installation Backend (sans Docker)
```bash
# User Service
cd backend/user-service
cp .env.example .env
npm install
npm run dev

# Leave Service (nouveau terminal)
cd backend/leave-service
cp .env.example .env
npm install
npm run dev
```

## 📋 Checklist d'Implémentation

### Phase 1 : Auth & User Service
- [ ] Frontend: Page Login fonctionnelle
- [ ] Frontend: Redirection selon rôle (Admin/Employé)
- [ ] Backend: User Service CRUD complet
- [ ] Backend: Auth JWT implémentée
- [ ] Tests: Login/Register testés

### Phase 2 : Leave Service
- [ ] Backend: Leave Service CRUD complet
- [ ] Frontend: Dashboard Admin complet
- [ ] Frontend: Dashboard Employé complet
- [ ] Backend: Endpoints validation/refus congés
- [ ] Tests: Workflow complet testé

### Phase 3 : Notifications & Multilangue
- [ ] Backend: Notification Service (emails)
- [ ] Frontend: Multilangue (FR/EN/AR/DE/NL)
- [ ] Frontend: Sélecteur langue
- [ ] Tests: Notifications email envoyées

### Phase 4 : DevOps
- [ ] Docker: Images buildées pour chaque service
- [ ] CI/CD: GitHub Actions workflows
- [ ] Documentation: README & guide déploiement

## 📝 Comptes de Test

- **Admin**
  - Email: `admin@example.com`
  - Password: `password`
  - Rôle: admin

- **Employé**
  - Email: `employee@example.com`
  - Password: `password`
  - Rôle: employee

## 🔧 Configuration Environnement

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (user-service/.env)
```env
PORT=3001
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_conges
JWT_SECRET=your_jwt_secret_key_here
```

### Backend (leave-service/.env)
```env
PORT=3002
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_conges
JWT_SECRET=your_jwt_secret_key_here
```

## 📚 Endpoints API

### User Service (Port 3001)
- `POST /api/auth/register` - Créer un utilisateur
- `POST /api/auth/login` - Connexion
- `GET /api/users` - Lister utilisateurs (protégé)
- `GET /api/users/:id` - Récupérer utilisateur (protégé)
- `PUT /api/users/:id` - Modifier utilisateur (protégé)
- `DELETE /api/users/:id` - Supprimer utilisateur (protégé)

### Leave Service (Port 3002)
- `POST /api/leaves` - Créer demande congé (protégé)
- `GET /api/leaves` - Lister tous les congés (protégé)
- `GET /api/leaves/user/:userId` - Lister congés utilisateur (protégé)
- `PUT /api/leaves/:id` - Modifier demande (protégé)
- `PUT /api/leaves/:id/approve` - Approuver (protégé, admin)
- `PUT /api/leaves/:id/reject` - Refuser (protégé, admin)
- `DELETE /api/leaves/:id` - Supprimer (protégé)

## 🎨 Stack Technologique

### Frontend
- Next.js 16+ (App Router)
- TypeScript
- shadcn/ui
- TailwindCSS
- Next-i18n

### Backend
- Node.js 18+
- Express.js
- TypeScript
- PostgreSQL
- JWT

### DevOps
- Docker & Docker Compose
- GitHub Actions
- Vercel (Frontend)
- Railway/Render (Backend)

## 📖 Documentation Additionnelle

- [Guide d'implémentation complet](guide_implementation_gestion_conges.md)
- [Plan du projet](plan_projet_gestion_conges.md)
- [Tâches détaillées](tasks_projet_gestion_conges.md)
- [Spécifications](specifications_projet_gestion_conges.md)
- [Constitution du projet](constitution_projet_gestion_conges.md)

## 🆘 Dépannage

### Erreur de connexion API
- Vérifier que les services backend sont en cours d'exécution
- Vérifier les variables d'environnement (`NEXT_PUBLIC_API_URL`)
- Vérifier les logs: `docker logs <service-name>`

### Erreur base de données
- Vérifier PostgreSQL est en cours d'exécution
- Vérifier les variables d'environnement DB
- Vérifier les permissions d'accès

### Erreur authentification
- Vérifier le JWT_SECRET est le même partout
- Vérifier le token n'est pas expiré
- Vérifier localStorage pour authToken

## 📞 Support

Pour toute question ou problème, consultez:
- Les logs Docker: `docker-compose logs -f`
- La documentation technique
- Les issues GitHub du projet

---

**Dernière mise à jour**: 22 janvier 2026
