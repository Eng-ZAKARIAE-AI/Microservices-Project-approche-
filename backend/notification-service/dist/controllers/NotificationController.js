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
exports.sendEmailNotification = sendEmailNotification;
exports.getNotifications = getNotifications;
exports.getUserNotifications = getUserNotifications;
exports.getNotificationById = getNotificationById;
exports.retryFailedNotifications = retryFailedNotifications;
exports.deleteNotification = deleteNotification;
const NotificationService_1 = __importDefault(require("../services/NotificationService"));
const NotificationModel = __importStar(require("../models/Notification"));
/**
 * Send email notification
 */
async function sendEmailNotification(req, res) {
    try {
        const { userId, type, recipientEmail, recipientName, leaveId, leaveStartDate, leaveEndDate, reason, approverName, rejectionReason, language, } = req.body;
        // Validation
        if (!userId || !type || !recipientEmail || !recipientName) {
            res.status(400).json({
                error: "Missing required fields",
            });
            return;
        }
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
}
/**
 * Get all notifications
 */
async function getNotifications(req, res) {
    try {
        const limit = Math.min(parseInt(req.query.limit) || 50, 100);
        const offset = parseInt(req.query.offset) || 0;
        const notifications = await NotificationModel.getAllNotifications(limit, offset);
        res.status(200).json({
            success: true,
            data: notifications,
            pagination: { limit, offset, count: notifications.length },
        });
    }
    catch (error) {
        console.error("Error fetching notifications:", error);
        res.status(500).json({
            error: "Failed to fetch notifications",
            details: error.message,
        });
    }
}
/**
 * Get user notifications
 */
async function getUserNotifications(req, res) {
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
}
/**
 * Get notification by ID
 */
async function getNotificationById(req, res) {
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
}
/**
 * Retry failed notifications
 */
async function retryFailedNotifications(req, res) {
    try {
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
}
/**
 * Delete notification
 */
async function deleteNotification(req, res) {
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
}
//# sourceMappingURL=NotificationController.js.map