# Notification Service

Microservice pour la gestion des notifications par email du système de gestion des congés.

## Dépendances

- Node.js 18+
- PostgreSQL 13+
- npm ou yarn

## Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env
cp .env.example .env

# Configurer les variables d'environnement dans .env
```

## Configuration

### Variables d'environnement (.env)

```
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=leave_management
DB_USER=postgres
DB_PASSWORD=postgres

# Email SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=noreply@gestionconges.com
SMTP_FROM_NAME=Gestion des Congés

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d

# Service
PORT=3003
NODE_ENV=development

# Other Services
USER_SERVICE_URL=http://localhost:3001
LEAVE_SERVICE_URL=http://localhost:3002
NOTIFICATION_SERVICE_URL=http://localhost:3003
```

## Démarrage

### Mode développement

```bash
npm run dev
```

### Mode production

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t notification-service .
docker run -p 3003:3003 --env-file .env notification-service
```

## API Endpoints

### Santé du service
```
GET /health
```
Retourne le statut du service.

### Envoyer une notification email
```
POST /api/notifications/send-email
Content-Type: application/json

{
  "userId": "user-id",
  "type": "leave_approved",
  "recipientEmail": "user@example.com",
  "recipientName": "John Doe",
  "leaveStartDate": "2024-02-01",
  "leaveEndDate": "2024-02-07",
  "approverName": "Admin Name",
  "language": "fr"
}
```

### Lister toutes les notifications
```
GET /api/notifications?limit=50&offset=0
```

### Obtenir notifications d'un utilisateur
```
GET /api/notifications/user/:userId
```

### Obtenir une notification par ID
```
GET /api/notifications/:id
```

### Obtenir notifications par type
```
GET /api/notifications/type/:type
```

### Réessayer les notifications échouées
```
POST /api/notifications/retry-failed
Authorization: Bearer <jwt-token>
```

### Supprimer une notification
```
DELETE /api/notifications/:id
Authorization: Bearer <jwt-token>
```

## Types de Notifications

- `leave_requested` : Une nouvelle demande de congé a été reçue (envoyé à l'admin)
- `leave_approved` : Une demande de congé a été approuvée (envoyé à l'employé)
- `leave_rejected` : Une demande de congé a été refusée (envoyé à l'employé)

## Langues Supportées

- `fr` : Français
- `en` : Anglais
- `ar` : Arabe
- `de` : Allemand
- `nl` : Néerlandais

## Structure de la Base de Données

### Table: notifications

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | Identifiant unique |
| user_id | UUID | ID de l'utilisateur |
| type | VARCHAR(50) | Type de notification |
| recipient_email | VARCHAR(255) | Email du destinataire |
| status | VARCHAR(20) | Statut (pending, sent, failed) |
| email_sent | BOOLEAN | Indique si l'email a été envoyé |
| error | TEXT | Message d'erreur si échec |
| created_at | TIMESTAMP | Date de création |
| sent_at | TIMESTAMP | Date d'envoi |
| updated_at | TIMESTAMP | Dernière mise à jour |

## Migration de la Base de Données

```bash
# Exécuter les migrations SQL
psql -h localhost -U postgres -d leave_management -f migrations/001_create_notifications_table.sql
```

## Templates d'Email

Les templates sont stockés dans `src/templates/`:

- `leave-requested-fr.html` : Nouvelle demande (FR)
- `leave-requested-en.html` : Nouvelle demande (EN)
- `leave-approved-fr.html` : Approuvée (FR)
- `leave-approved-en.html` : Approuvée (EN)
- `leave-rejected-fr.html` : Refusée (FR)
- `leave-rejected-en.html` : Refusée (EN)

## Tests

```bash
npm test
```

## Logs

Les logs sont affichés dans la console. Format:
```
✅ Email sent successfully to user@example.com
❌ Error sending email: ...
```

## Architecture

- **Express.js** : Framework web
- **Nodemailer** : Envoi d'emails via SMTP
- **PostgreSQL** : Base de données
- **JWT** : Authentification
- **TypeScript** : Langage fortement typé

## Dépannage

### Erreur: "Cannot connect to email service"
- Vérifier les paramètres SMTP dans .env
- Vérifier que le port SMTP est correct (587 pour TLS, 465 pour SSL)
- Vérifier l'authentification SMTP

### Erreur: "Database connection error"
- Vérifier que PostgreSQL est en cours d'exécution
- Vérifier les paramètres de connexion DB dans .env
- Vérifier que la base de données existe

### Emails non envoyés
- Vérifier les logs pour les erreurs
- Vérifier le statut des notifications: `GET /api/notifications`
- Vérifier les notifications échouées: `GET /api/notifications/type/failed`

## Support

Pour les problèmes ou suggestions, ouvrez une issue sur le repository.
