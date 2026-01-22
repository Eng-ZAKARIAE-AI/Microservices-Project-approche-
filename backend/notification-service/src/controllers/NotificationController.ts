import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import NotificationService from "../services/NotificationService";
import * as NotificationModel from "../models/Notification";
import { NotificationRequest } from "../types/index";

/**
 * Send email notification
 */
export async function sendEmailNotification(
  req: AuthRequest,
  res: Response
): Promise<void> {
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
    }: NotificationRequest = req.body;

    // Validation
    if (!userId || !type || !recipientEmail || !recipientName) {
      res.status(400).json({
        error: "Missing required fields",
      });
      return;
    }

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
}

/**
 * Get all notifications
 */
export async function getNotifications(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 100);
    const offset = parseInt(req.query.offset as string) || 0;

    const notifications = await NotificationModel.getAllNotifications(
      limit,
      offset
    );

    res.status(200).json({
      success: true,
      data: notifications,
      pagination: { limit, offset, count: notifications.length },
    });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({
      error: "Failed to fetch notifications",
      details: (error as Error).message,
    });
  }
}

/**
 * Get user notifications
 */
export async function getUserNotifications(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { userId } = req.params;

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

/**
 * Get notification by ID
 */
export async function getNotificationById(
  req: AuthRequest,
  res: Response
): Promise<void> {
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

/**
 * Retry failed notifications
 */
export async function retryFailedNotifications(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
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

/**
 * Delete notification
 */
export async function deleteNotification(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;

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
