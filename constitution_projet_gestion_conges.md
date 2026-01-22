# Document de Constitution du Projet

## 1. Nom du projet
**Gestion des Congés**

## 2. Objectif du projet
Permettre aux employés de déposer des demandes de congé, et aux administrateurs de gérer et valider ces demandes.

## 3. Public cible
Employés et administrateurs d’une entreprise.

## 4. Stack technique
- **Frontend** : Next.js + TypeScript + shadcn/ui  
- **Backend** : Microservices Node.js / Express ou NestJS  
- **Database** : PostgreSQL  
- **Auth** : JWT / NextAuth.js

## 5. Architecture
**Microservices**  
- Service Utilisateur (User Service)  
- Service Congés (Leave Service)  
- Service Notifications (Notification Service)

## 6. Langues
Français par défaut, possibilité multilingue (EN / AR / DE / NL)

## 7. Contraintes
- Responsive design mobile first  
- Dashboard sleek et moderne  
- UI réutilisable et minimaliste

## 8. Livrables attendus
- Frontend complet avec dashboard Admin et Employé  
- Backend avec API REST pour chaque microservice  
- Authentification sécurisée  
- Notifications de congé par email  
- Documentation technique et guide utilisateur