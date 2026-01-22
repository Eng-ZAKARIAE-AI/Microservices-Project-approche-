import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create SMTP transporter
const transporter = nodemailer.createTransport({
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

export default transporter;

export const getEmailConfig = () => ({
  from: `"${process.env.SMTP_FROM_NAME || "Gestion des Congés"}" <${
    process.env.SMTP_FROM_EMAIL || "noreply@gestionconges.com"
  }>`,
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
});
