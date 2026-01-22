"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = createNotification;
exports.getNotificationById = getNotificationById;
exports.getNotificationsByUserId = getNotificationsByUserId;
exports.getAllNotifications = getAllNotifications;
exports.updateNotificationStatus = updateNotificationStatus;
exports.getNotificationsByType = getNotificationsByType;
exports.deleteNotification = deleteNotification;
exports.getFailedNotifications = getFailedNotifications;
const database_1 = __importDefault(require("../config/database"));
async function createNotification(userId, type, recipientEmail, status = "pending", emailSent = false, error) {
    const query = "INSERT INTO notifications (user_id, type, recipient_email, status, email_sent, error, created_at) VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING id, user_id, type, recipient_email, status, email_sent, created_at";
    const result = await database_1.default.query(query, [
        userId,
        type,
        recipientEmail,
        status,
        emailSent,
        error || null,
    ]);
    return result.rows[0];
}
async function getNotificationById(id) {
    const query = "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE id = $1";
    const result = await database_1.default.query(query, [id]);
    return result.rows[0];
}
async function getNotificationsByUserId(userId) {
    const query = "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE user_id = $1 ORDER BY created_at DESC";
    const result = await database_1.default.query(query, [userId]);
    return result.rows;
}
async function getAllNotifications(limit = 50, offset = 0) {
    const query = "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications ORDER BY created_at DESC LIMIT $1 OFFSET $2";
    const result = await database_1.default.query(query, [limit, offset]);
    return result.rows;
}
async function updateNotificationStatus(id, status, emailSent, error) {
    const query = "UPDATE notifications SET status = $1, email_sent = $2, error = $3, sent_at = NOW() WHERE id = $4 RETURNING id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, created_at as createdAt, sent_at as sentAt";
    const result = await database_1.default.query(query, [status, emailSent, error || null, id]);
    return result.rows[0];
}
async function getNotificationsByType(type) {
    const query = "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt, sent_at as sentAt FROM notifications WHERE type = $1 ORDER BY created_at DESC";
    const result = await database_1.default.query(query, [type]);
    return result.rows;
}
async function deleteNotification(id) {
    const query = "DELETE FROM notifications WHERE id = $1";
    await database_1.default.query(query, [id]);
}
async function getFailedNotifications() {
    const query = "SELECT id, user_id as userId, type, recipient_email as recipientEmail, status, email_sent as emailSent, error, created_at as createdAt FROM notifications WHERE status = 'failed' ORDER BY created_at DESC";
    const result = await database_1.default.query(query);
    return result.rows;
}
//# sourceMappingURL=Notification.js.map