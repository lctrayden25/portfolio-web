import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    const { fromEmail, toEmail, subject, message } = (await req.json()) ?? {};

    if (!fromEmail || fromEmail.length > 140 || !fromEmail.includes("@")) {
        return NextResponse.json({ error: "Invalid from email" }, { status: 400 });
    }

    const subjectText = typeof subject === "string" ? subject.trim() : "";
    if (!subjectText || subjectText.length > 140) {
        return NextResponse.json({ error: "Invalid subject" }, { status: 400 });
    }

    if (!message || message.length > 2000) {
        return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }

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
            subject: subjectText,
            html: `${message}`,
            replyTo: fromEmail,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(info);
        return NextResponse.json({ ok: true, info });
    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: "Could not send message" }, { status: 500 });
    }
}
