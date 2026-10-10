import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtSecret, tokenVerify } from "../jwtAuth";

export function unauthorized() {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function hasSession() {
    return Boolean(cookies().get("token")?.value);
}

export async function sessionAdminId() {
    const token = cookies().get("token")?.value;
    if (!token) return null;

    try {
        const payload = await tokenVerify(token, jwtSecret);
        return typeof payload.jti === "string" && payload.jti ? payload.jti : null;
    } catch {
        return null;
    }
}


export const ACCOUNT_DATA_LIMIT = {
    heading: 80,
    subheading: 140,
    description: 600,
    image: 2000,
} as const;

export function textField(value: unknown, max: number) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    if (text.length > max) return null;
    return text;
}

export function imageField(value: unknown) {
    const text = textField(value, ACCOUNT_DATA_LIMIT.image);
    if (text === null || text === "") return text;
    try {
        const url = new URL(text);
        if (url.protocol !== "https:" && url.protocol !== "http:") return null;
        return text;
    } catch {
        return null;
    }
}

