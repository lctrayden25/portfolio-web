import { NextRequest, NextResponse } from "next/server";

export const middleware = async (req: NextRequest) => {
	// const token = req.cookies.get("token");
	// if (!token) {
	// 	if (req.nextUrl.pathname.startsWith("/api/project")) {
	// 		if (req?.method !== "GET") {
	// 			return new NextResponse(
	// 				JSON.stringify({ error: "Incorrect credentials. Please login" })
	// 			);
	// 		}
	// 	}
	// }
	return NextResponse.next();
};


// export const config = {
//     matcher: ["/api/auth/:path"]
// }