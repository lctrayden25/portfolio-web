import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import Admins from "@/models/admins";
import dbConnect from "@/lib/backend/dbConnect";

export const POST = async (req: NextRequest, res: NextResponse) => {
	try {
		await dbConnect();

		const data = {
			email: process.env.USER_EMAIL as string,
			password: process.env.USER_PASSWORD as string,
		};

		const { email, password } = data ?? {};

		const getAdmin = await Admins.findOne({ email });
		if (getAdmin)
			return new NextResponse(JSON.stringify({ error: "Admin existed." }), {
				status: 500,
			});

		const hashedPassword = await bcrypt.hashSync(password, 10);

		const newAdmin = await Admins.create({
			email,
			password: hashedPassword,
		});

		if (!newAdmin)
			return new NextResponse(
				JSON.stringify({ error: "Create admin failed." }),
				{
					status: 500,
				}
			);

		return new NextResponse(JSON.stringify({ message: "Create ok" }), {
			status: 200,
		});
	} catch (error) {
		return new NextResponse(JSON.stringify(error), {
			status: 500,
		});
	}
};
