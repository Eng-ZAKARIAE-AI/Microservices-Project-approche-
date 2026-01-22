/**
 * Type definitions for Gestion des Congés
 */

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "admin" | "employee";
  createdAt: string;
}

export interface Leave {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  approvedBy?: string;
  days: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: "leave_created" | "leave_approved" | "leave_rejected";
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LeaveStats {
  totalDays: number;
  usedDays: number;
  remainingDays: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
}
