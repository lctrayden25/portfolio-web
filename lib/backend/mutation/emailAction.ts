"use server";
import Emails from "@/models/emails";
import nodemailer from "nodemailer";

export const sendEmail = async (fromEmail: string, toEmail: string, subject: string, message: string) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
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