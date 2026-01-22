-- Leave Service Database Migrations

-- Create leaves table
CREATE TABLE IF NOT EXISTS leaves (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason VARCHAR(500),
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    days INT NOT NULL DEFAULT 1,
    approved_by UUID,
    approval_date TIMESTAMP WITH TIME ZONE,
    rejection_reason VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_leaves_user_id ON leaves(user_id);
CREATE INDEX IF NOT EXISTS idx_leaves_status ON leaves(status);
CREATE INDEX IF NOT EXISTS idx_leaves_start_date ON leaves(start_date);
CREATE INDEX IF NOT EXISTS idx_leaves_end_date ON leaves(end_date);
CREATE INDEX IF NOT EXISTS idx_leaves_created_at ON leaves(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leaves_approved_by ON leaves(approved_by);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_leave_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leave_timestamp_trigger
BEFORE UPDATE ON leaves
FOR EACH ROW
EXECUTE FUNCTION update_leave_timestamp();

-- Create leave_types table for different types of leaves
CREATE TABLE IF NOT EXISTS leave_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    color VARCHAR(10) DEFAULT '#667eea',
    is_paid BOOLEAN DEFAULT TRUE,
    requires_approval BOOLEAN DEFAULT TRUE,
    max_days_per_year INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create leave_balances table to track user leave balance per type
CREATE TABLE IF NOT EXISTS leave_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    leave_type_id UUID NOT NULL,
    allocated INT NOT NULL DEFAULT 25,
    used INT NOT NULL DEFAULT 0,
    remaining INT NOT NULL DEFAULT 25,
    year INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, leave_type_id, year),
    FOREIGN KEY (leave_type_id) REFERENCES leave_types(id) ON DELETE CASCADE
);

-- Create indexes for leave_balances
CREATE INDEX IF NOT EXISTS idx_leave_balances_user_id ON leave_balances(user_id);
CREATE INDEX IF NOT EXISTS idx_leave_balances_leave_type_id ON leave_balances(leave_type_id);
CREATE INDEX IF NOT EXISTS idx_leave_balances_year ON leave_balances(year);

-- Create trigger for leave_balances timestamp
CREATE OR REPLACE FUNCTION update_leave_balance_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leave_balance_timestamp_trigger
BEFORE UPDATE ON leave_balances
FOR EACH ROW
EXECUTE FUNCTION update_leave_balance_timestamp();

-- Create leave_history table for audit trail
CREATE TABLE IF NOT EXISTS leave_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    leave_id UUID NOT NULL,
    status VARCHAR(50),
    changed_by UUID,
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (leave_id) REFERENCES leaves(id) ON DELETE CASCADE
);

-- Create indexes for leave_history
CREATE INDEX IF NOT EXISTS idx_leave_history_leave_id ON leave_history(leave_id);
CREATE INDEX IF NOT EXISTS idx_leave_history_created_at ON leave_history(created_at DESC);

-- Insert default leave types
INSERT INTO leave_types (name, description, color, is_paid, requires_approval)
VALUES 
    ('Congé Annuel', 'Annual paid leave', '#10b981', TRUE, TRUE),
    ('Congé Maladie', 'Sick leave', '#f59e0b', FALSE, FALSE),
    ('Congé Maternité', 'Maternity leave', '#ec4899', TRUE, TRUE),
    ('Congé Paternité', 'Paternity leave', '#3b82f6', TRUE, TRUE),
    ('Congé Sans Solde', 'Unpaid leave', '#6b7280', FALSE, TRUE),
    ('Congé Parental', 'Parental leave', '#8b5cf6', FALSE, TRUE)
ON CONFLICT DO NOTHING;

-- Query examples:
-- Get all leaves for user:
-- SELECT * FROM leaves WHERE user_id = 'user-id' ORDER BY start_date DESC;

-- Get pending leaves:
-- SELECT * FROM leaves WHERE status = 'pending' ORDER BY created_at DESC;

-- Get leaves by status:
-- SELECT * FROM leaves WHERE status = 'approved' AND start_date >= NOW();

-- Get leave statistics:
-- SELECT 
--   status,
--   COUNT(*) as count,
--   SUM(days) as total_days
-- FROM leaves
-- WHERE user_id = 'user-id'
-- GROUP BY status;

-- Get overlapping leaves:
-- SELECT * FROM leaves 
-- WHERE user_id != 'user-id'
-- AND status = 'approved'
-- AND start_date <= 'end-date'
-- AND end_date >= 'start-date';

-- Get user leave balance:
-- SELECT * FROM leave_balances 
-- WHERE user_id = 'user-id' 
-- AND year = EXTRACT(YEAR FROM NOW());

-- Get leave history:
-- SELECT * FROM leave_history WHERE leave_id = 'leave-id' ORDER BY created_at DESC;

-- Update leave balance after approval:
-- UPDATE leave_balances 
-- SET used = used + days, remaining = allocated - (used + days)
-- WHERE user_id = 'user-id' AND leave_type_id = 'type-id' AND year = EXTRACT(YEAR FROM NOW());
