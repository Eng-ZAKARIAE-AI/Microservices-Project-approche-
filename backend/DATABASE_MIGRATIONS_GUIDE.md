# 🗄️ Database Migrations Guide

**Date**: January 22, 2026  
**Version**: 1.0.0

---

## Overview

This guide covers all database migrations for the Gestion des Congés microservices. Three migration files are provided for each service.

---

## Migration Structure

```
backend/
├── user-service/
│   └── migrations/
│       └── 001_create_users_table.sql
├── leave-service/
│   └── migrations/
│       └── 001_create_leaves_table.sql
└── notification-service/
    └── migrations/
        └── 001_create_notifications_table.sql
```

---

## Running Migrations

### Prerequisites

- PostgreSQL 13+
- psql command-line tool
- Database credentials
- Database created

### Setup Database

```bash
# Create database (if not exists)
createdb -U postgres leave_management

# Or with password
createdb -U postgres -h localhost leave_management
```

### Method 1: Run All Migrations at Once

```bash
# From project root
psql -U postgres -d leave_management -f backend/user-service/migrations/001_create_users_table.sql
psql -U postgres -d leave_management -f backend/leave-service/migrations/001_create_leaves_table.sql
psql -U postgres -d leave_management -f backend/notification-service/migrations/001_create_notifications_table.sql
```

### Method 2: Run with Password

```bash
# Set password in connection string
psql -h localhost -U postgres -d leave_management -W -f backend/user-service/migrations/001_create_users_table.sql
```

### Method 3: Run All from Script

**Windows PowerShell**:
```powershell
$migrations = @(
    "backend/user-service/migrations/001_create_users_table.sql",
    "backend/leave-service/migrations/001_create_leaves_table.sql",
    "backend/notification-service/migrations/001_create_notifications_table.sql"
)

foreach ($migration in $migrations) {
    Write-Host "Running: $migration"
    psql -U postgres -d leave_management -f $migration
}
```

**Linux/Mac Bash**:
```bash
#!/bin/bash

migrations=(
    "backend/user-service/migrations/001_create_users_table.sql"
    "backend/leave-service/migrations/001_create_leaves_table.sql"
    "backend/notification-service/migrations/001_create_notifications_table.sql"
)

for migration in "${migrations[@]}"; do
    echo "Running: $migration"
    psql -U postgres -d leave_management -f "$migration"
done
```

### Method 4: Docker Compose (Automatic)

```bash
# Create custom entrypoint script
docker-compose up postgres
# Wait for postgres to start, then run migrations inside container:

docker exec gestion-conges-db psql -U postgres -d gestion_conges -f /tmp/001_create_users_table.sql
```

---

## User Service Migration

**File**: `backend/user-service/migrations/001_create_users_table.sql`

### Tables Created

#### 1. users
Main user table with authentication data.

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50),           -- 'admin', 'employee', 'manager'
    is_active BOOLEAN,
    last_login TIMESTAMP,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**Indexes**: email, role, created_at, is_active  
**Triggers**: Automatic updated_at timestamp

#### 2. user_profiles
Extended user information.

```sql
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY,
    user_id UUID,
    phone VARCHAR(20),
    department VARCHAR(100),
    manager_id UUID,
    annual_leave_balance INT,
    used_leave INT,
    remaining_leave INT,
    avatar_url VARCHAR(500),
    bio TEXT,
    birth_date DATE
);
```

**Foreign Keys**: user_id, manager_id (both reference users.id)  
**Indexes**: user_id, department, manager_id

#### 3. audit_logs
Track all user changes for compliance.

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY,
    user_id UUID,
    action VARCHAR(100),
    entity_type VARCHAR(100),
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    created_at TIMESTAMP
);
```

**Indexes**: user_id, action, created_at

### Common Queries

```sql
-- Get all users
SELECT * FROM users ORDER BY created_at DESC;

-- Get users by role
SELECT * FROM users WHERE role = 'employee';

-- Get user with profile
SELECT u.*, p.* FROM users u 
LEFT JOIN user_profiles p ON u.id = p.user_id 
WHERE u.id = 'user-id';

-- Get users by department
SELECT u.*, p.department FROM users u 
JOIN user_profiles p ON u.id = p.user_id 
WHERE p.department = 'Engineering';
```

---

## Leave Service Migration

**File**: `backend/leave-service/migrations/001_create_leaves_table.sql`

### Tables Created

#### 1. leaves
Main leave requests table.

```sql
CREATE TABLE leaves (
    id UUID PRIMARY KEY,
    user_id UUID,
    start_date DATE,
    end_date DATE,
    reason VARCHAR(500),
    status VARCHAR(50),           -- 'pending', 'approved', 'rejected'
    days INT,
    approved_by UUID,
    approval_date TIMESTAMP,
    rejection_reason VARCHAR(500),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**Indexes**: user_id, status, start_date, end_date, created_at, approved_by  
**Triggers**: Automatic updated_at timestamp

#### 2. leave_types
Different types of leave available.

```sql
CREATE TABLE leave_types (
    id UUID PRIMARY KEY,
    name VARCHAR(100),            -- 'Congé Annuel', 'Maladie', etc.
    description TEXT,
    color VARCHAR(10),
    is_paid BOOLEAN,
    requires_approval BOOLEAN,
    max_days_per_year INT,
    created_at TIMESTAMP
);
```

**Default Data**: 6 leave types inserted (Annual, Sick, Maternity, Paternity, Unpaid, Parental)

#### 3. leave_balances
Track leave balance per user per type per year.

```sql
CREATE TABLE leave_balances (
    id UUID PRIMARY KEY,
    user_id UUID,
    leave_type_id UUID,
    allocated INT,
    used INT,
    remaining INT,
    year INT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**Unique Constraint**: (user_id, leave_type_id, year)  
**Indexes**: user_id, leave_type_id, year

#### 4. leave_history
Audit trail for leave changes.

```sql
CREATE TABLE leave_history (
    id UUID PRIMARY KEY,
    leave_id UUID,
    status VARCHAR(50),
    changed_by UUID,
    comment TEXT,
    created_at TIMESTAMP
);
```

**Indexes**: leave_id, created_at

### Common Queries

```sql
-- Get all leaves for user
SELECT * FROM leaves WHERE user_id = 'user-id' ORDER BY start_date DESC;

-- Get pending leaves
SELECT * FROM leaves WHERE status = 'pending' ORDER BY created_at DESC;

-- Get approved future leaves
SELECT * FROM leaves WHERE status = 'approved' AND start_date >= NOW();

-- Get leave statistics
SELECT status, COUNT(*) as count, SUM(days) as total_days
FROM leaves
WHERE user_id = 'user-id'
GROUP BY status;

-- Get user leave balance
SELECT * FROM leave_balances 
WHERE user_id = 'user-id' 
AND year = EXTRACT(YEAR FROM NOW());
```

---

## Notification Service Migration

**File**: `backend/notification-service/migrations/001_create_notifications_table.sql`

### Tables Created

#### 1. notifications
Email notifications tracking.

```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id UUID,
    type VARCHAR(50),             -- 'leave_requested', 'leave_approved', 'leave_rejected'
    recipient_email VARCHAR(255),
    status VARCHAR(20),           -- 'pending', 'sent', 'failed'
    email_sent BOOLEAN,
    error TEXT,
    created_at TIMESTAMP,
    sent_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**Indexes**: user_id, type, status, created_at, recipient_email  
**Triggers**: Automatic updated_at timestamp

### Common Queries

```sql
-- Get all pending notifications
SELECT * FROM notifications WHERE status = 'pending' ORDER BY created_at DESC;

-- Get failed notifications
SELECT * FROM notifications WHERE status = 'failed' ORDER BY created_at DESC;

-- Get notifications by type
SELECT * FROM notifications WHERE type = 'leave_approved' ORDER BY created_at DESC;

-- Get notification statistics
SELECT type, status, COUNT(*) as count
FROM notifications
GROUP BY type, status;
```

---

## Database Schema Diagram

```
┌─────────────────────┐
│      users          │
├─────────────────────┤
│ id (PK)             │
│ email (UNIQUE)      │
│ password            │
│ first_name          │
│ last_name           │
│ role                │
│ is_active           │
│ last_login          │
│ created_at          │
│ updated_at          │
└─────────────────────┘
         │
         ├─── user_profiles
         │    ├─ annual_leave_balance
         │    ├─ used_leave
         │    └─ remaining_leave
         │
         ├─── audit_logs
         │    └─ Track user changes
         │
         └─── leaves (user_id FK)
              ├─ start_date
              ├─ end_date
              ├─ reason
              ├─ status
              └─ days

┌──────────────────────┐
│    leave_types       │
├──────────────────────┤
│ id (PK)              │
│ name                 │
│ is_paid              │
│ max_days_per_year    │
└──────────────────────┘
         │
         └─── leave_balances (leave_type_id FK)
              ├─ allocated
              ├─ used
              ├─ remaining
              └─ year

┌─────────────────────────┐
│    notifications        │
├─────────────────────────┤
│ id (PK)                 │
│ user_id (FK to users)   │
│ type                    │
│ recipient_email         │
│ status                  │
│ email_sent              │
│ created_at              │
│ sent_at                 │
└─────────────────────────┘
```

---

## Rollback Procedures

### Rollback User Service

```sql
-- Drop user service tables
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS user_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Drop triggers and functions
DROP TRIGGER IF EXISTS user_timestamp_trigger ON users;
DROP TRIGGER IF EXISTS user_profile_timestamp_trigger ON user_profiles;
DROP FUNCTION IF EXISTS update_user_timestamp();
DROP FUNCTION IF EXISTS update_user_profile_timestamp();
```

### Rollback Leave Service

```sql
-- Drop leave service tables
DROP TABLE IF EXISTS leave_history CASCADE;
DROP TABLE IF EXISTS leave_balances CASCADE;
DROP TABLE IF EXISTS leaves CASCADE;
DROP TABLE IF EXISTS leave_types CASCADE;

-- Drop triggers and functions
DROP TRIGGER IF EXISTS leave_timestamp_trigger ON leaves;
DROP TRIGGER IF EXISTS leave_balance_timestamp_trigger ON leave_balances;
DROP FUNCTION IF EXISTS update_leave_timestamp();
DROP FUNCTION IF EXISTS update_leave_balance_timestamp();
```

### Rollback Notification Service

```sql
-- Drop notification service tables
DROP TABLE IF EXISTS notifications CASCADE;

-- Drop triggers and functions
DROP TRIGGER IF EXISTS notification_timestamp_trigger ON notifications;
DROP FUNCTION IF EXISTS update_notification_timestamp();
```

---

## Troubleshooting

### Error: "Database does not exist"

```bash
# Create database
createdb -U postgres leave_management
```

### Error: "Relation already exists"

The tables are already created. Either:
- Use `IF NOT EXISTS` (already in migrations)
- Drop and recreate: `psql -U postgres -d leave_management -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"`

### Error: "Permission denied"

```bash
# Run with superuser
psql -U postgres -d leave_management -f migration.sql
```

### Error: "Function or trigger already exists"

The migration includes `CREATE OR REPLACE`, so it should handle updates. If issues persist:

```sql
DROP TRIGGER IF EXISTS trigger_name ON table_name;
DROP FUNCTION IF EXISTS function_name();
```

### Verify Migrations

```sql
-- Check if tables exist
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check if indexes exist
SELECT indexname FROM pg_indexes 
WHERE schemaname = 'public' 
ORDER BY indexname;

-- Check table structure
\d users
\d leaves
\d notifications
```

---

## Performance Considerations

### Indexes Created

Each service has optimized indexes:

**User Service**:
- email (fast login lookups)
- role (filter by role)
- created_at (sorting)
- is_active (filter active users)

**Leave Service**:
- user_id (get user's leaves)
- status (filter by status)
- start_date, end_date (date range queries)
- created_at (recent leaves)
- approved_by (who approved)

**Notification Service**:
- user_id (get user's notifications)
- type (filter by type)
- status (find pending/failed)
- created_at (recent notifications)
- recipient_email (direct email lookups)

### Query Optimization Tips

```sql
-- Good: Uses index on user_id
SELECT * FROM leaves WHERE user_id = 'id' AND status = 'approved';

-- Use EXPLAIN to see query plan
EXPLAIN SELECT * FROM leaves WHERE user_id = 'id' AND start_date >= NOW();

-- Add index if needed
CREATE INDEX idx_leaves_user_status ON leaves(user_id, status);
```

---

## Backup & Restore

### Backup Database

```bash
# Full backup
pg_dump -U postgres leave_management > backup.sql

# With compression
pg_dump -U postgres leave_management | gzip > backup.sql.gz
```

### Restore Database

```bash
# From backup
psql -U postgres leave_management < backup.sql

# From compressed backup
gunzip -c backup.sql.gz | psql -U postgres leave_management
```

---

## Docker Integration

### Run Migrations in Docker

```bash
# Copy migrations to container
docker cp backend/user-service/migrations gestion-conges-db:/tmp/migrations

# Execute in container
docker exec gestion-conges-db psql -U postgres -d gestion_conges -f /tmp/migrations/001_create_users_table.sql
```

### Auto-run on Container Start

Create `init-db.sh`:

```bash
#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    $(cat /docker-entrypoint-initdb.d/001_create_users_table.sql)
    $(cat /docker-entrypoint-initdb.d/001_create_leaves_table.sql)
    $(cat /docker-entrypoint-initdb.d/001_create_notifications_table.sql)
EOSQL
```

Update `docker-compose.yml`:

```yaml
postgres:
  volumes:
    - ./backend/user-service/migrations:/docker-entrypoint-initdb.d
    - ./backend/leave-service/migrations:/docker-entrypoint-initdb.d
    - ./backend/notification-service/migrations:/docker-entrypoint-initdb.d
```

---

## Version Control

### Track Migrations

Keep migrations in git:

```bash
git add backend/*/migrations/
git commit -m "feat: add database migrations"
```

### Migration Naming Convention

Use incremental numbering:
- `001_create_users_table.sql` - Initial schema
- `002_add_user_profiles.sql` - Add profiles
- `003_add_audit_logs.sql` - Add audit trail
- `004_add_indexes.sql` - Performance improvements

---

## Checklist

- [ ] Database created
- [ ] User service migration applied
- [ ] Leave service migration applied
- [ ] Notification service migration applied
- [ ] Tables verified
- [ ] Indexes verified
- [ ] Default data inserted
- [ ] Triggers working
- [ ] Backup created

---

## Support

For migration issues:
1. Check PostgreSQL logs: `/var/log/postgresql/`
2. Verify connection: `psql -U postgres -d leave_management -c "SELECT 1;"`
3. Check table creation: `\dt` (in psql)
4. Review SQL syntax: `psql -U postgres -d leave_management -f migration.sql --echo-all`

---

**Last Updated**: January 22, 2026  
**Status**: ✅ All migrations ready  
**Version**: 1.0.0
