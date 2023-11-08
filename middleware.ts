import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { jwtSecret, tokenVerify } from "./lib/backend/jwtAuth";

export const middleware = async (req: NextRequest) => {
	const token = cookies().get("token")?.value as string;
	if (req.nextUrl.pathname.startsWith("/api/project")) {
		const verifyToken = await tokenVerify(token, jwtSecret);
	}

	return NextResponse.next();
};

// export const config = {
//     matcher: ["/api/auth/:path"]
// }
