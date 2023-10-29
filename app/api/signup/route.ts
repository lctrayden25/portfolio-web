import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import Admins from "@/models/admins";
import dbConnect from "@/lib/dbConnect";

export const POST = async (req: NextRequest, res: NextResponse) => {
	await dbConnect();

	// const data = {
	// 	email: "lctrayden0925@gmail.com",
	// 	password: "lctrayden1997",
	// };

	// const { email, password } = data ?? {};

	// const getAdmin = await Admins.findOne({ email });
	// if (getAdmin)
	// 	return new NextResponse(JSON.stringify({ error: "Admin existed." }), {
	// 		status: 500,
	// 	});

	// const hashedPassword = await bcrypt.hashSync(password, 10);

	// const newAdmin = await Admins.create({
	// 	email,
	// 	password: hashedPassword,
	// });

	// if (!newAdmin)
	// 	return new NextResponse(JSON.stringify({ error: "Create admin failed." }), {
	// 		status: 500,
	// 	});

	return new NextResponse(JSON.stringify({ message: "Create ok" }), {
		status: 200,
	});
};

export const GET = async (req: Request, res: NextResponse) => {
	return new NextResponse(JSON.stringify({ message: "Get ok" }), {
		status: 200,
	});
};
