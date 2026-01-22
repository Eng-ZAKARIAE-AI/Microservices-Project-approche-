# Document de Spécifications Detaillées du Projet

## 1. Pages Frontend et fonctionnalités associées
- **Login / Auth** : Connexion sécurisée avec rôle Admin / Employé  
- **Dashboard Admin** :  
  - Liste des employés  
  - Liste des demandes de congé  
  - Validation / refus des demandes  
  - Statistiques (congés pris, restant, etc.)  
- **Dashboard Employé** :  
  - Déposer une demande de congé  
  - Historique des demandes  
- **Profil utilisateur** : Modifier info perso, mot de passe  
- **Notifications** : Liste des alertes / emails

## 2. Composants UI (shadcn/ui)
- Navbar  
- Sidebar  
- Table : Affichage listes congés / utilisateurs  
- Formulaire : Demande congé, création utilisateur  
- Modal : Confirmation, détails  
- Button, Card, Badge

## 3. Fonctionnalités backend / microservices
- **Service User** : CRUD utilisateurs, gestion rôles  
- **Service Leave** : CRUD congés, validation / refus  
- **Service Notification** : Envoi notifications email  
- **Auth** : JWT / NextAuth pour sécurisation

## 4. API endpoints à créer
- **Users** : GET / POST / PUT / DELETE  
- **Leaves** : GET / POST / PUT / DELETE  
- **Notifications** : GET / POST

## 5. Interactions et workflows clés
- Workflow dépôt congé → Validation Admin → Notification email  
- Authentification → Redirection vers dashboard selon rôle  
- Affichage dynamique des statistiques

## 6. Design et UX
- Mobile first  
- UI minimaliste, sleek  
- Composants réutilisables et cohérents

## 7. Langues
- FR par défaut  
- Possibilité multilingue (EN / AR / DE / NL)