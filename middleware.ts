import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const middleware = async (req: NextRequest) => {
	console.log("referer: ", req.headers.get("referer"));
	const token = cookies().get("token")?.value as string;
	// const verifyToken = await tokenVerify(token, jwtSecret);

	if (!token) {
		return NextResponse.redirect(`${req.nextUrl.origin}`);
	}
	return NextResponse.next();
};

export const config = {
	matcher: ["/portfolio/dashboard/:path*"],
};
