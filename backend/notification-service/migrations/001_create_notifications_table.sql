-- Notification Service Database Migrations

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    type VARCHAR(50) NOT NULL,
    recipient_email VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    email_sent BOOLEAN DEFAULT FALSE,
    error TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    sent_at TIMESTAMP WITH TIME ZONE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient_email ON notifications(recipient_email);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_notification_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notification_timestamp_trigger
BEFORE UPDATE ON notifications
FOR EACH ROW
EXECUTE FUNCTION update_notification_timestamp();

-- Initial data (optional test records)
-- INSERT INTO notifications (user_id, type, recipient_email, status, email_sent, created_at)
-- VALUES (
--   'f47ac10b-58cc-4372-a567-0e02b2c3d479',
--   'leave_requested',
--   'admin@example.com',
--   'sent',
--   TRUE,
--   CURRENT_TIMESTAMP
-- );

-- Query examples:
-- Get all pending notifications:
-- SELECT * FROM notifications WHERE status = 'pending' ORDER BY created_at DESC;

-- Get notifications by user:
-- SELECT * FROM notifications WHERE user_id = 'user-id' ORDER BY created_at DESC;

-- Get failed notifications:
-- SELECT * FROM notifications WHERE status = 'failed' ORDER BY created_at DESC;

-- Update notification status:
-- UPDATE notifications SET status = 'sent', email_sent = TRUE, sent_at = CURRENT_TIMESTAMP WHERE id = 'notification-id';

-- Get notification statistics:
-- SELECT 
--   type,
--   status,
--   COUNT(*) as count,
--   COUNT(CASE WHEN email_sent THEN 1 END) as sent_count
-- FROM notifications
-- GROUP BY type, status;
