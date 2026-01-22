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
const axios_1 = __importDefault(require("axios"));
const LeaveModel = __importStar(require("../models/Leave"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || "http://localhost:3003";
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || "http://localhost:3001";
class LeaveService {
    /**
     * Create a new leave request
     */
    async createLeaveRequest(userId, startDate, endDate, leaveTypeId, reason, userEmail, userName) {
        try {
            // Create leave in database
            const leave = await LeaveModel.createLeave(userId, startDate, endDate, leaveTypeId, reason);
            console.log(`✅ Leave created: ${leave.id}`);
            // Fetch user data if not provided
            if (!userEmail || !userName) {
                try {
                    const userResponse = await axios_1.default.get(`${USER_SERVICE_URL}/api/users/${userId}`, {
                        headers: {
                            Authorization: `Bearer ${process.env.JWT_TOKEN}`,
                        },
                    });
                    userEmail = userResponse.data.email || userEmail;
                    userName = `${userResponse.data.first_name} ${userResponse.data.last_name}` || userName;
                }
                catch (error) {
                    console.warn("⚠️ Could not fetch user data from User Service");
                }
            }
            // Send notification to admin
            try {
                await this.sendLeaveRequestNotification(userId, leave.id, startDate, endDate, reason, userName || "Employé", userEmail || "unknown@example.com");
            }
            catch (error) {
                console.error("❌ Failed to send leave request notification:", error);
                // Don't throw - leave was created successfully
            }
            return leave;
        }
        catch (error) {
            console.error("❌ Error creating leave:", error);
            throw error;
        }
    }
    /**
     * Approve a leave request
     */
    async approveLeave(leaveId, approvedBy, approverName) {
        try {
            // Update leave status
            const leave = await LeaveModel.updateLeaveStatus(leaveId, "approved", approvedBy);
            console.log(`✅ Leave approved: ${leaveId}`);
            // Fetch leave details for notification
            const leaveDetails = await LeaveModel.getLeaveById(leaveId);
            // Fetch employee data
            let employeeEmail = "unknown@example.com";
            let employeeName = "Employé";
            try {
                const userResponse = await axios_1.default.get(`${USER_SERVICE_URL}/api/users/${leave.user_id}`, {
                    headers: {
                        Authorization: `Bearer ${process.env.JWT_TOKEN}`,
                    },
                });
                employeeEmail = userResponse.data.email || employeeEmail;
                employeeName =
                    `${userResponse.data.first_name} ${userResponse.data.last_name}` ||
                        employeeName;
            }
            catch (error) {
                console.warn("⚠️ Could not fetch employee data");
            }
            // Send approval notification to employee
            try {
                await this.sendLeaveApprovalNotification(leave.user_id, leaveId, leave.start_date, leave.end_date, employeeName, employeeEmail, approverName || "Admin");
            }
            catch (error) {
                console.error("❌ Failed to send approval notification:", error);
            }
            return leave;
        }
        catch (error) {
            console.error("❌ Error approving leave:", error);
            throw error;
        }
    }
    /**
     * Reject a leave request
     */
    async rejectLeave(leaveId, rejectionReason, rejectedBy) {
        try {
            // Update leave status
            const leave = await LeaveModel.updateLeaveStatus(leaveId, "rejected", rejectedBy);
            console.log(`✅ Leave rejected: ${leaveId}`);
            // Fetch leave details for notification
            const leaveDetails = await LeaveModel.getLeaveById(leaveId);
            // Fetch employee data
            let employeeEmail = "unknown@example.com";
            let employeeName = "Employé";
            try {
                const userResponse = await axios_1.default.get(`${USER_SERVICE_URL}/api/users/${leave.user_id}`, {
                    headers: {
                        Authorization: `Bearer ${process.env.JWT_TOKEN}`,
                    },
                });
                employeeEmail = userResponse.data.email || employeeEmail;
                employeeName =
                    `${userResponse.data.first_name} ${userResponse.data.last_name}` ||
                        employeeName;
            }
            catch (error) {
                console.warn("⚠️ Could not fetch employee data");
            }
            // Send rejection notification to employee
            try {
                await this.sendLeaveRejectionNotification(leave.user_id, leaveId, leave.start_date, leave.end_date, employeeName, employeeEmail, rejectionReason);
            }
            catch (error) {
                console.error("❌ Failed to send rejection notification:", error);
            }
            return leave;
        }
        catch (error) {
            console.error("❌ Error rejecting leave:", error);
            throw error;
        }
    }
    /**
     * Send leave request notification to admin
     */
    async sendLeaveRequestNotification(userId, leaveId, startDate, endDate, reason, employeeName, employeeEmail) {
        try {
            const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
            const payload = {
                userId,
                type: "leave_requested",
                recipientEmail: adminEmail,
                recipientName: "Admin",
                leaveId,
                leaveStartDate: startDate,
                leaveEndDate: endDate,
                reason,
                language: "fr",
            };
            await axios_1.default.post(`${NOTIFICATION_SERVICE_URL}/api/notifications/send-email`, payload, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            console.log(`📧 Leave request notification sent for leave: ${leaveId}`);
        }
        catch (error) {
            console.error("❌ Error sending leave request notification:", error);
            throw error;
        }
    }
    /**
     * Send leave approval notification to employee
     */
    async sendLeaveApprovalNotification(userId, leaveId, startDate, endDate, employeeName, employeeEmail, approverName) {
        try {
            const payload = {
                userId,
                type: "leave_approved",
                recipientEmail: employeeEmail,
                recipientName: employeeName,
                leaveId,
                leaveStartDate: startDate,
                leaveEndDate: endDate,
                approverName,
                language: "fr",
            };
            await axios_1.default.post(`${NOTIFICATION_SERVICE_URL}/api/notifications/send-email`, payload, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            console.log(`📧 Leave approval notification sent to: ${employeeEmail}`);
        }
        catch (error) {
            console.error("❌ Error sending approval notification:", error);
            throw error;
        }
    }
    /**
     * Send leave rejection notification to employee
     */
    async sendLeaveRejectionNotification(userId, leaveId, startDate, endDate, employeeName, employeeEmail, rejectionReason) {
        try {
            const payload = {
                userId,
                type: "leave_rejected",
                recipientEmail: employeeEmail,
                recipientName: employeeName,
                leaveId,
                leaveStartDate: startDate,
                leaveEndDate: endDate,
                rejectionReason,
                language: "fr",
            };
            await axios_1.default.post(`${NOTIFICATION_SERVICE_URL}/api/notifications/send-email`, payload, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            console.log(`📧 Leave rejection notification sent to: ${employeeEmail}`);
        }
        catch (error) {
            console.error("❌ Error sending rejection notification:", error);
            throw error;
        }
    }
    /**
     * Get leave statistics
     */
    async getLeaveStats(userId) {
        try {
            const leaves = await LeaveModel.getLeavesByUserId(userId);
            const approved = leaves.filter((l) => l.status === "approved").length;
            const pending = leaves.filter((l) => l.status === "pending").length;
            const rejected = leaves.filter((l) => l.status === "rejected").length;
            const totalDays = leaves
                .filter((l) => l.status === "approved")
                .reduce((sum, l) => sum + (l.days || 0), 0);
            return {
                totalRequests: leaves.length,
                approvedRequests: approved,
                pendingRequests: pending,
                rejectedRequests: rejected,
                totalDaysTaken: totalDays,
            };
        }
        catch (error) {
            console.error("❌ Error getting leave stats:", error);
            throw error;
        }
    }
}
exports.default = new LeaveService();
//# sourceMappingURL=LeaveService.js.map