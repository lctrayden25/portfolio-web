import dbConnect from "@/lib/dbConnect";
import Projects from "@/models/projects";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
    await dbConnect();
    
	const listing = await Projects.find();
	return new NextResponse(JSON.stringify(listing), { status: 200 });
};
