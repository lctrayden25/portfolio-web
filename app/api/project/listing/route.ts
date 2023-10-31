import Projects from "@/models/projects";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
	const listing = await Projects.find();
	return new NextResponse(JSON.stringify(listing), { status: 200 });
};
