import dbConnect from "@/lib/backend/dbConnect";
import Admins from "@/models/admins";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export const POST = async (req: NextRequest) => {
	try {
		await dbConnect();

		const { email, password } = await req.json();
		const verifyAdmin = await Admins.findOne({ email });
		if (!verifyAdmin)
			return new NextResponse(JSON.stringify({ error: "No admin found" }), {
				status: 404,
			});

		const verifyPassword = bcrypt.compareSync(password, verifyAdmin.password);

		if (!verifyPassword)
			return new NextResponse(
				JSON.stringify({ error: "Invalid credentials." }),
				{ status: 401 }
			);

		const { password: pass, ...rest } = await verifyAdmin?._doc;

		const token = jwt.sign(
			{ id: verifyAdmin?._id },
			process.env.JWT_SECRET as string
		);

		const oneDay = 24 * 60 * 60 * 1000;
		const setToken = cookies().set("token", token, {
			maxAge: Date.now() - oneDay,
			sameSite: "lax",
			httpOnly: true,
			secure: true,
			path: "/",
		});

		if (setToken?.get("token")?.value) {
			return new NextResponse(JSON.stringify(rest), {
				status: 200,
				// headers: {
				// 	"Set-Cookie": `token=${token}; sameSite=lax; secure=true; expires=${oneDay}`,
				// },
			});
		} else {
			return new NextResponse(JSON.stringify({ error: "Login failure" }), {
				status: 502,
			});
		}
	} catch (error) {
		console.log(error);
		return new NextResponse(JSON.stringify(error), { status: 500 });
	}
};
