// import dbConnect from "@/lib/backend/dbConnect";
// import { NextRequest, NextResponse } from "next/server";
// import Posts from "@/models/posts";

// export const dynamic = "force-dynamic";

// export const GET = async (req: NextRequest, res: NextRequest) => {
// 	try {
// 		await dbConnect();
// 		const postListing = await Posts.find();
// 		return new NextResponse(JSON.stringify(postListing), { status: 200 });
// 	} catch (error) {
// 		return new NextResponse(JSON.stringify(error), { status: 500 });
// 	}
// };
