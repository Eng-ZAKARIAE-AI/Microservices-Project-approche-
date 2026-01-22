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
const email_1 = __importStar(require("../config/email"));
const NotificationModel = __importStar(require("../models/Notification"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
class NotificationService {
    async sendEmailNotification(payload) {
        try {
            // Create notification record
            const notification = await NotificationModel.createNotification(payload.userId, payload.type, payload.recipientEmail, "pending");
            // Get email template
            const template = this.getEmailTemplate(payload.type, payload.language || "fr");
            const subject = this.getEmailSubject(payload.type, payload.language || "fr");
            // Render template with data
            const html = this.renderTemplate(template, payload);
            // Send email
            const emailConfig = (0, email_1.getEmailConfig)();
            const mailOptions = {
                from: emailConfig.from,
                to: payload.recipientEmail,
                subject: subject,
                html: html,
                replyTo: process.env.SMTP_USER,
            };
            const info = await email_1.default.sendMail(mailOptions);
            // Update notification status
            await NotificationModel.updateNotificationStatus(notification.id, "sent", true);
            console.log(`✅ Email sent successfully to ${payload.recipientEmail}`);
            return {
                success: true,
                notificationId: notification.id,
                messageId: info.messageId,
                timestamp: new Date(),
            };
        }
        catch (error) {
            console.error("❌ Error sending email:", error);
            // Save error notification
            if (payload.userId) {
                await NotificationModel.createNotification(payload.userId, payload.type, payload.recipientEmail, "failed", false, error.message);
            }
            throw error;
        }
    }
    getEmailTemplate(type, language) {
        const templatesDir = path_1.default.join(__dirname, "../templates");
        let filename = "";
        switch (type) {
            case "leave_requested":
                filename = `leave-requested-${language}.html`;
                break;
            case "leave_approved":
                filename = `leave-approved-${language}.html`;
                break;
            case "leave_rejected":
                filename = `leave-rejected-${language}.html`;
                break;
            default:
                filename = `leave-requested-${language}.html`;
        }
        // Fallback to French if language template not found
        const templatePath = fs_1.default.existsSync(path_1.default.join(templatesDir, filename))
            ? path_1.default.join(templatesDir, filename)
            : path_1.default.join(templatesDir, filename.replace(language, "fr"));
        try {
            return fs_1.default.readFileSync(templatePath, "utf8");
        }
        catch (error) {
            console.error(`Template not found: ${templatePath}`);
            return this.getDefaultTemplate(type, language);
        }
    }
    getEmailSubject(type, language) {
        const subjects = {
            leave_requested: {
                fr: "Nouvelle demande de congé reçue",
                en: "New leave request received",
                ar: "تم استلام طلب إجازة جديد",
                de: "Neuer Urlaubsantrag erhalten",
                nl: "Nieuw verlofverzoek ontvangen",
            },
            leave_approved: {
                fr: "Votre demande de congé a été approuvée",
                en: "Your leave request has been approved",
                ar: "تمت الموافقة على طلب إجازتك",
                de: "Ihr Urlaubsantrag wurde genehmigt",
                nl: "Uw verlofverzoek is goedgekeurd",
            },
            leave_rejected: {
                fr: "Votre demande de congé a été refusée",
                en: "Your leave request has been rejected",
                ar: "تم رفض طلب إجازتك",
                de: "Ihr Urlaubsantrag wurde abgelehnt",
                nl: "Uw verlofverzoek is geweigerd",
            },
        };
        return (subjects[type]?.[language] ||
            subjects[type]?.["fr"] ||
            "Notification - Gestion des Congés");
    }
    renderTemplate(template, payload) {
        let html = template;
        // Replace placeholders
        html = html.replace(/{{recipientName}}/g, payload.recipientName);
        html = html.replace(/{{leaveStartDate}}/g, payload.leaveStartDate || "");
        html = html.replace(/{{leaveEndDate}}/g, payload.leaveEndDate || "");
        html = html.replace(/{{reason}}/g, payload.reason || "");
        html = html.replace(/{{approverName}}/g, payload.approverName || "");
        html = html.replace(/{{rejectionReason}}/g, payload.rejectionReason || "");
        html = html.replace(/{{currentYear}}/g, new Date().getFullYear().toString());
        return html;
    }
    getDefaultTemplate(type, language) {
        const templates = {
            leave_requested: {
                fr: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>Nouvelle Demande de Congé</h2>
            <p>Une nouvelle demande de congé a été reçue:</p>
            <p><strong>Employé:</strong> {{recipientName}}</p>
            <p><strong>Raison:</strong> {{reason}}</p>
            <p><strong>Dates:</strong> {{leaveStartDate}} au {{leaveEndDate}}</p>
            <hr/>
            <p>Veuillez vous connecter au système pour examiner la demande.</p>
          </body>
        </html>`,
                en: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>New Leave Request</h2>
            <p>A new leave request has been received:</p>
            <p><strong>Employee:</strong> {{recipientName}}</p>
            <p><strong>Reason:</strong> {{reason}}</p>
            <p><strong>Dates:</strong> {{leaveStartDate}} to {{leaveEndDate}}</p>
            <hr/>
            <p>Please log in to the system to review the request.</p>
          </body>
        </html>`,
            },
            leave_approved: {
                fr: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>Demande de Congé Approuvée</h2>
            <p>Bonne nouvelle! Votre demande de congé a été approuvée.</p>
            <p><strong>Dates:</strong> {{leaveStartDate}} au {{leaveEndDate}}</p>
            <p><strong>Approuvé par:</strong> {{approverName}}</p>
            <hr/>
            <p>Profitez bien de votre congé!</p>
          </body>
        </html>`,
                en: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>Leave Request Approved</h2>
            <p>Good news! Your leave request has been approved.</p>
            <p><strong>Dates:</strong> {{leaveStartDate}} to {{leaveEndDate}}</p>
            <p><strong>Approved by:</strong> {{approverName}}</p>
            <hr/>
            <p>Enjoy your leave!</p>
          </body>
        </html>`,
            },
            leave_rejected: {
                fr: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>Demande de Congé Refusée</h2>
            <p>Votre demande de congé a été refusée.</p>
            <p><strong>Raison:</strong> {{rejectionReason}}</p>
            <p><strong>Dates demandées:</strong> {{leaveStartDate}} au {{leaveEndDate}}</p>
            <hr/>
            <p>Vous pouvez soumettre une nouvelle demande.</p>
          </body>
        </html>`,
                en: `<html>
          <body style="font-family: Arial, sans-serif;">
            <h2>Leave Request Rejected</h2>
            <p>Your leave request has been rejected.</p>
            <p><strong>Reason:</strong> {{rejectionReason}}</p>
            <p><strong>Requested dates:</strong> {{leaveStartDate}} to {{leaveEndDate}}</p>
            <hr/>
            <p>You can submit a new request.</p>
          </body>
        </html>`,
            },
        };
        return (templates[type]?.[language] ||
            templates[type]?.["fr"] ||
            "<p>Notification</p>");
    }
    async retryFailedNotifications() {
        try {
            const failedNotifications = await NotificationModel.getFailedNotifications();
            console.log(`📧 Retrying ${failedNotifications.length} failed notifications...`);
            for (const notification of failedNotifications) {
                // Retry logic - update status to pending
                await NotificationModel.updateNotificationStatus(notification.id, "pending", false);
            }
            return {
                success: true,
                retriedCount: failedNotifications.length,
            };
        }
        catch (error) {
            console.error("❌ Error retrying failed notifications:", error);
            throw error;
        }
    }
}
exports.default = new NotificationService();
//# sourceMappingURL=NotificationService.js.map