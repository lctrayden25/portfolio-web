import { sendEmail } from "@/lib/backend/mutation/emailAction";
import { NextRequest, NextResponse } from "next/server";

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
        const result = await sendEmail(fromEmail, toEmail, subject, message);

        return NextResponse.json({
            success: result,
            error: result ? null : "Could not send message",
        });
    } catch (error) {
        console.log(error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
}
