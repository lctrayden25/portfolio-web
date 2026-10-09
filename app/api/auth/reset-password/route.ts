import Admins from "@/models/admins";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import dbConnect from "@/lib/backend/dbConnect";

export const dynamic = "force-dynamic";
export const POST = async (req: NextRequest) => {
    try {
        await dbConnect();
        const { email, newPassword } = await req.json();
        console.log(email, newPassword);
        const verifyAdmin = await Admins.findOne({ email });
        if (!verifyAdmin)
            return new NextResponse(JSON.stringify({ error: "No admin found" }), {
                status: 404,
            });

        const newPasswordHash = bcrypt.hashSync(newPassword, 10);
        await Admins.findByIdAndUpdate(verifyAdmin._id, { password: newPasswordHash });
        return new NextResponse(JSON.stringify({ message: "Password reset successfully" }), {
            status: 200,
        });
    } catch (error) {
        console.log(error);
    }
}