"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmailConfig = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// Create SMTP transporter
const transporter = nodemailer_1.default.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_PORT === "465", // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
    },
});
// Note: Email verification is skipped in development. 
// Will fail if attempting to send emails with invalid credentials.
// To verify in production, call: transporter.verify((error, success) => {...})
exports.default = transporter;
const getEmailConfig = () => ({
    from: `"${process.env.SMTP_FROM_NAME || "Gestion des Congés"}" <${process.env.SMTP_FROM_EMAIL || "noreply@gestionconges.com"}>`,
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
});
exports.getEmailConfig = getEmailConfig;
//# sourceMappingURL=email.js.map