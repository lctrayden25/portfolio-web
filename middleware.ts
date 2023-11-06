import { NextRequest, NextResponse } from "next/server";

export const middleware = async (req: NextRequest) => {
	const token = req.cookies.get("token");
	if (
		req.nextUrl.pathname?.startsWith("/api/project") &&
		req.method === "POST"
	) {
	}
	// if (!token?.value)
	// 	return new NextResponse(JSON.stringify({ error: "Invalid credentials" }), {
	// 		status: 401,
	// 	});
};

// export const config = {
// 	matcher: ["/api/project"],
// };
