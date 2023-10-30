import { NextRequest, NextResponse } from "next/server";

export const GET = (req: NextRequest, res: NextResponse) => {
	const token = req.cookies.delete("token");
	return new NextResponse(JSON.stringify({ delete: token }), { status: 200 });
};
