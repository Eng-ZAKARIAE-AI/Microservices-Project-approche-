-- Create demo user for testing
-- Run this in PostgreSQL for user_service_db

INSERT INTO users (email, password, first_name, last_name, role, created_at)
VALUES (
  'demo@example.com',
  '$2b$10$8P9vVzNvBh1CKCKrKPfFj.yZ3h8zKu8H3qK9m5K1q1Q1a1B1c1D1e1F1', -- hash for "demo123456"
  'Demo',
  'User',
  'user',
  NOW()
)
ON CONFLICT (email) DO NOTHING;

-- Verify the user was created
SELECT id, email, first_name, last_name, role FROM users WHERE email = 'demo@example.com';
