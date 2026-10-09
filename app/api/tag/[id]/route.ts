import dbConnect from "@/lib/backend/dbConnect";
import Tags from "@/models/tags";
import { cookies } from "next/headers";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MAX_NAME_LENGTH = 80;

function unauthorized() {
	return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function hasSession() {
	return Boolean(cookies().get("token")?.value);
}

function tagName(value: unknown) {
	if (typeof value !== "string") return null;
	const name = value.trim();
	if (!name || name.length > MAX_NAME_LENGTH) return null;
	return name;
}

function missing() {
	return NextResponse.json({ error: "Tag not found" }, { status: 404 });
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
	{ params }: { params: { id: string } }
) {
	if (!hasSession()) return unauthorized();
	if (!mongoose.isValidObjectId(params.id)) return missing();

	try {
		const body = await req.json();
		const name = tagName(body?.name);
		if (!name) {
			return NextResponse.json({ error: "Enter a tag name" }, { status: 400 });
		}

		await dbConnect();
		const tag = await Tags.findByIdAndUpdate(
			params.id,
			{ name },
			{ new: true }
		);
		if (!tag) return missing();
		return NextResponse.json({ id: String(tag._id), name: tag.name });
	} catch (error) {
		if (duplicate(error)) {
			return NextResponse.json(
				{ error: "That tag already exists" },
				{ status: 409 }
			);
		}
		console.log(error);
		return NextResponse.json({ error: "Could not update tag" }, { status: 500 });
	}
}

export async function DELETE(
	_req: NextRequest,
	{ params }: { params: { id: string } }
) {
	if (!hasSession()) return unauthorized();
	if (!mongoose.isValidObjectId(params.id)) return missing();

	try {
		await dbConnect();
		const result = await Tags.deleteOne({ _id: params.id });
		if (result.deletedCount === 0) return missing();
		return NextResponse.json({ message: "Deleted" });
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not delete tag" }, { status: 500 });
	}
}
