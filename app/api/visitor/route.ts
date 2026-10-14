import { validateVisitorToken } from "@/lib/backend/mutation/visitorAction";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const visitorToken = request.nextUrl.searchParams.get("visitorToken");

        if (!visitorToken) {
            return NextResponse.json(
                { error: "Visitor token is required" },
                { status: 400 }
            );
        }

        const visitor = await validateVisitorToken(visitorToken);
        if (!visitor.success) {
            return NextResponse.json(
                { error: visitor.error ?? "Failed to validate visitor token" },
                { status: 400 }
            );
        }

        const response = NextResponse.redirect(new URL("/portfolio", request.url));
        response.cookies.set("visitorToken", visitor.visitorToken, {
            httpOnly: process.env.NODE_ENV === "production",
            secure: process.env.NODE_ENV === "production",
            maxAge: 10 * 60, // seconds
            path: "/",
            sameSite: "lax",
        });
        return response;
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Failed to validate visitor token" },
            { status: 500 }
        );
    }
}
