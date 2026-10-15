import { NextRequest, NextResponse } from "next/server";
import { jwtSecret, tokenVerify } from "./lib/backend/jwtAuth";

export const proxy = async (req: NextRequest) => {
	const response = NextResponse.next();

	// Add security headers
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

	const token = req.cookies.get("token")?.value;

	if (!token) {
		// Redirect to home page if user is not authenticated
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
		"/portfolio/dashboard/:path*",
		"/portfolio/blogs/edit",
		"/portfolio/blogs/edit/:path*",
	],
};
