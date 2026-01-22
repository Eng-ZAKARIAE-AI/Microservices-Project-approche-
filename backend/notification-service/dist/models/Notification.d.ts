export declare function createNotification(userId: string, type: string, recipientEmail: string, status?: string, emailSent?: boolean, error?: string): Promise<any>;
export declare function getNotificationById(id: string): Promise<any>;
export declare function getNotificationsByUserId(userId: string): Promise<any[]>;
export declare function getAllNotifications(limit?: number, offset?: number): Promise<any[]>;
export declare function updateNotificationStatus(id: string, status: string, emailSent: boolean, error?: string): Promise<any>;
export declare function getNotificationsByType(type: string): Promise<any[]>;
export declare function deleteNotification(id: string): Promise<void>;
export declare function getFailedNotifications(): Promise<any[]>;
//# sourceMappingURL=Notification.d.ts.map