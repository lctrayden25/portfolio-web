import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const GET = (req: NextRequest, res: NextResponse) => {
	try {
		const token = req.cookies.delete("token");
		return new NextResponse(JSON.stringify({ delete: token }), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
