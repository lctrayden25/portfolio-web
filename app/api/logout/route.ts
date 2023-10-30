import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest) => {
	return new NextResponse(JSON.stringify("Logout"), { status: 200 });
};
