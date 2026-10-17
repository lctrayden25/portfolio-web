import dbConnect from "@/lib/backend/dbConnect";
import { parseIconFields } from "@/lib/backend/helper/iconFields";
import { hasSession, unauthorized } from "@/lib/backend/helper";
import Icons from "@/models/icons";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
	if (!(await hasSession())) return unauthorized();

	try {
		await dbConnect();
		const icons = await Icons.find()
			.select("name pack icon")
			.sort({ name: 1 })
			.lean();
		return NextResponse.json({
			icons: icons.map((item) => ({
				id: String(item._id),
				name: item.name,
				pack: item.pack,
				icon: item.icon,
			})),
		});
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not list icons" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	if (!(await hasSession())) return unauthorized();

	try {
		const body = await req.json();
		const fields = parseIconFields(body);
		if (!fields) {
			return NextResponse.json(
				{ error: "Enter a name, pack, and icon" },
				{ status: 400 }
			);
		}

		await dbConnect();
		const icon = await Icons.create(fields);
		return NextResponse.json({
			id: String(icon._id),
			name: icon.name,
			pack: icon.pack,
			icon: icon.icon,
		});
	} catch (error) {
		if (
			error &&
			typeof error === "object" &&
			"code" in error &&
			error.code === 11000
		) {
			return NextResponse.json(
				{ error: "That icon name already exists" },
				{ status: 409 }
			);
		}
		console.log(error);
		return NextResponse.json({ error: "Could not create icon" }, { status: 500 });
	}
}
