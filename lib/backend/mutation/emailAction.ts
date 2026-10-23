"use server";
import dbConnect from "@/lib/backend/dbConnect";
import Emails from "@/models/emails";
import nodemailer from "nodemailer";

const EMAIL_LIMIT = 140;
const SUBJECT_LIMIT = 140;
const MESSAGE_LIMIT = 2000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validEmail(value: unknown) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    if (!text || text.length > EMAIL_LIMIT || !emailPattern.test(text)) return null;
    return text;
}

function validText(value: unknown, limit: number) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    if (!text || text.length > limit) return null;
    return text;
}

export const sendEmail = async (fromEmail: string, subject: string, message: string) => {
    const from = validEmail(fromEmail);
    const to = validEmail(process.env.GMAIL_SMTP_USER);
    const subjectText = validText(subject, SUBJECT_LIMIT);
    const body = validText(message, MESSAGE_LIMIT);
    if (!from || !to || !subjectText || !body) return false;

    try {
        await dbConnect();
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
            to,
            subject: subjectText,
            html: body,
            replyTo: from,
            maxRecipients: 1,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(info);

        await Emails.create({
            fromEmail: from,
            toEmail: to,
            subject: subjectText,
            body,
            messageId: info.messageId,
        });

        return true
    } catch (error) {
        console.log(error);
        return false
    }
}