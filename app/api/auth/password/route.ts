import dbConnect from "@/lib/backend/dbConnect";
import { unauthorized } from "@/lib/backend/helper";
import { sessionAdminId } from "@/lib/backend/sessionAdmin";
import Admins from "@/models/admins";
import bcrypt from "bcrypt";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MIN_PASSWORD = 8;
const MAX_PASSWORD = 72;

export async function PATCH(req: NextRequest) {
	const id = await sessionAdminId();
	if (!id) return unauthorized()

	try {
		const body = await req.json();
		const currentPassword =
			typeof body?.currentPassword === "string" ? body.currentPassword : "";
		const newPassword =
			typeof body?.newPassword === "string" ? body.newPassword : "";

		if (!currentPassword || newPassword.length < MIN_PASSWORD) {
			return NextResponse.json(
				{ error: "Use at least 8 characters for the new password." },
				{ status: 400 }
			);
		}
		if (newPassword.length > MAX_PASSWORD) {
			return NextResponse.json(
				{ error: "That password is too long." },
				{ status: 400 }
			);
		}

		await dbConnect();
		const admin = await Admins.findById(id).select("password");
		if (!admin || Array.isArray(admin)) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const matches = bcrypt.compareSync(currentPassword, admin.password);
		if (!matches) {
			return NextResponse.json(
				{ error: "The current password doesn't match." },
				{ status: 401 }
			);
		}

		admin.password = bcrypt.hashSync(newPassword, 10);
		await admin.save();
		return NextResponse.json({ message: "Password updated" });
	} catch (error) {
		console.log(error);
		return NextResponse.json(
			{ error: "Could not update password" },
			{ status: 500 }
		);
	}
}
