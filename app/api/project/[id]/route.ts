import dbConnect from "@/lib/backend/dbConnect";
import { hasSession, sessionAdminId, unauthorized } from "@/lib/backend/helper";
import { projectTagNames } from "@/lib/backend/helper/projectTags";
import { refreshProjects } from "@/lib/backend/query/projectQuery";
import { ProjectStatus } from "@/lib/backend/type/enum";
import Projects from "@/models/projects";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export const DELETE = async (req: NextRequest, props: { params: Promise<{ id: string }> }) => {
	if (!await hasSession()) return unauthorized();
	const params = await props.params;
	try {
		await dbConnect();
		const listing = await Projects.findById({ _id: params?.id });
		if (!listing)
			return new NextResponse(JSON.stringify({ error: "Not data found." }), {
				status: 404,
			});

		await Projects.deleteOne({ _id: params.id });
		refreshProjects();
		return new NextResponse(JSON.stringify({ message: "Deleted" }), {
			status: 200,
		});
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};

export const GET = async (req: NextRequest, props: { params: Promise<{ id: string }> }) => {
	if (!await hasSession()) return unauthorized();
	const params = await props.params;
	try {
		const listing = await Projects.findById({ _id: params?.id });
		return new NextResponse(JSON.stringify(listing), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};

export const POST = async (req: NextRequest, props: { params: Promise<{ id: string }> }) => {
	if (!await hasSession()) return unauthorized();
	const adminId = await sessionAdminId();
	const params = await props.params;
	try {
		const { id } = params ?? {};
		if (!id)
			return new NextResponse(JSON.stringify({ error: `ID ${id} not found` }), {
				status: 404,
			});

		const {
			name,
			imageSrc,
			tags,
			descriptions,
			developedAt,
			status,
			developedIn,
			projectUrl,
		} = (await req.json()) ?? {};
		const updated = await Projects.findByIdAndUpdate(
			id,
			{
				$set: {
					name,
					imageSrc: imageSrc ?? "",
					tags: projectTagNames(tags),
					descriptions,
					developedAt,
					status: status ?? ProjectStatus.Draft,
					developedIn,
					projectUrl,
					adminId,
				},
			},
			{
				new: true,
			}
		);

		refreshProjects();
		return new NextResponse(JSON.stringify(updated), { status: 200 });
	} catch (error) {
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
