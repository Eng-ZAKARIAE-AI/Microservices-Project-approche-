import { Router, Request, Response } from "express";
import { AuthRequest, authMiddleware, optionalAuthMiddleware } from "../middleware/auth";
import NotificationService from "../services/NotificationService";
import * as NotificationModel from "../models/Notification";
import { NotificationRequest } from "../types/index";

const router = Router();

/**
 * POST /api/notifications/send-email
 * Send email notification
 */
router.post("/send-email", async (req: AuthRequest, res: Response) => {
  try {
    const {
      userId,
      type,
      recipientEmail,
      recipientName,
      leaveId,
      leaveStartDate,
      leaveEndDate,
      reason,
      approverName,
      rejectionReason,
      language,
    } = (req as AuthRequest).body as NotificationRequest;

    // Validation
    if (!userId || !type || !recipientEmail || !recipientName) {
      res.status(400).json({
        error: "Missing required fields: userId, type, recipientEmail, recipientName",
      });
      return;
    }

    // Send email
    const result = await NotificationService.sendEmailNotification({
      userId,
      type: type as 'leave_requested' | 'leave_approved' | 'leave_rejected',
      recipientEmail,
      recipientName,
      leaveId,
      leaveStartDate,
      leaveEndDate,
      reason,
      approverName,
      rejectionReason,
      language: (language || 'fr') as 'fr' | 'en' | 'ar' | 'de' | 'nl',
    });

    res.status(200).json(result);
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({
      error: "Failed to send email",
      details: (error as Error).message,
    });
  }
});

/**
 * GET /api/notifications
 * List all notifications (with optional pagination)
 */
router.get("/", optionalAuthMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const limit = Math.min(parseInt((req as AuthRequest).query.limit as string) || 50, 100);
    const offset = parseInt((req as AuthRequest).query.offset as string) || 0;

    const notifications = await NotificationModel.getAllNotifications(
      limit,
      offset
    );

    res.status(200).json({
      success: true,
      data: notifications,
      pagination: {
        limit,
        offset,
        count: notifications.length,
      },
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({
      error: "Failed to fetch notifications",
      details: (error as Error).message,
    });
  }
});

/**
 * GET /api/notifications/user/:userId
 * Get notifications for a specific user
 */
router.get(
  "/user/:userId",
  optionalAuthMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { userId } = (req as AuthRequest).params;

      const notifications =
        await NotificationModel.getNotificationsByUserId(userId);

      res.status(200).json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      console.error("Error fetching user notifications:", error);
      res.status(500).json({
        error: "Failed to fetch user notifications",
        details: (error as Error).message,
      });
    }
  }
);

/**
 * GET /api/notifications/:id
 * Get a specific notification
 */
router.get(
  "/:id",
  optionalAuthMiddleware,
  async (req: AuthRequest, res: Response) => {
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
    } catch (error) {
      console.error("Error fetching notification:", error);
      res.status(500).json({
        error: "Failed to fetch notification",
        details: (error as Error).message,
      });
    }
  }
);

/**
 * GET /api/notifications/type/:type
 * Get notifications by type
 */
router.get(
  "/type/:type",
  optionalAuthMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { type } = (req as AuthRequest).params;

      const notifications = await NotificationModel.getNotificationsByType(
        type
      );

      res.status(200).json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      console.error("Error fetching notifications by type:", error);
      res.status(500).json({
        error: "Failed to fetch notifications by type",
        details: (error as Error).message,
      });
    }
  }
);

/**
 * POST /api/notifications/retry-failed
 * Retry sending failed notifications
 */
router.post(
  "/retry-failed",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      // Check if user is admin (you may need to add role checking)
      const result = await NotificationService.retryFailedNotifications();

      res.status(200).json(result);
    } catch (error) {
      console.error("Error retrying failed notifications:", error);
      res.status(500).json({
        error: "Failed to retry notifications",
        details: (error as Error).message,
      });
    }
  }
);

/**
 * DELETE /api/notifications/:id
 * Delete a notification
 */
router.delete(
  "/:id",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = (req as AuthRequest).params;

      await NotificationModel.deleteNotification(id);

      res.status(200).json({
        success: true,
        message: "Notification deleted successfully",
      });
    } catch (error) {
      console.error("Error deleting notification:", error);
      res.status(500).json({
        error: "Failed to delete notification",
        details: (error as Error).message,
      });
    }
  }
);

export default router;
