import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
/**
 * Send email notification
 */
export declare function sendEmailNotification(req: AuthRequest, res: Response): Promise<void>;
/**
 * Get all notifications
 */
export declare function getNotifications(req: AuthRequest, res: Response): Promise<void>;
/**
 * Get user notifications
 */
export declare function getUserNotifications(req: AuthRequest, res: Response): Promise<void>;
/**
 * Get notification by ID
 */
export declare function getNotificationById(req: AuthRequest, res: Response): Promise<void>;
/**
 * Retry failed notifications
 */
export declare function retryFailedNotifications(req: AuthRequest, res: Response): Promise<void>;
/**
 * Delete notification
 */
export declare function deleteNotification(req: AuthRequest, res: Response): Promise<void>;
//# sourceMappingURL=NotificationController.d.ts.map