import nodemailer from "nodemailer";
declare const transporter: nodemailer.Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>;
export default transporter;
export declare const getEmailConfig: () => {
    from: string;
    host: string | undefined;
    port: number;
};
//# sourceMappingURL=email.d.ts.map