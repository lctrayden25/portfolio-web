import dbConnect from "@/lib/backend/dbConnect";
import Tags from "@/models/tags";
import { cookies } from "next/headers";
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

export async function GET() {
	if (!hasSession()) return unauthorized();

	try {
		await dbConnect();
		const tags = await Tags.find().select("name").sort({ name: 1 }).lean();
		return NextResponse.json({
			tags: tags.map((tag) => ({
				id: String(tag._id),
				name: tag.name,
			})),
		});
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not list tags" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	if (!hasSession()) return unauthorized();

	try {
		const body = await req.json();
		const name = tagName(body?.name);
		if (!name) {
			return NextResponse.json({ error: "Enter a tag name" }, { status: 400 });
		}

		await dbConnect();
		const tag = await Tags.create({ name });
		return NextResponse.json({ id: String(tag._id), name: tag.name });
	} catch (error) {
		if (
			error &&
			typeof error === "object" &&
			"code" in error &&
			error.code === 11000
		) {
			return NextResponse.json({ error: "That tag already exists" }, { status: 409 });
		}
		console.log(error);
		return NextResponse.json({ error: "Could not create tag" }, { status: 500 });
	}
}
