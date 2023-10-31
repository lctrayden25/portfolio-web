import { NextRequest, NextResponse } from "next/server";

export const DELETE = async ( req: NextRequest ) => {
    return new NextResponse(JSON.stringify("hihi"), { status: 200 })
}