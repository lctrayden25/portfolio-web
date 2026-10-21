import dbConnect from "@/lib/backend/dbConnect";
import { hasSession, sessionAdminId, unauthorized } from "@/lib/backend/helper";
import { projectTagNames } from "@/lib/backend/helper/projectTags";
import { refreshProjects } from "@/lib/backend/query/projectQuery";
import { ProjectStatus } from "@/lib/backend/type/enum";
import Projects from "@/models/projects";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const GET = async (req: NextRequest) => {
	try {
		if (!await hasSession()) return unauthorized();

		const { searchParams } = new URL(req?.url);
		const statusParams = searchParams?.get("status");
		await dbConnect();

		const projectListing = await Projects.find(
			statusParams ? { status: statusParams } : {}
		).sort({ developedAt: -1 });
		return new NextResponse(JSON.stringify(projectListing), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};

export const POST = async (req: NextRequest) => {
	try {
		if (!await hasSession()) return unauthorized();
		const adminId = await sessionAdminId();
		const {
			name,
			imageSrc,
			tags,
			descriptions,
			developedAt,
			status,
			developedIn,
			projectUrl,
		} = await req?.json();

		await dbConnect();

		const addProject = await Projects.create({
			name,
			imageSrc: imageSrc ?? "",
			tags: projectTagNames(tags),
			descriptions,
			developedAt,
			status: status ?? ProjectStatus.Draft,
			developedIn,
			projectUrl,
			adminId,
		});

		refreshProjects();
		return new NextResponse(JSON.stringify(addProject), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};

export const DELETE = async (req: NextRequest) => {
	try {
		await dbConnect();
		const deleteAll = await Projects.deleteMany({});
		refreshProjects();
		return new NextResponse(JSON.stringify(deleteAll), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
