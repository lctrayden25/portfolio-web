import dbConnect from "@/lib/backend/dbConnect";
import { jwtSecret, tokenVerify } from "@/lib/backend/jwtAuth";
import Admins from "@/models/admins";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
	const token = cookies().get("token")?.value;
	if (!token) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}
	console.log({ token })

	try {
		const payload = await tokenVerify(token, jwtSecret);
		console.log({ payload })
		const id = typeof payload.jti === "string" ? payload.jti : "";
		if (!id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		await dbConnect();
		const admin = await Admins.findById(id).select("email").lean();
		if (!admin || Array.isArray(admin)) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		return NextResponse.json({ _id: String(admin._id), email: admin.email });
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}
}
