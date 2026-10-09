import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export function unauthorized() {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function hasSession() {
    return Boolean(cookies().get("token")?.value);
}