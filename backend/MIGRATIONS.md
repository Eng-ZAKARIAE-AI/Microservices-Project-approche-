# SQL Migrations pour Gestion des Congés

## 1. Create Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

## 2. Create Leaves Table
```sql
CREATE TABLE leaves (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  approved_by INTEGER REFERENCES users(id),
  days INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_leaves_user_id ON leaves(user_id);
CREATE INDEX idx_leaves_status ON leaves(status);
CREATE INDEX idx_leaves_created_at ON leaves(created_at);
```

## 3. Create Notifications Table
```sql
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50),
  message TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
```

## Instructions d'exécution

### Avec PostgreSQL directement:
```bash
psql -U postgres -d gestion_conges -f migrations.sql
```

### Avec Docker:
```bash
docker exec -it gestion-conges-db psql -U postgres -d gestion_conges -f /migrations.sql
```

## Test de connexion
```bash
psql -U postgres -h localhost -d gestion_conges
```

## Data initiales (optionnel)
```sql
-- Créer un admin et un employé de test
INSERT INTO users (email, password, first_name, last_name, role) VALUES
  ('admin@example.com', '$2b$10$...', 'Admin', 'User', 'admin'),
  ('employee@example.com', '$2b$10$...', 'Employee', 'User', 'employee');
```
