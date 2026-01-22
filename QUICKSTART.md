# Gestion des Congés - Guide de Démarrage

Ce squelette fournit une base complète pour développer une application de gestion des congés avec Next.js et microservices Node.js.

## 📦 Ce qui est inclus

### ✅ Frontend (Next.js + shadcn/ui)
- [x] Pages d'authentification (Login)
- [x] Dashboard Admin (gestion employés & congés)
- [x] Dashboard Employé (demande & historique)
- [x] Composants réutilisables (Table, Form, etc.)
- [x] API Client prêt à l'usage
- [x] Structure multilangue (FR/EN/AR/DE/NL)

### ✅ Backend (Microservices)
- [x] User Service (CRUD + Auth JWT)
- [x] Leave Service (CRUD congés)
- [x] Structures de base pour Notification Service
- [x] Middlewares d'authentification
- [x] Routes REST documentées

### ✅ DevOps
- [x] Docker & Docker Compose
- [x] GitHub Actions (Build pipeline)
- [x] Fichiers .env.example
- [x] Migrations SQL

## 🚀 Démarrage en 5 minutes

### Option 1: Avec Docker (Recommandé)
```bash
# Démarrer tous les services
docker-compose up -d

# Accéder à l'application
# Frontend: http://localhost:3000
# User Service: http://localhost:3001
# Leave Service: http://localhost:3002
```

### Option 2: Local (sans Docker)
```bash
# Terminal 1 - Frontend
npm install
npm run dev

# Terminal 2 - User Service
cd backend/user-service
npm install
npm run dev

# Terminal 3 - Leave Service
cd backend/leave-service
npm install
npm run dev

# Terminal 4 - PostgreSQL (ou utiliser votre instance locale)
# S'assurer que PostgreSQL est en cours d'exécution sur localhost:5432
```

## 📋 Prochaines Étapes

1. **Configurer la base de données**
   - Exécuter les migrations SQL dans `backend/MIGRATIONS.md`
   - Créer les utilisateurs de test

2. **Tester le flux complet**
   - Login avec: `admin@example.com` / `password`
   - Afficher le dashboard admin
   - Voir la liste des employés et demandes

3. **Développer les fonctionnalités manquantes**
   - Notification Service complet
   - Gestion des traductions multilingues
   - UI responsive pour mobile
   - Tests unitaires et E2E

4. **Déployer**
   - Frontend sur Vercel
   - Backend sur Railway/Render
   - CI/CD avec GitHub Actions

## 🔍 Structure du Code

Pour comprendre l'architecture:
1. Lire [README_SKELETON.md](README_SKELETON.md) - Vue d'ensemble
2. Lire [guide_implementation_gestion_conges.md](guide_implementation_gestion_conges.md) - Guide complet
3. Consulter les fichiers de configuration dans chaque service

## 🆘 Dépannage Courant

### Erreur: "Cannot connect to API"
- Vérifier que `NEXT_PUBLIC_API_URL` est correctement défini
- Vérifier que les services backend sont en cours d'exécution

### Erreur: "Relation users does not exist"
- Exécuter les migrations SQL
- Vérifier la connexion à PostgreSQL

### Erreur: "Invalid token"
- Vérifier que `JWT_SECRET` est le même dans tous les services
- Vérifier que le token n'est pas expiré

## 📞 Support & Ressources

- [Documentation complète](guide_implementation_gestion_conges.md)
- [Plan du projet](plan_projet_gestion_conges.md)
- [Tâches détaillées](tasks_projet_gestion_conges.md)
- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Express.js Docs](https://expressjs.com)

## 📝 Notes Importantes

- Ce squelette est prêt à être développé
- Tous les chemins d'accès aux fichiers sont configurés
- Les fichiers `.env.example` doivent être copiés en `.env`
- Les migrations SQL doivent être exécutées manuellement
- Les utilisateurs de test doivent être créés manuellement

---

**Prêt à coder ?** Commencez par les documents dans le dossier racine! 🎉
