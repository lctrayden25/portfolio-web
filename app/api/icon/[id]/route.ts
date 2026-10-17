import dbConnect from "@/lib/backend/dbConnect";
import { parseIconFields } from "@/lib/backend/helper/iconFields";
import { hasSession, unauthorized } from "@/lib/backend/helper";
import Icons from "@/models/icons";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function missing() {
	return NextResponse.json({ error: "Icon not found" }, { status: 404 });
}

function duplicate(error: unknown) {
	return (
		!!error &&
		typeof error === "object" &&
		"code" in error &&
		error.code === 11000
	);
}

export async function PATCH(
	req: NextRequest,
	props: { params: Promise<{ id: string }> }
) {
	const params = await props.params;
	if (!(await hasSession())) return unauthorized();
	if (!mongoose.isValidObjectId(params.id)) return missing();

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
		const icon = await Icons.findByIdAndUpdate(params.id, fields, { new: true });
		if (!icon) return missing();
		return NextResponse.json({
			id: String(icon._id),
			name: icon.name,
			pack: icon.pack,
			icon: icon.icon,
		});
	} catch (error) {
		if (duplicate(error)) {
			return NextResponse.json(
				{ error: "That icon name already exists" },
				{ status: 409 }
			);
		}
		console.log(error);
		return NextResponse.json({ error: "Could not update icon" }, { status: 500 });
	}
}

export async function DELETE(
	_req: NextRequest,
	props: { params: Promise<{ id: string }> }
) {
	const params = await props.params;
	if (!(await hasSession())) return unauthorized();
	if (!mongoose.isValidObjectId(params.id)) return missing();

	try {
		await dbConnect();
		const result = await Icons.deleteOne({ _id: params.id });
		if (result.deletedCount === 0) return missing();
		return NextResponse.json({ message: "Deleted" });
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not delete icon" }, { status: 500 });
	}
}
