import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtSecret, tokenVerify } from "../jwtAuth";

// return unauthorized response
export function unauthorized() {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

// check if there is a session
export async function hasSession() {
    // return Boolean((await cookies()).get("token")?.value);
    return Boolean(await sessionAdminId());
}

// get session admin id from token
export async function sessionAdminId() {
    const token = (await cookies()).get("token")?.value;
    if (!token) return null;

    try {
        const payload = await tokenVerify(token, jwtSecret);
        return typeof payload.jti === "string" && payload.jti ? payload.jti : null;
    } catch {
        return null;
    }
}

export async function hasVisitorToken() {
    const visitorToken = (await cookies()).get("visitorToken")?.value;
    return Boolean(visitorToken);
}

// convert unknown to string
export function text(value: unknown) {
    return typeof value === "string" ? value : "";
}

// convert date to ISO string
export function stamp(value: unknown) {
    if (value instanceof Date) return value.toISOString();
    return text(value);
}



export const ACCOUNT_DATA_LIMIT = {
    heading: 80,
    subheading: 140,
    description: 600,
    image: 2000,
    jobTitle: 80,
    github: 140,
    linkedin: 140,
    contactEmail: 140,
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

