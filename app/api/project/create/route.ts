import dbConnect from "@/lib/dbConnect";
import Projects from "@/models/projects";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
	await dbConnect();
	
	const { name, imageSrc, tags, descriptions } = await req?.json();

	const addProject = await Projects.create({name, imageSrc: "ss", tags, descriptions});
	
	return new NextResponse(JSON.stringify(name), { status: 200 });
};
