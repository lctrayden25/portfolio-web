import { NextRequest, NextResponse } from "next/server";

export const DELETE = async ( req: NextRequest ) => {
    try {
        return new NextResponse(JSON.stringify("delete"), { status: 200 })
    } catch (error) {
        return new NextResponse(JSON.stringify(error), { status: 500 })
    }
}