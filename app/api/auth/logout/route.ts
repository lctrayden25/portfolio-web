import { hasSession } from "@/lib/backend/helper";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
	try {
		if (await hasSession() && req.method === "GET") {

			(await cookies()).delete("token");
			return new NextResponse(JSON.stringify({ message: "Logout already" }), {
				status: 200,
			});
		} else {
			return new NextResponse(
				JSON.stringify({ error: "Cannot clear the session." }),
				{ status: 502 }
			);
		}
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
