"use server";
import Emails from "@/models/emails";
import nodemailer from "nodemailer";

export const sendEmail = async (fromEmail: string, toEmail: string, subject: string, message: string) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            pool: true,
            maxConnections: 1,
            maxMessages: 10, // 10 emails per connection
            rateLimit: 1, // 1 email per second
            rateDelta: 1000, // 1 second
            auth: {
                user: process.env.GMAIL_SMTP_USER,
                pass: process.env.GMAIL_SMTP_APP_PASSWORD,
            },
        });

        const mailOptions = {
            from: `"Rayden Li" <${process.env.GMAIL_SMTP_USER}>`,
            to: toEmail,
            subject: subject,
            html: `${message}`,
            replyTo: fromEmail,
            maxRecipients: 1,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(info);

        await Emails.create({
            fromEmail,
            toEmail,
            subject,
            body: message,
            messageId: info.messageId,
        });

        // return NextResponse.json({ ok: true, info });
        return true
    } catch (error) {
        console.log(error);
        return false
    }
}