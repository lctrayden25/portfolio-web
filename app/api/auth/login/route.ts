import dbConnect from "@/lib/dbConnect";
import Admins from "@/models/admins";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const POST = async (req: NextRequest) => {
	try {
		await dbConnect();

		// const { email, password } = await req.json();
		// const verifyAdmin = await Admins.findOne({ email });
		// if (!verifyAdmin)
		// 	return new NextResponse(JSON.stringify("No admin found"), {
		// 		status: 404,
		// 	});

		// const verifyPassword = bcrypt.compareSync(password, verifyAdmin.password);

		// if (!verifyPassword)
		// 	return new NextResponse(
		// 		JSON.stringify({ message: "Incorrect credentials." }),
		// 		{ status: 401 }
		// 	);

		// const { password: pass, ...rest } = verifyAdmin?._doc;

		// const token = jwt.sign(
		// 	{ id: verifyAdmin?._id },
		// 	process.env.JWT_SECRET as string
		// );

		// return new NextResponse(JSON.stringify(rest), {
		// 	status: 200,
		// 	headers: {
		// 		"Set-Cookie": `token=${token}; httpOnly=true; sameSite=Lax`,
		// 	},
		// });
		return new NextResponse("hih", { status: 200 });
	} catch (error) {
		console.log(error);
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
