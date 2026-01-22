export interface NotificationPayload {
    userId: string;
    type: "leave_requested" | "leave_approved" | "leave_rejected";
    recipientEmail: string;
    recipientName: string;
    leaveId?: string;
    leaveStartDate?: string;
    leaveEndDate?: string;
    reason?: string;
    approverName?: string;
    rejectionReason?: string;
    language?: "fr" | "en" | "ar" | "de" | "nl";
}
export interface Notification {
    id: string;
    userId: string;
    type: string;
    recipientEmail: string;
    status: "pending" | "sent" | "failed";
    emailSent: boolean;
    error?: string;
    createdAt: Date;
    sentAt?: Date;
}
export interface NotificationRequest {
    userId: string;
    type: string;
    recipientEmail: string;
    recipientName: string;
    leaveId?: string;
    leaveStartDate?: string;
    leaveEndDate?: string;
    reason?: string;
    approverName?: string;
    rejectionReason?: string;
    language?: string;
}
export interface AuthToken {
    id: string;
    email: string;
    role: string;
    iat?: number;
    exp?: number;
}
//# sourceMappingURL=index.d.ts.map