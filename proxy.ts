import { NextRequest, NextResponse } from "next/server";
import { jwtSecret, tokenVerify } from "./lib/backend/jwtAuth";

function withSecurityHeaders(response: NextResponse) {
	response.headers.set("X-Frame-Options", "DENY");
	response.headers.set("X-Content-Type-Options", "nosniff");
	response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	response.headers.set(
		"Permissions-Policy",
		"camera=(), microphone=(), geolocation=()"
	);
	response.headers.set(
		"Content-Security-Policy",
		"default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
	);
	return response;
}

export const proxy = async (req: NextRequest) => {
	const { pathname, searchParams } = req.nextUrl;

	// Early handoff only — cookie + DB validation stay in /api/visitor.
	if (pathname === "/portfolio") {
		// validate the visitor token for visitor access the project list
		const visitorToken = searchParams.get("visitorToken");
		if (visitorToken) {
			const url = req.nextUrl.clone();
			url.pathname = "/api/visitor";
			return NextResponse.redirect(url);
		}
		return withSecurityHeaders(NextResponse.next());
	}

	const response = withSecurityHeaders(NextResponse.next());
	const token = req.cookies.get("token")?.value;

	if (!token) {
		return NextResponse.redirect(`${req.nextUrl.origin}`);
	}

	const verify = await tokenVerify(token, jwtSecret);
	if (!verify.jti) {
		return NextResponse.redirect(`${req.nextUrl.origin}`);
	}
	return response;
};

export const config = {
	matcher: [
		"/portfolio",
		"/portfolio/dashboard/:path*",
		"/portfolio/blogs/edit",
		"/portfolio/blogs/edit/:path*",
	],
};
