import transporter, { getEmailConfig } from "../config/email";
import * as NotificationModel from "../models/Notification";
import { NotificationPayload } from "../types/index";
import fs from "fs";
import path from "path";

class NotificationService {
  async sendEmailNotification(payload: NotificationPayload): Promise<any> {
    try {
      // Create notification record
      const notification = await NotificationModel.createNotification(
        payload.userId,
        payload.type,
        payload.recipientEmail,
        "pending"
      );

      // Get email template
      const template = this.getEmailTemplate(
        payload.type,
        payload.language || "fr"
      );
      const subject = this.getEmailSubject(
        payload.type,
        payload.language || "fr"
      );

      // Render template with data
      const html = this.renderTemplate(template, payload);

      // Send email
      const emailConfig = getEmailConfig();
      const mailOptions = {
        from: emailConfig.from,
        to: payload.recipientEmail,
        subject: subject,
        html: html,
        replyTo: process.env.SMTP_USER,
      };

      const info = await transporter.sendMail(mailOptions);

      // Update notification status
      await NotificationModel.updateNotificationStatus(
        notification.id,
        "sent",
        true
      );

      console.log(`✅ Email sent successfully to ${payload.recipientEmail}`);

      return {
        success: true,
        notificationId: notification.id,
        messageId: info.messageId,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error("❌ Error sending email:", error);

      // Save error notification
      if (payload.userId) {
        await NotificationModel.createNotification(
          payload.userId,
          payload.type,
          payload.recipientEmail,
          "failed",
          false,
          (error as Error).message
        );
      }

      throw error;
    }
  }

  private getEmailTemplate(type: string, language: string): string {
    const templatesDir = path.join(__dirname, "../templates");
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
    const templatePath = fs.existsSync(
      path.join(templatesDir, filename)
    )
      ? path.join(templatesDir, filename)
      : path.join(templatesDir, filename.replace(language, "fr"));

    try {
      return fs.readFileSync(templatePath, "utf8");
    } catch (error) {
      console.error(`Template not found: ${templatePath}`);
      return this.getDefaultTemplate(type, language);
    }
  }

  private getEmailSubject(type: string, language: string): string {
    const subjects: Record<string, Record<string, string>> = {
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

    return (
      subjects[type]?.[language] ||
      subjects[type]?.["fr"] ||
      "Notification - Gestion des Congés"
    );
  }

  private renderTemplate(template: string, payload: NotificationPayload): string {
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

  private getDefaultTemplate(type: string, language: string): string {
    const templates: Record<string, Record<string, string>> = {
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

    return (
      templates[type]?.[language] ||
      templates[type]?.["fr"] ||
      "<p>Notification</p>"
    );
  }

  async retryFailedNotifications(): Promise<any> {
    try {
      const failedNotifications =
        await NotificationModel.getFailedNotifications();

      console.log(
        `📧 Retrying ${failedNotifications.length} failed notifications...`
      );

      for (const notification of failedNotifications) {
        // Retry logic - update status to pending
        await NotificationModel.updateNotificationStatus(
          notification.id,
          "pending",
          false
        );
      }

      return {
        success: true,
        retriedCount: failedNotifications.length,
      };
    } catch (error) {
      console.error("❌ Error retrying failed notifications:", error);
      throw error;
    }
  }
}

export default new NotificationService();
