"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const NotificationService_1 = __importDefault(require("../services/NotificationService"));
const NotificationModel = __importStar(require("../models/Notification"));
const router = (0, express_1.Router)();
/**
 * POST /api/notifications/send-email
 * Send email notification
 */
router.post("/send-email", async (req, res) => {
    try {
        const { userId, type, recipientEmail, recipientName, leaveId, leaveStartDate, leaveEndDate, reason, approverName, rejectionReason, language, } = req.body;
        // Validation
        if (!userId || !type || !recipientEmail || !recipientName) {
            res.status(400).json({
                error: "Missing required fields: userId, type, recipientEmail, recipientName",
            });
            return;
        }
        // Send email
        const result = await NotificationService_1.default.sendEmailNotification({
            userId,
            type: type,
            recipientEmail,
            recipientName,
            leaveId,
            leaveStartDate,
            leaveEndDate,
            reason,
            approverName,
            rejectionReason,
            language: (language || 'fr'),
        });
        res.status(200).json(result);
    }
    catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({
            error: "Failed to send email",
            details: error.message,
        });
    }
});
/**
 * GET /api/notifications
 * List all notifications (with optional pagination)
 */
router.get("/", auth_1.optionalAuthMiddleware, async (req, res) => {
    try {
        const limit = Math.min(parseInt(req.query.limit) || 50, 100);
        const offset = parseInt(req.query.offset) || 0;
        const notifications = await NotificationModel.getAllNotifications(limit, offset);
        res.status(200).json({
            success: true,
            data: notifications,
            pagination: {
                limit,
                offset,
                count: notifications.length,
            },
        });
    }
    catch (error) {
        console.error("Error fetching notifications:", error);
        res.status(500).json({
            error: "Failed to fetch notifications",
            details: error.message,
        });
    }
});
/**
 * GET /api/notifications/user/:userId
 * Get notifications for a specific user
 */
router.get("/user/:userId", auth_1.optionalAuthMiddleware, async (req, res) => {
    try {
        const { userId } = req.params;
        const notifications = await NotificationModel.getNotificationsByUserId(userId);
        res.status(200).json({
            success: true,
            data: notifications,
        });
    }
    catch (error) {
        console.error("Error fetching user notifications:", error);
        res.status(500).json({
            error: "Failed to fetch user notifications",
            details: error.message,
        });
    }
});
/**
 * GET /api/notifications/:id
 * Get a specific notification
 */
router.get("/:id", auth_1.optionalAuthMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const notification = await NotificationModel.getNotificationById(id);
        if (!notification) {
            res.status(404).json({ error: "Notification not found" });
            return;
        }
        res.status(200).json({
            success: true,
            data: notification,
        });
    }
    catch (error) {
        console.error("Error fetching notification:", error);
        res.status(500).json({
            error: "Failed to fetch notification",
            details: error.message,
        });
    }
});
/**
 * GET /api/notifications/type/:type
 * Get notifications by type
 */
router.get("/type/:type", auth_1.optionalAuthMiddleware, async (req, res) => {
    try {
        const { type } = req.params;
        const notifications = await NotificationModel.getNotificationsByType(type);
        res.status(200).json({
            success: true,
            data: notifications,
        });
    }
    catch (error) {
        console.error("Error fetching notifications by type:", error);
        res.status(500).json({
            error: "Failed to fetch notifications by type",
            details: error.message,
        });
    }
});
/**
 * POST /api/notifications/retry-failed
 * Retry sending failed notifications
 */
router.post("/retry-failed", auth_1.authMiddleware, async (req, res) => {
    try {
        // Check if user is admin (you may need to add role checking)
        const result = await NotificationService_1.default.retryFailedNotifications();
        res.status(200).json(result);
    }
    catch (error) {
        console.error("Error retrying failed notifications:", error);
        res.status(500).json({
            error: "Failed to retry notifications",
            details: error.message,
        });
    }
});
/**
 * DELETE /api/notifications/:id
 * Delete a notification
 */
router.delete("/:id", auth_1.authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        await NotificationModel.deleteNotification(id);
        res.status(200).json({
            success: true,
            message: "Notification deleted successfully",
        });
    }
    catch (error) {
        console.error("Error deleting notification:", error);
        res.status(500).json({
            error: "Failed to delete notification",
            details: error.message,
        });
    }
});
exports.default = router;
//# sourceMappingURL=notificationRoutes.js.map