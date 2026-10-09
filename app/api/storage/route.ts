import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
	deleteImage,
	imageNameFromUrl,
	listImages,
	uploadImage,
} from "@/lib/backend/firebaseStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 8 * 1024 * 1024;

function unauthorized() {
	return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function hasSession() {
	return Boolean(cookies().get("token")?.value);
}

export async function GET(req: NextRequest) {
	if (!hasSession()) return unauthorized();

	try {
		const pageToken = req.nextUrl.searchParams.get("pageToken") || undefined;
		const page = await listImages(pageToken);
		return NextResponse.json(page);
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not list images" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	if (!hasSession()) return unauthorized();

	try {
		const form = await req.formData();
		const file = form.get("file");
		if (!(file instanceof File)) {
			return NextResponse.json({ error: "Missing file" }, { status: 400 });
		}
		if (!file.type.startsWith("image/")) {
			return NextResponse.json({ error: "File must be an image" }, { status: 400 });
		}
		if (file.size > MAX_BYTES) {
			return NextResponse.json({ error: "File is too large" }, { status: 400 });
		}

		const bytes = new Uint8Array(await file.arrayBuffer());
		const uploaded = await uploadImage(bytes, file.name, file.type);
		return NextResponse.json(uploaded);
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not upload image" }, { status: 500 });
	}
}

export async function DELETE(req: NextRequest) {
	if (!hasSession()) return unauthorized();

	try {
		const body = (await req.json()) as { name?: string; url?: string };
		const name =
			(body.name ? body.name : null) ??
			(body.url ? imageNameFromUrl(body.url) : null);
		if (!name) {
			return NextResponse.json({ error: "Missing file name" }, { status: 400 });
		}

		await deleteImage(name);
		return NextResponse.json({ message: "Deleted" });
	} catch (error) {
		console.log(error);
		return NextResponse.json({ error: "Could not delete image" }, { status: 500 });
	}
}
