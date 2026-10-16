import { validateVisitorToken } from "@/lib/backend/mutation/visitorAction";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    const visitorToken = request.nextUrl.searchParams.get("visitorToken");

    if (!visitorToken) {
        return NextResponse.json(
            { error: "Visitor token is required" },
            { status: 400 }
        );
    }

    const visitor = await validateVisitorToken(visitorToken);

    if (!visitor.success) {
        // return NextResponse.json(
        //     { error: visitor.error ?? "Failed to validate visitor token" },
        //     { status: 400 }
        // );
        redirect("/invalid");
    }

    const response = NextResponse.redirect(new URL("/portfolio", request.url));
    response.cookies.set("visitorToken", visitor.visitorToken, {
        httpOnly: process.env.NODE_ENV === "production",
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 1, // 1 hour
        path: "/",
        sameSite: "lax",
    });
    return response;
}
