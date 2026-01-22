import pool from "../config/database";

export async function createNotification(
  userId: string,
  type: string,
  recipientEmail: string,
  status: string = "pending",
  emailSent: boolean = false,
  error?: string
) {
  const query =
    "INSERT INTO notifications (user_id, type, recipient_email, status, email_sent, error, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING id, user_id, type, recipient_email, status, email_sent, created_at";

  const result = await pool.query(query, [
    userId,
    type,
    recipientEmail,
    status,
    emailSent,
    error || null,
  ]);

  return result.rows[0];
}

export async function getNotificationById(id: string) {
  const query =
    "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE id = $1";
  const result = await pool.query(query, [id]);
  return result.rows[0];
}

export async function getNotificationsByUserId(userId: string) {
  const query =
    "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE user_id = $1 ORDER BY created_at DESC";
  const result = await pool.query(query, [userId]);
  return result.rows;
}

export async function getAllNotifications(
  limit: number = 50,
  offset: number = 0
) {
  const query =
    "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications ORDER BY created_at DESC LIMIT $1 OFFSET $2";
  const result = await pool.query(query, [limit, offset]);
  return result.rows;
}

export async function updateNotificationStatus(
  id: string,
  status: string,
  emailSent: boolean,
  error?: string
) {
  const query =
    "UPDATE notifications SET status = $1, email_sent = $2, error = $3, sent_at = NOW() WHERE id = $4 RETURNING id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, created_at as createdAt, sent_at as sentAt";

  const result = await pool.query(query, [status, emailSent, error || null, id]);

  return result.rows[0];
}

export async function getNotificationsByType(type: string) {
  const query =
    "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE type = $1 ORDER BY created_at DESC";
  const result = await pool.query(query, [type]);
  return result.rows;
}

export async function deleteNotification(id: string) {
  const query = "DELETE FROM notifications WHERE id = $1";
  await pool.query(query, [id]);
}

export async function getFailedNotifications() {
  const query =
    "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt FROM notifications WHERE status = 'failed' ORDER BY created_at DESC";
  const result = await pool.query(query);
  return result.rows;
}
