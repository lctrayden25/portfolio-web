import dbConnect from "@/lib/backend/dbConnect";
import Admins from "@/models/admins";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { expiry, jwtSecret, tokenSign } from "@/lib/backend/jwtAuth";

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

		const token = await tokenSign(jwtSecret, rest?._id);

		const setToken = (await cookies()).set("token", token, {
			maxAge: expiry,
			sameSite: "strict",
			httpOnly: process.env.NODE_ENV === "production",
			secure: true,
			path: "/",
		});

		if (setToken?.get("token")?.value) {
			return new NextResponse(
				JSON.stringify({ ...rest, loginAt: new Date().valueOf() }),
				{
					status: 200,
				}
			);
		} else {
			return new NextResponse(JSON.stringify({ error: "Login failure" }), {
				status: 502,
			});
		}
	} catch (error) {
		console.log(error);
		return new NextResponse(JSON.stringify({ error: "Login failure" }), {
			status: 500,
		});
	}
};
