import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest) => {
	console.log(req.cookies.get("token")?.value);
	return new NextResponse(JSON.stringify("Logout"), { status: 200 });
};
